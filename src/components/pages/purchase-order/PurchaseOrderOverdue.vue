<template>
  <div
    v-if="purchaseOrders.length > 0"
    class="alert bg-light-danger border border-danger border-2 d-block mb-0 mx-10 mt-10"
  >
    <div class="d-flex flex-column px-7 py-5">
      <div class="d-flex justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="symbol symbol-40px">
            <span class="symbol-label bg-danger">
              <KTIcon icon-name="warning-2" icon-class="fs-2 text-white" />
            </span>
          </div>
          <div class="d-flex flex-column">
            <h3 class="mb-0 text-danger">Overdue Purchase Order</h3>
            <span class="text-muted fs-7">
              {{
                purchaseOrders.reduce(
                  (acc, item) => acc + item.records.length,
                  0
                )
              }}
              PO(s) have passed their estimated arrival date
            </span>
          </div>
        </div>

        <div class="d-flex">
          <button
            class="btn btn-sm btn-danger btn-active-color-white border border-danger px-3"
            @click="showOverdue = !showOverdue"
          >
            <i
              :class="showOverdue ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"
              class="fs-7 text-white me-1"
            ></i>
            <span class="fs-7 text-white fw-semibold">{{
              showOverdue ? "Hide" : "Show"
            }}</span>
          </button>
        </div>
      </div>

      <table
        v-if="showOverdue"
        class="table table-bordered bg-white align-middle table-row-dashed no-footer mt-5"
      >
        <tbody>
          <template v-for="(item, index) in purchaseOrders" :key="index">
            <!-- Week group -->
            <tr
              class="bg-light cursor-pointer text-hover-primary"
              @click="toggleWeek(index)"
            >
              <td class="w-30px">
                <KTIcon icon-name="calendar" icon-class="fs-5" />
              </td>
              <td class="d-flex justify-content-between align-items-center">
                <span
                  >Week {{ item.week }}, {{ item.year }}
                  <span class="text-muted fw-normal fs-7"
                    >({{ item.records.length }} PO`s)</span
                  ></span
                >
                <i
                  :class="
                    collapsedWeeks[index]
                      ? 'fas fa-chevron-down'
                      : 'fas fa-chevron-up'
                  "
                  class="fs-6 text-muted"
                ></i>
              </td>
            </tr>

            <!-- Content -->
            <tr v-show="!collapsedWeeks[index]">
              <td colspan="2">
                <table class="table table-row-dashed table-hover mb-0">
                  <tr v-for="(po, index) in item.records" :key="index">
                    <td class="w-250px">
                      <div class="d-flex flex-column">
                        <div>
                          <span class="badge badge-danger"
                            >Overdue
                            {{ $overdueDays(po.estimated_arrival_time) }}
                            days</span
                          >
                        </div>
                        <span class="text-black fw-bolder">{{
                          po.number
                        }}</span>
                      </div>
                    </td>
                    <td class="w-250px">
                      <span>
                        {{
                          typeof po.supplier_source === "object"
                            ? po.supplier_source?.name
                            : ""
                        }}
                      </span>
                      <br />
                      <small class="text-muted"
                        >Company:
                        {{
                          po.supplier_source &&
                          typeof po.supplier_source === "object" &&
                          po.supplier_source.supplier &&
                          typeof po.supplier_source.supplier === "object" &&
                          po.supplier_source.supplier.name
                            ? po.supplier_source.supplier.name
                            : ""
                        }}
                      </small>
                    </td>
                    <td class="w-250px">
                      <span class="text-muted">Date Created:</span>
                      <br />
                      <span>{{ $dateFormat(po.po_created_date) }}</span>
                    </td>
                    <td class="w-250px">
                      <span class="text-muted"
                        >Estimation:
                        <strong class="text-black fw-normal">{{
                          $dateFormat(po.estimated_arrival_time)
                        }}</strong></span
                      >
                      <br />
                      <span class="text-muted"
                        >Actual:
                        <strong class="text-black fw-normal">{{
                          $dateFormat(po.actual_arrival_time)
                        }}</strong></span
                      >
                    </td>
                    <td>
                      <div
                        v-for="(mat, matIndex) in po.purchase_order_materials"
                        :key="matIndex"
                        class="d-flex align-items-center gap-2 mb-1"
                      >
                        <span class="badge badge-light-primary">
                          {{
                            typeof mat.material === "object"
                              ? mat.material?.name
                              : mat.material
                          }}
                        </span>
                        <small class="text-muted"
                          >{{ $numberFormat(mat.quantity ?? 0) }}
                          {{
                            typeof mat.uom === "object"
                              ? mat.uom?.abbreviation
                              : ""
                          }}</small
                        >
                      </div>
                    </td>
                    <td class="w-100px">
                      <RouterLink
                        :to="`/purchase-orders/${po.uuid}`"
                        class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                      >
                        <KTIcon icon-name="folder" icon-class="fs-3" />
                      </RouterLink>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </template>

          <tr v-if="purchaseOrders.length === 0 && !loading">
            <td colspan="2">No data found.</td>
          </tr>

          <tr v-if="loading">
            <td colspan="2">Loading ...</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { PurchaseOrderMonthlyProperties } from "@/services/purchase-order/type";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "purchase-order-overdue",
  components: { KTIcon },
  setup() {
    const purchaseOrderStore = usePurchaseOrderStore();
    const purchaseOrders = ref<PurchaseOrderMonthlyProperties[]>([]);
    const loading = ref<boolean>(true);
    const collapsedWeeks = ref<Record<number, boolean>>({});
    const showOverdue = ref<boolean>(true);

    const toggleWeek = (index: number) => {
      collapsedWeeks.value[index] = !collapsedWeeks.value[index];
    };

    const fetchPurchaseOrder = () => {
      loading.value = true;
      purchaseOrders.value = [];

      purchaseOrderStore
        .fetchPurchaseOrder({
          filter: "overdue",
        })
        .then((response) => {
          purchaseOrders.value = response.data.data;
          loading.value = false;
          collapsedWeeks.value = response.data.data.reduce(
            (acc: Record<number, boolean>, _: any, i: number) => {
              acc[i] = i !== 0;
              return acc;
            },
            {}
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watchEffect(fetchPurchaseOrder);

    return {
      loading,
      purchaseOrders,
      showOverdue,
      collapsedWeeks,
      toggleWeek,
    };
  },
});
</script>
