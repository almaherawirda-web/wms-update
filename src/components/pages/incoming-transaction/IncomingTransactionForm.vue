<template>
  <div :class="widgetClasses" class="card">
    <VForm id="incoming-transaction-form" class="form" novalidate>
      <div class="card-body p-9">
        <div class="row">
          <!-- Shipping Information -->
          <div class="col-12">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Shipping Number</label
              >
              <div class="col-lg-9 fv-row">
                <input
                  type="text"
                  name="delivery_number"
                  class="form-control"
                  placeholder="IDL-xxxx-xxx"
                  v-model="incomingTransaction.delivery_number"
                />
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Truck ID</label
              >
              <div class="col-lg-9 fv-row">
                <input
                  type="text"
                  name="truck_number"
                  class="form-control"
                  placeholder="XX-XXXX-XXX"
                  v-model="incomingTransaction.truck_number"
                />
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold required fs-6"
                >Truck Type</label
              >
              <div class="col-lg-9 fv-row">
                <input
                  type="text"
                  name="truck_type"
                  class="form-control"
                  placeholder="Container"
                  v-model="incomingTransaction.truck_type"
                />
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold required fs-6"
                >Shipping Date</label
              >
              <div class="col-lg-3 fv-row">
                <el-date-picker
                  type="date"
                  v-model="incomingTransaction.shipping_date"
                >
                </el-date-picker>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold required fs-6"
                >Estimated Arrival Time</label
              >
              <div class="col-lg-3 fv-row">
                <el-date-picker
                  type="date"
                  v-model="incomingTransaction.estimated_arrival_time"
                >
                </el-date-picker>
              </div>
            </div>
          </div>

          <!-- Add Material from Multiple PO -->
          <div class="col-12 mt-10">
            <div class="card card-dashed">
              <div class="card-header border-0">
                <h3 class="card-title">Material</h3>
                <div class="card-toolbar pt-5">
                  <button
                    :disabled="loading"
                    type="button"
                    class="btn btn-primary btn-sm mb-7"
                    @click="onAddMaterial"
                  >
                    <span>Add Material</span>
                  </button>
                </div>
              </div>

              <div class="card-body py-3">
                <div
                  v-for="(item, index) in incomingTransaction.purchase_orders"
                  :key="index"
                  class="row rounded border-secondary border-dashed px-2 py-5 mb-4"
                >
                  <!-- Select PO -->
                  <div class="col-10">
                    <Multiselect
                      v-model="item.purchase_order_id"
                      :options="poList.options"
                      :searchable="true"
                      :canClear="false"
                      placeholder="Select PO"
                      @search-change="poSearchList"
                    ></Multiselect>
                  </div>
                  <div class="col-2">
                    <button
                      type="button"
                      class="btn btn-danger btn-icon"
                      @click="onRemoveMaterial(index)"
                    >
                      <KTIcon icon-name="trash" icon-class="fs-3" />
                    </button>
                  </div>

                  <!-- Material -->
                  <template v-if="item.purchase_order_id">
                    <div class="col-12 mt-2">
                      <template v-if="item.loading">
                        <span>Loading ...</span>
                      </template>
                      <template v-else>
                        <template
                          v-for="(material, index2) in item.materials"
                          :key="index2"
                        >
                          <table class="table table-bordered table-rounded">
                            <tbody>
                              <tr>
                                <td colspan="3" class="bg-light-primary">
                                  {{ material.material_name }}
                                  <button
                                    type="button"
                                    class="btn btn-primary p-0 ms-2"
                                    @click="onAddLot(material)"
                                  >
                                    <i class="fas fa-plus px-2 pb-1"></i>
                                  </button>
                                </td>
                              </tr>
                              <template
                                v-for="(lot, index3) in material.lots"
                                :key="index3"
                              >
                                <tr>
                                  <td>
                                    <template v-if="material.is_need_lots">
                                      <input
                                        type="text"
                                        class="form-control form-control-sm"
                                        v-model="lot.lot_number"
                                        placeholder="Lot Number"
                                      />
                                    </template>
                                    <template v-else>
                                      <span
                                        class="d-flex flex-column pt-2 text-center"
                                        >Qty</span
                                      >
                                    </template>
                                  </td>
                                  <td>
                                    <div class="d-flex">
                                      <input
                                        type="number"
                                        class="form-control form-control-sm"
                                        v-model="lot.quantity"
                                        placeholder="Quantity"
                                      />

                                      <span class="pt-2 ms-2">kg</span>
                                    </div>
                                  </td>
                                  <td
                                    class="pt-5 text-center"
                                    style="width: 40px"
                                  >
                                    <i
                                      role="button"
                                      class="fas fa-trash"
                                      @click="onRemoveLot(index, material.lots)"
                                    ></i>
                                  </td>
                                </tr>
                              </template>
                            </tbody>
                          </table>
                        </template>
                      </template>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button
          :disabled="loading"
          type="button"
          class="btn btn-primary"
          @click="onSaveDelivery"
        >
          {{ loading ? "Please wait..." : "Save" }}
          <div v-if="loading" class="spinner-border spinner-border-sm" />
        </button>
      </div>
    </VForm>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import { useRouter } from "vue-router";
