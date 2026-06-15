<template>
  <div :class="widgetClasses" class="card">
    <PurchaseOrderOverdue />

    <div
      class="card-header border-0 pt-6 d-flex align-items-center justify-content-between flex-wrap gap-3"
    >
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-icon btn-light btn-sm" @click="onPrev">
          <i class="fas fa-chevron-left fs-7"></i>
        </button>
        <select
          class="form-select w-auto"
          v-model="selectedMonth"
          @change="fetchPurchaseOrder"
        >
          <option
            v-for="(month, index) in monthOptions"
            :key="index"
            :value="index + 1"
          >
            {{ month }}
          </option>
        </select>
        <select
          class="form-select w-auto"
          v-model="selectedYear"
          @change="fetchPurchaseOrder"
        >
          <option v-for="year in yearOptions" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
        <button class="btn btn-icon btn-light btn-sm" @click="onNext">
          <i class="fas fa-chevron-right fs-7"></i>
        </button>
      </div>

      <div class="d-flex align-items-center gap-6">
        <div class="d-flex flex-column align-items-center">
          <span class="fw-bold fs-4 text-gray-800">
            {{
              purchaseOrders.reduce((acc, item) => acc + item.records.length, 0)
            }}
          </span>
          <span class="text-muted fs-7">Total PO</span>
        </div>
        <div class="separator separator-dashed h-40px"></div>
        <div class="d-flex flex-column align-items-center">
          <span class="fw-bold fs-4 text-gray-800">{{
            purchaseOrders.length
          }}</span>
          <span class="text-muted fs-7">Weeks</span>
        </div>
      </div>
    </div>
    <div class="card-body pt-3">
      <table
        class="table table-bordered table align-middle table-row-dashed no-footer"
      >
        <tbody>
          <template v-for="(item, index) in purchaseOrders" :key="index">
            <tr class="bg-light-primary">
              <td colspan="2">
                <div class="d-flex align-items-center gap-2 py-1">
                  <KTIcon icon-name="calendar" icon-class="fs-5 text-primary" />
                  <span class="fw-bold text-primary"
                    >Week {{ item.week }}, {{ item.year }}</span
                  >
                  <span class="badge badge-light-primary ms-1"
                    >{{ item.records.length }} PO's</span
                  >
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <table class="table table-row-dashed table-hover mb-0">
                  <template
                    v-for="(po, poIndex) in item.records"
                    :key="poIndex"
                  >
                    <tr>
                      <td class="w-200px">
                        <div class="d-flex flex-column gap-1">
                          <span class="text-black fw-bolder">{{
                            po.number
                          }}</span>
                          <div>
                            <span
                              v-if="
                                $isDueDate(po.estimated_arrival_time ?? '') &&
                                po.status !== 2
                              "
                              class="badge badge-danger"
                              >Due Date</span
                            >
                            <span
                              v-else-if="po.status === 1"
                              class="badge badge-primary"
                              >On Progress</span
                            >
                            <span
                              v-else-if="po.status === 2"
                              class="badge badge-success"
                              >Done</span
                            >
                            <span
                              v-else-if="po.status === 3"
                              class="badge badge-danger"
                              >Cancelled</span
                            >
                          </div>
                        </div>
                      </td>
                      <td class="w-250px">
                        <span>{{
                          typeof po.supplier_source === "object"
                            ? po.supplier_source?.name
                            : ""
                        }}</span>
                        <br />
                        <small class="text-muted">{{
                          po.supplier_source &&
                          typeof po.supplier_source === "object" &&
                          po.supplier_source.supplier &&
                          typeof po.supplier_source.supplier === "object" &&
                          po.supplier_source.supplier.name
                            ? po.supplier_source.supplier.name
                            : ""
                        }}</small>
                      </td>
                      <td class="w-200px">
                        <span class="text-muted fs-7">Date Created</span>
                        <br />
                        <span>{{ $dateFormat(po.po_created_date ?? "") }}</span>
                      </td>
                      <td class="w-200px">
                        <span class="text-muted fs-7">Estimation</span>
                        <br />
                        <span>{{
                          $dateFormat(po.estimated_arrival_time ?? "")
                        }}</span>
                        <br />
                        <span class="text-muted fs-7">Actual</span>
                        <br />
                        <span>{{
                          $dateFormat(po.actual_arrival_time ?? "")
                        }}</span>
                      </td>
                      <td>
                        <div
                          v-for="(mat, matIndex) in po.purchase_order_materials"
                          :key="matIndex"
                          class="d-flex align-items-center gap-2 mb-1"
                        >
                          <span class="badge badge-light-primary">{{
                            typeof mat.material === "object"
                              ? mat.material?.name
                              : mat.material
                          }}</span>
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
                      <td class="w-80px text-center">
                        <RouterLink
                          :to="`/purchase-orders/${po.uuid}`"
                          class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                        >
                          <KTIcon icon-name="folder" icon-class="fs-3" />
                        </RouterLink>
                      </td>
                    </tr>
                    <template
                      v-if="
                        po.purchase_order_materials &&
                        po.purchase_order_materials.length > 0
                      "
                    >
                      <PurchaseOrderDeliveryThumbnail
                        :purchase-order-material="po.purchase_order_materials"
                        :with-table-style="true"
                        :table-colspan="`6`"
                      />
                    </template>
                  </template>
                </table>
              </td>
            </tr>
          </template>

          <tr v-if="purchaseOrders.length === 0 && !loading">
            <td colspan="2" class="text-center text-muted py-10">
              No purchase orders found for this period.
            </td>
          </tr>

          <tr v-if="loading">
            <td colspan="2" class="text-center py-10">
              <span
                class="spinner-border spinner-border-sm text-primary me-2"
              ></span>
              Loading...
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="card-footer">
      <PurchaseOrderFooter />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { PurchaseOrderMonthlyProperties } from "@/services/purchase-order/type";
