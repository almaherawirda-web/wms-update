<template>
  <div
    class="modal fade"
    id="finished-goods-warehouse-rack-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Warehouse Rack</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-3 px-lg-10">
          <div
            class="mb-5 fs-2x rounded border border-secondary border-dashed px-4 py-2 d-flex justify-content-between"
          >
            <div>
              Selected Location:
              <span class="fw-bolder">{{ selectedLocation }}</span>
            </div>
            <button class="btn btn-primary btn-lg">Select</button>
          </div>

          <div class="d-flex">
            <FinishedGoodsWarehouseRackItem :location="location" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import FinishedGoodsWarehouseRackItem from "@/components/pages/finished-goods/FinishedGoodsWarehouseRackItem.vue";

export default defineComponent({
  name: "finished-goods-warehouse-rack-modal",
  components: { FinishedGoodsWarehouseRackItem },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    selectedLocation: {
      type: String,
      required: false,
      default: "",
    },
  },
  emits: ["close-modal", "select-location"],
  setup(props, { emit }) {
    const location = ref<string>(
      '[{"name":"A","material":"cebdd6cb-634a-4074-a8d7-7bc1f7d83232","is_mix_area":false,"hallway":{"top":0,"left":0,"right":1,"bottom":0},"slot":{"x":1,"y":10,"z":3,"d":2}},{"name":"B","material":"cebdd6cb-634a-4074-a8d7-7bc1f7d83232","is_mix_area":false,"hallway":{"top":0,"left":0,"right":0,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"C","material":"cebdd6cb-634a-4074-a8d7-7bc1f7d83232","is_mix_area":false,"hallway":{"top":0,"left":0,"right":1,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"D","material":"cebdd6cb-634a-4074-a8d7-7bc1f7d83232","is_mix_area":false,"hallway":{"top":0,"left":0,"right":0,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"E","material":"62c405c4-a02f-450d-9786-18e897e0001a","is_mix_area":false,"hallway":{"top":0,"left":0,"right":1,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"F","material":"62c405c4-a02f-450d-9786-18e897e0001a","is_mix_area":false,"hallway":{"top":0,"left":0,"right":0,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"G","material":"62c405c4-a02f-450d-9786-18e897e0001a","is_mix_area":false,"hallway":{"top":0,"left":0,"right":1,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"H","material":"62c405c4-a02f-450d-9786-18e897e0001a","is_mix_area":false,"hallway":{"top":0,"left":0,"right":0,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}},{"name":"I","material":"62c405c4-a02f-450d-9786-18e897e0001a","is_mix_area":false,"hallway":{"top":0,"left":0,"right":0,"bottom":0},"slot":{"x":1,"y":10,"z":4,"d":2}}]'
    );

    const onClose = () => {
      emit("close-modal");
    };

    const onSelectLocation = (location) => {
      emit("select-location", location);
    };

    return {
      location,
      onClose,
      onSelectLocation,
    };
  },
});
</script>
