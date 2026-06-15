<template>
  <canvas
    ref="canvasRef"
    :width="canvasWidth"
    :height="canvasHeight"
    @click="onHandleCanvasClick"
    style="display: block; cursor: crosshair"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, shallowRef, watch } from "vue";
import type {
  WarehouseLayoutConfig as LayoutConfig,
  WarehouseLayoutConfigRack as Rack,
  WarehouseLayoutConfigRoom as Room,
} from "@/services/warehouse-layout-config/type";

export default defineComponent({
  name: "warehouse-layout-base",
  props: {
    layout: {
      type: Object as () => LayoutConfig,
      required: true,
    },
    isShowRackLabel: {
      type: Boolean,
      default: true,
      required: false,
    },
    locationFont: {
      type: String,
      required: false,
      default: "10px",
    },
    slotStatuses: {
      type: Object as () => Record<string, string>,
      required: false,
      default: () => ({}),
    },
    zoneColors: {
      type: Object as () => Record<string, string>,
      required: false,
      default: () => ({}),
    },
  },
  emits: ["selected-cell", "selected-area"],
  setup(props, { emit }) {
    const canvasWidth = props.layout.base.cols * props.layout.base.cell_size;
    const canvasHeight = props.layout.base.rows * props.layout.base.cell_size;
    const canvasRef = ref<HTMLCanvasElement | null>(null);
    const selectedCell = ref<any>(null);
    const gridData = shallowRef<any[]>([]);
    const rackSlotMap = shallowRef<any[]>([]);

    const statusColors: Record<string, string> = {
      Ready: "#2ecc71",
      "Near Expired": "#f1c40f",
      Expired: "#e74c3c",
      Booked: "#ebedef",
      Blocked: "#2c3e50",
    };

    const initGridData = () => {
      const data: Array<{
        id: string;
        x: number;
        y: number;
        status: string;
      }> = [];

      for (let y = 0; y < props.layout.base.rows; y++) {
        for (let x = 0; x < props.layout.base.cols; x++) {
          data.push({
            id: `LOC-${x}-${y}`,
            x: x,
            y: y,
            status: "",
          });
        }
      }
      gridData.value = data;
    };

    const drawLayout = () => {
      // Canvas preparing
      const canvas = canvasRef.value;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Clear rack mapping
      rackSlotMap.value = [];

      // Sequential rack number purpose
      let sequentialCounter = 1;

      const cellSize = props.layout.base.cell_size;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Drawing base grid
      gridData.value.forEach((cell) => {
        ctx.fillStyle = statusColors[cell.status] || "#ffffff";
        ctx.fillRect(cell.x * cellSize, cell.y * cellSize, cellSize, cellSize);

        // Drawing line for deep on rack
        ctx.strokeStyle = "rgba(0,0,0,0.03)";
        ctx.strokeRect(
          cell.x * cellSize,
          cell.y * cellSize,
          cellSize,
          cellSize
        );
      });

      // Drawing area
      props.layout.architecture.forEach((room) => {
        const mode = room.numberingMode ?? "legacy";

        // Filling area background with color
        ctx.save();
        ctx.globalAlpha = 0.8; // Color density
        ctx.fillStyle = room.color;
        ctx.fillRect(
          room.x * cellSize,
          room.y * cellSize,
          room.w * cellSize,
          room.h * cellSize
        );
        ctx.restore();

        // Outline room based on grid
        ctx.lineWidth = 4;
        ctx.strokeStyle = room.borderColor ? room.borderColor : "#000";
        ctx.strokeRect(
          room.x * cellSize,
          room.y * cellSize,
          room.w * cellSize,
          room.h * cellSize
        );

        // Label
        ctx.fillStyle = "#333";
        ctx.font = `bold ${props.locationFont} sans-serif`;
        ctx.fillText(room.name, room.x * cellSize + 3, room.y * cellSize + 18);

        if (room.description) {
          ctx.fillStyle = "#333";
          ctx.font = `bold 14 sans-serif`;
          ctx.fillText(
            room.description,
            room.x * cellSize + 2,
            room.y * cellSize + 10
          );
        }

        // Drawing the rack
        room.racks?.forEach((rack) => {
          const generatedNumber =
            mode === "sequential" ? sequentialCounter++ : null;

          drawRackSlots(ctx, room, rack, generatedNumber, room.labelPosition);
        });

        // Drawing pillar
        if (props.layout.pillars) {
          drawPillars(ctx, props.layout);
        }

        // Drawing obstacle
        if (props.layout.obstacles) {
          drawObstacles(ctx, props.layout);
        }
      });
    };

    const drawRackSlots = (
      ctx: CanvasRenderingContext2D, // canvas
      room: Room, // area
      rack: Rack, // rack slot
      generatedNumber: number | null, // parameter for rendering rack slot label
      labelPosition: "top" | "right" | "left" | "bottom" = "right" // rack area label
    ) => {
      const cell = props.layout.base.cell_size;

      // global rack position (following room)
      const startX = room.x + (rack.xIndex - 1);
      const startY = room.y + (rack.yIndex - 1);

      for (let z = 1; z <= rack.levels; z++) {
        for (let d = 1; d <= rack.depths; d++) {
          const depthIndex = rack.depthFrom === "top" ? d - 1 : rack.depths - d;

          const levelIndex = rack.levelFrom === "top" ? z - 1 : rack.levels - z;

          const gx = startX + depthIndex;
          const gy = startY + levelIndex;

          const px = gx * cell;
          const py = gy * cell;

          let zoneLabel: string | number;

          // Make label legacy (following the grid number) or sequential (order number from 1,2,3...)
          if (generatedNumber !== null) {
            zoneLabel = generatedNumber; // sequential mode
          } else {
            const rackNumber = startX + 1;
            zoneLabel = `${rack.zone}${rackNumber}`; // legacy mode
          }

          const slotCode = `${zoneLabel}-${z}-${d}`;
          const label = props.isShowRackLabel ? `${zoneLabel}-${z}-${d}` : "";

          const slotStatus = props.slotStatuses?.[slotCode];
          const zoneColor = props.zoneColors?.[rack.zone];

          // Slot fill: status color when occupied, otherwise white
          ctx.fillStyle = slotStatus
            ? statusColors[slotStatus] || "#fff"
            : "#fff";
          ctx.fillRect(px, py, cell, cell);

          // Zone color border (inset 1px) — only when no occupancy status
          if (zoneColor && !slotStatus) {
            ctx.save();
            ctx.strokeStyle = zoneColor;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([]);
            ctx.strokeRect(px + 1, py + 1, cell - 2, cell - 2);
            ctx.restore();
          }

          // draw label
          ctx.fillStyle = "#000";
          ctx.font = "8px sans-serif";
          ctx.fillText(label, px + 2, py + 10);

          rackSlotMap.value.push({
            x: gx,
            y: gy,
            zone: rack.zone,
            level: z,
            depth: d,
            label: slotCode,
          });
        }
      }

      // ===== FRAME OUTER RACK (SOLID) =====
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
      ctx.strokeStyle = rack.color;
      ctx.strokeRect(
        startX * cell,
        startY * cell,
        rack.depths * cell,
        rack.levels * cell
      );

      // ===== LEVEL DIVIDER (SOLID) =====
      ctx.lineWidth = 1;
      for (let z = 1; z < rack.levels; z++) {
        const y = (startY + z) * cell;
        ctx.beginPath();
        ctx.moveTo(startX * cell, y);
        ctx.lineTo((startX + rack.depths) * cell, y);
        ctx.stroke();
      }

      // ===== DEPTH DIVIDER (DASHED) =====
      ctx.setLineDash([5, 4]);
      for (let d = 1; d < rack.depths; d++) {
        const x = (startX + d) * cell;
        ctx.beginPath();
        ctx.moveTo(x, startY * cell);
        ctx.lineTo(x, (startY + rack.levels) * cell);
        ctx.stroke();
      }

      ctx.setLineDash([]);

      // ===== FLEXIBLE ZONE LABEL POSITION =====
      const rackWidthPx = rack.depths * cell;
      const rackHeightPx = rack.levels * cell;

      const labelText =
        room.numberingMode === "sequential"
          ? String(generatedNumber) // use number order
          : rack.zone;

      if (!labelText) return;

      let labelX = 0;
      let labelY = 0;
      ctx.save();
      ctx.fillStyle = "#1f2937";
      ctx.font = "bold 14px sans-serif";

      switch (labelPosition) {
        case "top":
          labelX = startX * cell + rackWidthPx / 2;
          labelY = startY * cell - 6;
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          break;
        case "left":
          labelX = startX * cell - 6;
          labelY = startY * cell + rackHeightPx / 2;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          break;
        case "bottom":
          labelX = startX * cell + rackWidthPx / 2;
          labelY = startY * cell + rackHeightPx + 6;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          break;
        default: // right
          labelX = startX * cell + rackWidthPx + 6;
          labelY = startY * cell + rackHeightPx / 2;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
      }

      ctx.fillText(labelText, labelX, labelY);
      ctx.restore();
    };

    const drawPillars = (ctx, layout) => {
      layout.pillars?.forEach((pillar) => {
        const size = layout.base.cell_size;

        ctx.fillStyle = "#4aa3ff";
        ctx.fillRect(
          pillar.x * size,
          pillar.y * size,
          pillar.w * size,
          pillar.h * size
        );

        ctx.strokeStyle = "#1b6edc";
        ctx.strokeRect(
          pillar.x * size,
          pillar.y * size,
          pillar.w * size,
          pillar.h * size
        );
      });
    };

    const drawObstacles = (ctx, layout) => {
      layout.obstacles?.forEach((pillar) => {
        const size = layout.base.cell_size;

        ctx.fillStyle = "#000";
        ctx.fillRect(
          pillar.x * size,
          pillar.y * size,
          pillar.w * size,
          pillar.h * size
        );

        ctx.strokeStyle = "#000";
        ctx.strokeRect(
          pillar.x * size,
          pillar.y * size,
          pillar.w * size,
          pillar.h * size
        );
      });
    };

    const onHandleCanvasClick = (event: MouseEvent) => {
      if (!canvasRef.value) return;

      const rect = canvasRef.value.getBoundingClientRect();
      const offsetX = event.clientX - rect.left;
      const offsetY = event.clientY - rect.top;

      const cellSize = props.layout.base.cell_size;

      const gridX = Math.floor(offsetX / cellSize);
      const gridY = Math.floor(offsetY / cellSize);

      // find clicked area
      const clickedArea = [...props.layout.architecture]
        .reverse()
        .find((area) => {
          if (!area.clickable) return false;
          if (!area.name) return false;

          return (
            gridX >= area.x &&
            gridX < area.x + area.w &&
            gridY >= area.y &&
            gridY < area.y + area.h
          );
        });

      if (clickedArea) {
        emit("selected-area", {
          type: "area",
          label: clickedArea.name,
          area: clickedArea,
        });
      }

      const x = Math.floor(
        (event.clientX - rect.left) / props.layout.base.cell_size
      );
      const y = Math.floor(
        (event.clientY - rect.top) / props.layout.base.cell_size
      );

      const rackHit = rackSlotMap.value.find((s) => s.x === x && s.y === y);
      if (rackHit) {
        emit("selected-cell", {
          type: "rack-slot",
          zone: rackHit.zone,
          level: rackHit.level,
          depth: rackHit.depth,
          label: rackHit.label,
          x,
          y,
        });

        drawLayout();
        highlightCell(x, y);
        return;
      }

      const targetIndex = y * props.layout.base.cols + x;
      const cell = gridData.value[targetIndex];

      if (cell) {
        selectedCell.value = cell;

        drawLayout();
        emit("selected-cell", selectedCell.value);
        const ctx = canvasRef.value.getContext("2d");
        if (ctx) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = "#000";
          ctx.strokeRect(
            cell.x * props.layout.base.cell_size,
            cell.y * props.layout.base.cell_size,
            props.layout.base.cell_size,
            props.layout.base.cell_size
          );
        }
      }
    };

    const highlightCell = (x: number, y: number) => {
      const ctx = canvasRef.value?.getContext("2d");
      if (!ctx) return;

      const cellSize = props.layout.base.cell_size;

      ctx.lineWidth = 2;
      ctx.strokeStyle = "#000";
      ctx.strokeRect(
        x * props.layout.base.cell_size,
        y * props.layout.base.cell_size,
        props.layout.base.cell_size,
        props.layout.base.cell_size
      );

      ctx.fillStyle = "#333";
      ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    };

    onMounted(() => {
      initGridData();
      drawLayout();
    });

    watch(
      () => props.layout,
      () => {
        initGridData();
        drawLayout();
      },
      { immediate: true, deep: true }
    );

    watch(
      () => props.isShowRackLabel,
      () => {
        initGridData();
        drawLayout();
      },
      { immediate: true }
    );

    watch(
      () => props.slotStatuses,
      () => drawLayout(),
      { deep: true }
    );

    watch(
      () => props.zoneColors,
      () => drawLayout(),
      { deep: true }
    );

    return {
      canvasRef,
      canvasWidth,
      canvasHeight,
      selectedCell,
      onHandleCanvasClick,
    };
  },
});
</script>