import type { MultipleForm } from "@/services/incoming-transaction/type";
import { Form as VForm } from "vee-validate";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";

export default defineComponent({
  name: "incoming-transaction-form",
  components: { VForm, Multiselect },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const router = useRouter();
    const incomingTransaction = ref<MultipleForm>({
      delivery_number: "",
      truck_number: "",
      truck_type: "",
      shipping_date: "",
      estimated_arrival_time: "",
      purchase_orders: [],
    });
    const loading = ref<boolean>(false);

    const poList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const poStore = usePurchaseOrderStore();
    const poSearch = ref("");
    const optionPo = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "number",
      search: undefined,
      isActive: true,
    });
    const fetchPo = () => {
      poStore
        .fetchPurchaseOrder(
          {
            q: poSearch.value,
            empty_delivery: true,
          },
          optionPo.value
        )
        .then((response) => {
          poList.value.options = DropdownList(response.data.data);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };
    const poSearchList = (query) => {
      poSearch.value = query;
    };

    const getMaterials = (poUuid, index) => {
      if (!poUuid) return;

      if (
        typeof incomingTransaction.value.purchase_orders === "object" &&
        incomingTransaction.value.purchase_orders[index]
      ) {
        incomingTransaction.value.purchase_orders[index].loading = true;
      }

      poStore
        .getMaterials(poUuid)
        .then((response) => {
          if (
            response.data.data.length > 0 &&
            typeof incomingTransaction.value.purchase_orders === "object" &&
            incomingTransaction.value.purchase_orders[index]
          ) {
            incomingTransaction.value.purchase_orders[index].materials = [];

            for (const item of response.data.data) {
              if (incomingTransaction.value.purchase_orders[index].materials) {
                incomingTransaction.value.purchase_orders[
                  index
                ].materials?.push({
                  material_name: item.material,
                  quantity: 0,
                  is_need_lots: true,
                  lots: [],
                });
              }
            }
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          if (
            typeof incomingTransaction.value.purchase_orders === "object" &&
            incomingTransaction.value.purchase_orders[index]
          ) {
            incomingTransaction.value.purchase_orders[index].loading = false;
          }
        });
    };

    const onAddMaterial = () => {
      incomingTransaction.value.purchase_orders?.push({
        purchase_order_id: "",
        materials: [],
      });
    };

    const onRemoveMaterial = (index) => {
      if (incomingTransaction.value.purchase_orders) {
        incomingTransaction.value.purchase_orders.splice(index, 1);
      }
    };

    const onSaveDelivery = () => {
      console.log(incomingTransaction.value);
    };

    const onAddLot = (material) => {
      material.lots.push({
        lot_number: material.is_need_lots ? "" : "0",
        quantity: 0,
      });
    };

    const onRemoveLot = (index, lots) => {
      lots.splice(index, 1);
    };

    watchEffect(fetchPo);

    watch(
      () =>
        incomingTransaction.value?.purchase_orders?.map(
          (item) => item.purchase_order_id
        ) || [],
      (newValues, oldValues) => {
        newValues.forEach((uuid, index) => {
          if (uuid && uuid !== oldValues[index]) {
            getMaterials(uuid, index);
          }
        });
      }
    );

    return {
      router,
      incomingTransaction,
      loading,
      poList,
      poSearchList,
      onAddMaterial,
      onRemoveMaterial,
      onAddLot,
      onRemoveLot,
      onSaveDelivery,
    };
  },
});
</script>
