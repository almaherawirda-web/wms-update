<template>
  <template v-for="(item, index) in JSON.parse(location)" :key="index">
    <table class="mb-auto">
      <tbody>
        <!-- Rack Name -->
        <tr>
          <td colspan="3" class="text-center py-2">
            <component :is="getHeadingTag(size)">{{ item.name }}</component>
          </td>
        </tr>

        <!-- Rack Map -->
        <tr>
          <!-- Left Hallway -->
          <template v-if="item.hallway?.left">
            <td
              v-for="hallLeft in item.hallway.left"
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
                <template v-if="item.hallway?.top">
                  <tr v-for="hallTop in item.hallway.top" :key="hallTop">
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
                        <template v-if="item.slot?.y">
                          <tr v-for="row in item.slot.y" :key="row">
                            <template v-if="item.slot?.x">
                              <td
                                v-for="col in item.slot.x"
                                :key="col"
                                class="p-0"
                              >
                                <div class="d-flex outer-slot-border">
                                  <template v-if="item.slot?.z">
                                    <div
                                      v-for="stack in item.slot.z"
                                      :key="stack"
                                      class="inner-slot-border"
                                    >
                                      <template v-if="item.slot?.d">
                                        <div
                                          v-for="deep in item.slot.d"
                                          :key="deep"
                                        >
                                          <div
                                            :class="
                                              getSlotClass(
                                                item,
                                                row,
                                                col,
                                                stack,
                                                deep
                                              )
                                            "
                                            @click="
                                              onSlotClick(
                                                item,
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
                <template v-if="item.hallway?.bottom">
                  <tr
                    v-for="hallBottom in item.hallway.bottom"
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
          <template v-if="item.hallway?.right">
            <td
              v-for="hallRight in item.hallway.right"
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
</template>
<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import type { RackBlock, SelectedRack } from "@/services/warehouse/type";
import { push } from "notivue";

export default defineComponent({
  name: "rack-location-map",
  props: {
    location: {
      type: String,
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
    availablePallet: {
      type: Object as () => RackBlock[],
      required: false,
      default: () => {},
    },
    selectedBlock: {
      type: Object as () => RackBlock[],
      required: false,
      default: () => {},
    },
    blink: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  emits: ["show-info", "select-location"],
  setup(props, { emit }) {
    const slotSquareClass = ref<string>("slot-square");
    const parsedAvailablePallet = computed(() =>
      JSON.parse(JSON.stringify(props.availablePallet))
    );
    const parsedLocation = computed(() =>
      JSON.parse(JSON.stringify(props.filledBlock))
    );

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

    const getHeadingTag = (size) => {
      if (size === "small") return "h6";
      if (size === "medium") return "h5";
      return "h2";
    };

    const onSlotClick = (location, row, col, stack, deep) => {
      // Pillar check first
      if (
        pillarList.some(
          (pillar) =>
            pillar.loc === location.name &&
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
          `loc:${location.name};row:${row};col:${col};stack:${stack};deep:${deep};`
        );
      }

      if (props.mode === "select") {
        if (
          props.availablePallet.some(
            (pillar) =>
              pillar.loc === location.name &&
              pillar.row === row &&
              pillar.col === col &&
              pillar.stack === stack &&
              pillar.deep === deep
          )
        ) {
          push.warning("This block already filled.");

          return;
        }
        emit("select-location", {
          location: location.name,
          row: row,
          col: col,
          stack: stack,
          deep: deep,
        });
      }
    };

    const pillarCheck = (location, row, col, stack, deep) => {
      return pillarList.some(
        (pillar) =>
          pillar.loc === location &&
          pillar.row === row &&
          pillar.col === col &&
          pillar.stack === stack &&
          pillar.deep === deep
      );
    };

    const filledBlockCheck = (location, row, col, stack, deep) => {
      if (props.filledBlock && props.filledBlock.length > 0) {
        const blockArray = parsedLocation.value;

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

    const availablePalletCheck = (location, row, col, stack, deep) => {
      if (props.availablePallet && props.availablePallet.length > 0) {
        const blockArray = parsedAvailablePallet.value;

        return blockArray.some(
          (block) =>
            block.loc === location.name &&
            Number(block.row) === row &&
            Number(block.col) === col &&
            Number(block.stack) === stack &&
            Number(block.deep) === deep
        )
          ? props.mode === "show"
            ? props.blink
              ? "blink"
              : "bg-primary"
            : "bg-dark"
          : "";
      }
    };

    const selectedBlockCheck = (location, row, col, stack, deep) => {
      if (props.selectedBlock && props.selectedBlock.length > 0) {
        const blockArray = JSON.parse(JSON.stringify(props.selectedBlock));

        return blockArray.some(
          (block) =>
            block.loc === location.name &&
            Number(block.row) === row &&
            Number(block.col) === col &&
            Number(block.stack) === stack &&
            Number(block.deep) === deep
        )
          ? "bg-blue-steel"
          : "";
      }
    };

    const getSlotClass = (item, row, col, stack, deep) => {
      return [
        pillarCheck(item.name, row, col, stack, deep) ? "bg-dark" : "",
        filledBlockCheck(item, row, col, stack, deep),
        availablePalletCheck(item, row, col, stack, deep),
        selectedBlockCheck(item, row, col, stack, deep),
        props.material && item.material !== props.material && !item.is_mix_area
          ? "bg-dark"
          : "",
        slotSquareClass.value,
        deep === item.slot.d ? "" : "deep-slot-border",
      ];
    };

    return {
      slotSquareClass,
      getHeadingTag,
      getSlotClass,
      onSlotClick,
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

@keyframes blinkBackground {
  0% {
    background-color: rgb(80, 20, 208);
  }
  50% {
    background-color: rgba(255, 255, 255, 0.2);
  }
  100% {
    background-color: rgb(80, 20, 208);
  }
}

.blink {
  animation: blinkBackground 0.5s infinite;
}
</style>
