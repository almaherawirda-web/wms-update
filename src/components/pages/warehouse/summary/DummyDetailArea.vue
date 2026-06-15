<template>
  <div
    class="modal fade"
    id="rack-information-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2 class="text-capitalize">Information</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <div class="modal-body py-lg-10 px-lg-10">
          <div class="row mb-5">
            <div class="col-10">
              <div class="card">
                <div class="card-body p-0">
                  <div
                    ref="layoutContainer"
                    class="layout-scroll"
                    style="overflow: auto; width: 100%; min-height: 100px"
                  >
                    <WarehouseLayoutBase
                      :layout="layout"
                      :is-show-rack-label="isShowRackLabel"
                      @selected-cell="onSelectedCell"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="col-2">
              <div class="card mb-5">
                <div class="card-body py-5">
                  <div
                    class="d-flex justify-content-between align-items-center"
                  >
                    <span class="form-check-label fw-semibold text-gray-500">
                      Rack Label
                    </span>

                    <label
                      class="form-check form-switch form-check-custom form-check-solid"
                    >
                      <input
                        class="form-check-input"
                        type="checkbox"
                        v-model="isShowRackLabel"
                        @click="isShowRackLabel = !isShowRackLabel"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div class="card">
                <div class="card-header">
                  <div class="card-title">
                    <span>Location</span>
                  </div>
                </div>
                <div class="card-body p-5">
                  <span
                    class="bg-light-primary d-flex rounded py-2 px-5 justify-content-center fs-3"
                  >
                    {{ selectedLocation?.label ?? "-" }}
                  </span>

                  <div
                    v-if="selectedLocation?.type === 'rack-slot'"
                    class="pt-1"
                  >
                    <span class="d-flex justify-content-center">
                      <small class="text-muted"
                        >Rack: {{ selectedLocation.zone }};Level:
                        {{ selectedLocation.level }};Depth:
                        {{ selectedLocation.depth }};</small
                      >
                    </span>

                    <div class="d-flex flex-column mt-5">
                      <div class="d-flex gap-1">
                        <span class="text-muted">Available:</span>
                        <span class="fw-bold text-success">Yes</span>
                      </div>
                      <div class="d-flex gap-1">
                        <span class="text-muted">Storage Type:</span>
                        <span class="fw-bold">General</span>
                      </div>
                      <div class="d-flex gap-1">
                        <span class="text-muted">Pallet:</span>
                        <span class="fw-bold text-success">Yes</span>
                      </div>
                    </div>

                    <div class="d-flex mt-5 border rounded px-3">
                      <table class="table table-row-dashed">
                        <thead>
                          <tr>
                            <td colspan="2" class="text-center text-muted">
                              Material List
                            </td>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td class="w-50 fw-bold">SMP</td>
                            <td class="w-50 text-end">
                              {{ $numberFormat(1500) }} kg
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="d-flex flex-column mt-3">
                      <button
                        type="button"
                        class="btn btn-light-primary btn-sm"
                      >
                        Detail
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import type { WarehouseLayoutConfig as LayoutConfig } from "@/services/warehouse-layout-config/type";

export default defineComponent({
  name: "dummy-detail-area",
  components: { WarehouseLayoutBase, KTIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    layout: {
      type: Object as () => LayoutConfig,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const isShowRackLabel = ref<boolean>(false);
    const selectedLocation = ref<any>(null);

    const onClose = () => {
      emit("close-modal");
    };

    const onSelectedCell = (val) => {
      selectedLocation.value = val;
    };

    return {
      isShowRackLabel,
      selectedLocation,
      onClose,
      onSelectedCell,
    };
  },
});
</script>