import errorHandler from "@/services/ErrorService";
import PurchaseOrderOverdue from "@/components/pages/purchase-order/PurchaseOrderOverdue.vue";
import PurchaseOrderFooter from "@/components/pages/purchase-order/PurchaseOrderFooter.vue";
import PurchaseOrderDeliveryThumbnail from "@/components/pages/purchase-order/PurchaseOrderDeliveryThumbnail.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "purchase-order-monthly",
  components: {
    KTIcon,
    PurchaseOrderDeliveryThumbnail,
    PurchaseOrderFooter,
    PurchaseOrderOverdue,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    filter: { type: String, required: false, default: "" },
  },
  setup(props) {
    const purchaseOrderStore = usePurchaseOrderStore();
    const purchaseOrders = ref<PurchaseOrderMonthlyProperties[]>([]);
    const loading = ref(true);

    const now = new Date();
    const selectedMonth = ref(now.getMonth() + 1);
    const selectedYear = ref(now.getFullYear());
    const monthOptions = ref([
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]);
    const yearOptions = ref(
      Array.from({ length: 5 }, (_, i) => now.getFullYear() - 3 + i)
    );

    const fetchPurchaseOrder = () => {
      loading.value = true;
      purchaseOrders.value = [];

      purchaseOrderStore
        .fetchPurchaseOrder({
          filter: props.filter,
          month: selectedMonth.value,
          year: selectedYear.value,
        })
        .then((response) => {
          purchaseOrders.value = response.data.data;
          loading.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onPrev = () => {
      if (selectedMonth.value <= 1) {
        selectedMonth.value = 12;
        selectedYear.value--;
      } else {
        selectedMonth.value--;
      }
      fetchPurchaseOrder();
    };

    const onNext = () => {
      if (selectedMonth.value >= 12) {
        selectedMonth.value = 1;
        selectedYear.value++;
      } else {
        selectedMonth.value++;
      }
      fetchPurchaseOrder();
    };

    onMounted(() => {
      fetchPurchaseOrder();
    });

    return {
      loading,
      purchaseOrders,
      selectedMonth,
      selectedYear,
      monthOptions,
      yearOptions,
      fetchPurchaseOrder,
      onPrev,
      onNext,
    };
  },
});
</script>
