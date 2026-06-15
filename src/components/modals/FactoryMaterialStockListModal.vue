<template>
  <div
    class="modal fade"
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
          <h2>Factory Overview</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-3 px-lg-10">
          <!-- Pallet type -->
          <div class="card mb-5">
            <div class="card-header border-0 pt-6">
              <div class="card-title m-0 d-flex gap-2">
                <KTIcon icon-name="delivery-2" class="fs-1" />
                <span>Pallet Type</span>
              </div>
            </div>
            <div class="card-body">
              <div v-if="palletWarehouses.length > 0" class="row">
                <!-- Tab list -->
                <div class="col-12 d-flex gap-2 mb-5">
                  <template
                    v-for="(warehouse, index) in palletWarehouses"
                    :key="index"
                  >
                    <button
                      class="btn d-flex align-items-center gap-2"
                      :class="[
                        selectedPalletTab === `tab-${index}`
                          ? 'btn-light-primary'
                          : 'btn-light',
                      ]"
                      @click="selectedPalletTab = `tab-${index}`"
                    >
                      <KTIcon icon-name="home-1" class="fs-3" />
                      <span class="fs-5">{{ warehouse.name }}</span>
                    </button>
                  </template>
                </div>

                <div class="col-12">
                  <template
                    v-for="(warehouse, index) in palletWarehouses"
                    :key="index"
                  >
                    <div v-if="selectedPalletTab === `tab-${index}`">
                      <table class="table table-bordered">
                        <thead>
                          <tr class="bg-light-primary">
                            <th>Material</th>
                            <th class="w-150px text-center">Quantity</th>
                            <th class="w-150px text-center">Unit Qty</th>
                            <th class="w-150px text-center">Full Pallet</th>
                            <th class="w-150px text-center">Half Pallet</th>
                          </tr>
                        </thead>
                        <tbody>
                          <template
                            v-for="(
                              material, indexMaterial
                            ) in warehouse.materials"
                            :key="indexMaterial"
                          >
                            <tr>
                              <td>{{ material.name }}</td>
                              <td>
                                <div class="d-flex justify-content-end gap-1">
                                  <span>{{
                                    $numberFormat(material.quantity ?? 0)
                                  }}</span>
                                  <small class="text-muted">{{
                                    material.uom
                                  }}</small>
                                </div>
                              </td>
                              <td>
                                <div class="d-flex justify-content-end gap-1">
                                  <span>{{
                                    $numberFormat(material.unit_quantity ?? 0)
                                  }}</span>
                                  <small class="text-muted">{{
                                    material.uom_type
                                  }}</small>
                                </div>
                              </td>
                              <td class="text-end">
                                {{ $numberFormat(material.full_pallet ?? 0) }}
                              </td>
                              <td class="text-end">
                                {{ $numberFormat(material.half_pallet ?? 0) }}
                              </td>
                            </tr>
                          </template>
                        </tbody>
                      </table>
                    </div>
                  </template>
                </div>
              </div>
              <div v-else>
                <span>No warehouse found.</span>
              </div>
            </div>
          </div>

          <!-- Non pallet type -->
          <div v-if="materialCategory === 'RM'" class="card">
            <div class="card-header border-0 pt-6">
              <div class="card-title m-0 d-flex gap-2">
                <KTIcon icon-name="milk" class="fs-1" />
                <span>Non Pallet Type</span>
              </div>
            </div>
            <div class="card-body">
              <div v-if="nonPalletWarehouses.length > 0" class="row">
                <!-- Tab list -->
                <div class="col-12 d-flex gap-2 mb-5">
                  <template
                    v-for="(warehouse, index) in nonPalletWarehouses"
                    :key="index"
                  >
                    <button
                      class="btn d-flex align-items-center gap-2"
                      :class="[
                        selectedNonPalletTab === `tab-${index}`
                          ? 'btn-light-primary'
                          : 'btn-light',
                      ]"
                      @click="selectedNonPalletTab = `tab-${index}`"
                    >
                      <KTIcon icon-name="home-1" class="fs-3" />
                      <span class="fs-5">{{ warehouse.name }}</span>
                    </button>
                  </template>
                </div>

                <div class="col-12">
                  <template
                    v-for="(warehouse, index) in nonPalletWarehouses"
                    :key="index"
                  >
                    <div v-if="selectedNonPalletTab === `tab-${index}`">
                      <table class="table table-bordered">
                        <thead>
                          <tr class="bg-light-primary">
                            <th>Material</th>
                            <th class="w-150px text-center">Quantity</th>
                            <th class="w-150px text-center">Unit Qty</th>
                            <th class="w-150px text-center">Full Pallet</th>
                            <th class="w-150px text-center">Half Pallet</th>
                          </tr>
                        </thead>
                        <tbody>
                          <template
                            v-for="(
                              material, indexMaterial
                            ) in warehouse.materials"
                            :key="indexMaterial"
                          >
                            <tr>
                              <td>{{ material.name }}</td>
                              <td>
                                <div class="d-flex justify-content-end gap-1">
                                  <span>{{
                                    $numberFormat(material.quantity ?? 0)
                                  }}</span>
                                  <small class="text-muted">{{
                                    material.uom
                                  }}</small>
                                </div>
                              </td>
                              <td>
                                <div class="d-flex justify-content-end gap-1">
                                  <span>{{
                                    $numberFormat(material.unit_quantity ?? 0)
                                  }}</span>
                                  <small class="text-muted">{{
                                    material.uom_type
                                  }}</small>
                                </div>
                              </td>
                              <td class="text-end">
                                {{ $numberFormat(material.full_pallet ?? 0) }}
                              </td>
                              <td class="text-end">
                                {{ $numberFormat(material.half_pallet ?? 0) }}
                              </td>
                            </tr>
                          </template>
                        </tbody>
                      </table>
                    </div>
                  </template>
                </div>
              </div>
              <div v-else>
                <span>No warehouse found.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import errorHandler from "@/services/ErrorService";
import { useDashboardStore } from "@/services/dashboard/DashboardService";
import type { DashboardWarehouseMaterial } from "@/services/dashboard/type";

export default defineComponent({
  name: "factory-material-stock-list-modal",
  components: { KTIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    factory: {
      type: String,
      required: true,
    },
    materialCategory: {
      type: String,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const dashboardStore = useDashboardStore();
    const palletWarehouses = ref<DashboardWarehouseMaterial[]>([]);
    const nonPalletWarehouses = ref<DashboardWarehouseMaterial[]>([]);
    const selectedPalletTab = ref<string>("tab-0");
    const selectedNonPalletTab = ref<string>("tab-0");

    const onClose = () => {
      emit("close-modal");
    };

    const getPackagingMaterialSummary = () => {
      dashboardStore
        .getFactoryMaterial(props.factory, props.materialCategory)
        .then((response) => {
          palletWarehouses.value = response.data.data.pallet_warehouses;
          nonPalletWarehouses.value = response.data.data.non_pallet_warehouses;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getPackagingMaterialSummary();
    });

    return {
      palletWarehouses,
      nonPalletWarehouses,
      selectedPalletTab,
      selectedNonPalletTab,
      onClose,
    };
  },
});
</script>
