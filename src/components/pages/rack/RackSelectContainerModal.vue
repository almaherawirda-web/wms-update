<template>
  <div
    class="modal fade"
    id="rack-select-container-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
    style="z-index: 200"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Location</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Content -->
        <div class="modal-body py-lg-10 px-lg-10">
          <div
            class="mb-5 fs-2x rounded border border-secondary border-dashed px-4 py-2 d-flex justify-content-between"
          >
            <div>
              Selected Location:
              <span class="fw-bolder">{{ selectedLocation }}</span>
            </div>
            <button class="btn btn-primary btn-lg" @click="onSelectMapLocation">
              Select
            </button>
          </div>

          <!-- Location -->
          <template v-if="warehouse && warehouse.location_map">
            <div class="d-flex">
              <RackLocationMap
                mode="select"
                :size="`medium`"
                :location="warehouse.location_map"
                :material="material.uuid"
                :filled-block="filledBlock"
                :available-pallet="availableBlock"
                :selected-block="selectedBlock"
                @select-location="onSelectLocation"
              ></RackLocationMap>
            </div>
          </template>

          <WarehouseArea
            mode="select"
            @area-click="onSelectLocation"
          ></WarehouseArea>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { RackBlock, Warehouse } from "@/services/warehouse/type";
import RackLocationMap from "@/components/pages/rack/RackLocationMap.vue";
import type { Material } from "@/services/material/type";
import WarehouseArea from "@/components/pages/warehouse/WarehouseArea.vue";

export default defineComponent({
  name: "rack-select-container-modal",
  components: { WarehouseArea, RackLocationMap },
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
    warehouse: {
      type: Object as () => Warehouse,
      required: true,
      default: () => {},
    },
    material: {
      type: Object as () => Material,
      required: true,
      default: () => {},
    },
    filledBlock: {
      type: Array as () => RackBlock[],
      required: false,
      default: () => {},
    },
    availableBlock: {
      type: Array as () => RackBlock[],
      required: false,
      default: () => {},
    },
    selectedBlock: {
      type: Array as () => RackBlock[],
      required: false,
      default: () => {},
    },
  },
  emits: ["close-modal", "select-location", "select-location-map"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    const onSelectLocation = (location) => {
      emit("select-location", location);
    };

    const onSelectMapLocation = () => {
      emit("select-location-map");
    };

    return {
      onClose,
      onSelectLocation,
      onSelectMapLocation,
    };
  },
});
</script>
