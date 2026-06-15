<template>
  <table class="mb-auto">
    <tbody>
      <!-- Rack Name -->
      <tr>
        <td colspan="3">
          <div class="row">
            <div class="col-12 text-center">
              <h6 v-if="size === 'small'" class="py-2">{{ location.name }}</h6>
              <h5 v-else-if="size === 'medium'" class="py-2">
                {{ location.name }}
              </h5>
              <h2 v-else class="py-5">{{ location.name }}</h2>
            </div>
          </div>
        </td>
      </tr>

      <!-- Rack Map -->
      <tr
        :class="[
          material !== ''
            ? location.material === material || location.is_mix_area
              ? ''
              : 'bg-dark'
            : '',
        ]"
      >
        <!-- Left Hallway -->
        <template v-if="location.hallway && location.hallway.left">
          <td
            v-for="hallLeft in location.hallway.left"
            :key="hallLeft"
            class="bg-secondary"
          >
            <div :class="slotSquareClass" />
          </td>
        </template>
        <!-- End -->

        <td class="p-0">
          <table>
            <tbody>
              <!-- Top Hallway -->
              <template v-if="location.hallway && location.hallway.top">
                <tr v-for="hallTop in location.hallway.top" :key="hallTop">
                  <td class="bg-secondary hallway-slot-border">
                    <div :class="slotSquareClass" />
                  </td>
                </tr>
              </template>
              <!-- End -->

              <!-- Main Drawing -->
              <tr>
                <td class="p-0">
                  <table>
                    <tbody>
                      <template v-if="location.slot && location.slot.y">
                        <tr v-for="row in location.slot.y" :key="row">
                          <template v-if="location.slot && location.slot.x">
                            <td
                              v-for="col in location.slot.x"
                              :key="col"
                              class="p-0"
                            >
                              <div class="d-flex outer-slot-border">
                                <template
                                  v-if="location.slot && location.slot.z"
                                >
                                  <div
                                    v-for="stack in location.slot.z"
                                    :key="stack"
                                    class="inner-slot-border"
                                  >
                                    <template
                                      v-if="location.slot && location.slot.d"
                                    >
                                      <div
                                        v-for="deep in location.slot.d"
                                        :key="deep"
                                      >
                                        <div
                                          :class="[
                                            slotSquareClass,
                                            deep === location.slot.d
                                              ? ''
                                              : 'deep-slot-border',
                                            filledBlockCheck(
                                              location,
                                              row,
                                              col,
                                              stack,
                                              deep
                                            ),
                                            pillarCheck(
                                              location.name ?? '',
                                              row,
                                              col,
                                              stack,
                                              deep
                                            )
                                              ? 'bg-dark'
                                              : '',
                                          ]"
                                          @click="
                                            onSlotClick(
                                              location.name ?? '',
                                              row,
                                              col,
                                              stack,
                                              deep
                                            )
                                          "
                                        />
                                      </div>
                                    </template>
                                  </div>
                                </template>
                              </div>
                            </td>
                          </template>
                        </tr>
                      </template>
                    </tbody>
                  </table>
                </td>
              </tr>
              <!-- End -->

              <!-- Bottom Hallway -->
              <template v-if="location.hallway && location.hallway.bottom">
                <tr
                  v-for="hallBottom in location.hallway.bottom"
                  :key="hallBottom"
                >
                  <td class="bg-secondary hallway-slot-border">
                    <div :class="slotSquareClass" />
                  </td>
                </tr>
              </template>
              <!-- End -->
            </tbody>
          </table>
        </td>

        <!-- Right Hallway -->
        <template v-if="location.hallway && location.hallway.right">
          <td
            v-for="hallRight in location.hallway.right"
            :key="hallRight"
            class="bg-secondary"
          >
            <div :class="slotSquareClass" />
          </td>
        </template>
        <!-- End -->
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type {
  RackBlock,
  RackLocation,
  SelectedRack,
} from "@/services/warehouse/type";
import { push } from "notivue";

