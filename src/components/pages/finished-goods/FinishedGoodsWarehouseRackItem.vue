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
import type { RackBlock } from "@/services/warehouse/type";

export default defineComponent({
  name: "finished-goods-warehouse-rack-item",
  components: {},
  props: {
    location: {
      type: String,
      required: true,
    },
    filledBlock: {
      type: Object as () => RackBlock[],
      required: false,
      default: () => {},
    },
  },
  setup(props) {
    const slotSquareClass = ref<string>("slot-square-small");
    const size = ref<string>("small");

    const parsedLocation = computed(() =>
      JSON.parse(JSON.stringify(props.filledBlock))
    );

    const getHeadingTag = (size) => {
      if (size === "small") return "h6";
      if (size === "medium") return "h5";
      return "h2";
    };

    const getSlotClass = (item, row, col, stack, deep) => {
      return [
        filledBlockCheck(item, row, col, stack, deep),
        slotSquareClass.value,
        deep === item.slot.d ? "" : "deep-slot-border",
      ];
    };

    const onSlotClick = (location, row, col, stack, deep) => {
      console.log(location);
      console.log(row);
      console.log(col);
      console.log(stack);
      console.log(deep);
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
          ? `bg-${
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
      size,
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

.bg-brown {
  background-color: #c1856d;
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