export default defineComponent({
  name: "rack-map",
  components: {},
  props: {
    location: {
      type: Object as () => RackLocation,
      required: true,
    },
    size: {
      type: String,
      required: false,
      default: "normal",
    },
    mode: {
      type: String,
      required: false,
      default: "info",
    },
    selectedLocation: {
      type: Object as () => SelectedRack,
      required: false,
    },
    material: {
      type: String,
      required: false,
      default: "",
    },
    filledBlock: {
      type: Object as () => RackBlock[],
      required: false,
      default: () => {},
    },
  },
  setup(props, { emit }) {
    const slotSquareClass = ref<string>("slot-square");

    if (props.size) {
      if (props.size === "small") {
        slotSquareClass.value = "slot-square-small";
      }

      if (props.size === "medium") {
        slotSquareClass.value = "slot-square-medium";
      }
    }

    const pillarList: RackBlock[] = [
      { loc: "C", row: 4, col: 1, stack: 1, deep: 2 },
      { loc: "C", row: 4, col: 1, stack: 2, deep: 2 },
      { loc: "C", row: 4, col: 1, stack: 3, deep: 2 },
      { loc: "C", row: 4, col: 1, stack: 4, deep: 2 },
      { loc: "C", row: 10, col: 1, stack: 1, deep: 2 },
      { loc: "C", row: 10, col: 1, stack: 2, deep: 2 },
      { loc: "C", row: 10, col: 1, stack: 3, deep: 2 },
      { loc: "C", row: 10, col: 1, stack: 4, deep: 2 },
      { loc: "H", row: 4, col: 1, stack: 1, deep: 2 },
      { loc: "H", row: 4, col: 1, stack: 2, deep: 2 },
      { loc: "H", row: 4, col: 1, stack: 3, deep: 2 },
      { loc: "H", row: 4, col: 1, stack: 4, deep: 2 },
      { loc: "H", row: 10, col: 1, stack: 1, deep: 2 },
      { loc: "H", row: 10, col: 1, stack: 2, deep: 2 },
      { loc: "H", row: 10, col: 1, stack: 3, deep: 2 },
      { loc: "H", row: 10, col: 1, stack: 4, deep: 2 },
      { loc: "M", row: 4, col: 1, stack: 1, deep: 2 },
      { loc: "M", row: 4, col: 1, stack: 2, deep: 2 },
      { loc: "M", row: 4, col: 1, stack: 3, deep: 2 },
      { loc: "M", row: 4, col: 1, stack: 4, deep: 2 },
      { loc: "M", row: 10, col: 1, stack: 1, deep: 2 },
      { loc: "M", row: 10, col: 1, stack: 2, deep: 2 },
      { loc: "M", row: 10, col: 1, stack: 3, deep: 2 },
      { loc: "M", row: 10, col: 1, stack: 4, deep: 2 },
    ];

    function onSlotClick(
      location: string,
      row: number,
      col: number,
      stack: number,
      deep: number
    ) {
      if (
        // Pillar check first
        pillarList.some(
          (pillar) =>
            pillar.loc === location &&
            pillar.row === row &&
            pillar.col === col &&
            pillar.stack === stack &&
            pillar.deep === deep
        )
      ) {
        push.warning("This is a pillar block");

        return;
      }

      if (props.mode === "info") {
        emit(
          "show-info",
          `loc:${location};row:${row};col:${col};stack:${stack}deep:${deep};`
        );
        push.success(
          `Location: ${location} x: ${row} y: ${col} z: ${stack} deep: ${deep}`
        );
      }

      if (props.mode === "select") {
        emit("update:selectLocation", {
          location: location,
          row: row,
          col: col,
          stack: stack,
          deep: deep,
        });
      }
    }

    const pillarCheck = (
      location: string,
      row: number,
      col: number,
      stack: number,
      deep: number
    ) => {
      return pillarList.some(
        (pillar) =>
          pillar.loc === location &&
          pillar.row === row &&
          pillar.col === col &&
          pillar.stack === stack &&
          pillar.deep === deep
      );
    };

    const filledBlockCheck = (
      location,
      row: number,
      col: number,
      stack: number,
      deep: number
    ) => {
      if (props.filledBlock && props.filledBlock.length > 0) {
        const blockArray = JSON.parse(JSON.stringify(props.filledBlock));

        return blockArray.some(
          (block) =>
            block.loc === location.name &&
            Number(block.row) === row &&
            Number(block.col) === col &&
            Number(block.stack) === stack &&
            Number(block.deep) === deep
        )
          ? props.material !== ""
            ? location.material === props.material || location.is_mix_area
              ? "bg-blue-steel"
              : ""
            : `bg-${
                blockArray.find(
                  (block) =>
                    block.loc === location.name &&
                    Number(block.row) === row &&
                    Number(block.col) === col &&
                    Number(block.stack) === stack &&
                    Number(block.deep) === deep
                )?.color || ""
              }`
          : "";
      }
    };

    return {
      slotSquareClass,
      onSlotClick,
      pillarCheck,
      filledBlockCheck,
    };
  },
});
</script>
<style scoped>
.slot-square {
  width: 30px;
  height: 30px;
}

.slot-square-small {
  width: 10px;
  height: 10px;
}

.slot-square-medium {
  width: 20px;
  height: 20px;
}

.outer-slot-border {
  border: 2px solid #000;
}

.inner-slot-border {
  border: 1px solid #000;
}

.deep-slot-border {
  border-bottom: 1px solid #000;
  border-bottom-style: dashed;
}

.hallway-slot-border {
  border-top: 1px solid #f1f1f4;
}

.bg-blue-oleo {
  background-color: #94a0b2;
}

.bg-blue-steel {
  background-color: #4b77be;
}

.bg-yellow {
  background-color: #fcf300;
}
</style>
