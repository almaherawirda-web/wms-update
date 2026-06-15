<template>
  <div :class="widgetClasses" class="card">
    <PurchaseOrderOverdue></PurchaseOrderOverdue>

    <div
      class="card-header border-0 pt-6 d-flex align-items-center justify-content-between flex-wrap gap-3"
    >
      <div v-if="filter === 'weekly'" class="d-flex align-items-center gap-2">
        <button class="btn btn-icon btn-light btn-sm" @click="onPrev">
          <i class="fas fa-chevron-left fs-7"></i>
        </button>
        <select
          class="form-select w-auto"
          v-model="selectedWeek"
          @change="fetchPurchaseOrder"
        >
          <option v-for="week in weeks" :key="week" :value="week">
            Week {{ week }}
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
      <div v-else></div>

      <div class="d-flex align-items-center gap-6">
        <div class="d-flex flex-column align-items-center">
          <span class="fw-bold fs-4 text-gray-800">{{
            purchaseOrders.length
          }}</span>
          <span class="text-muted fs-7">Total PO</span>
        </div>
      </div>
    </div>
    <div class="card-body pt-3">
      <table
        class="table table-bordered table align-middle table-row-dashed no-footer"
      >
        <thead>
          <tr class="bg-light-primary">
            <th>PO Number</th>
            <th>Source</th>
            <th>PO Created Date</th>
            <th>PO Arrival Time</th>
            <th>Material</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in purchaseOrders" :key="index">
            <tr>
              <td class="w-200px">
                <div class="d-flex flex-column gap-1">
                  <span class="text-black fw-bolder">{{ item.number }}</span>
                  <div>
                    <span
                      v-if="
                        $isDueDate(item.estimated_arrival_time ?? '') &&
                        item.status !== 2
                      "
                      class="badge badge-danger"
                      >Due Date</span
                    >
                    <span
                      v-else-if="item.status === 1"
                      class="badge badge-primary"
                      >On Progress</span
                    >
                    <span
                      v-else-if="item.status === 2"
                      class="badge badge-success"
                      >Done</span
                    >
                    <span
                      v-else-if="item.status === 3"
                      class="badge badge-danger"
                      >Cancelled</span
                    >
                  </div>
                </div>
              </td>
              <td class="w-250px">
                <span>{{
                  typeof item.supplier_source === "object"
                    ? item.supplier_source?.name
                    : ""
                }}</span>
                <br />
                <small class="text-muted">{{
                  item.supplier_source &&
                  typeof item.supplier_source === "object" &&
                  item.supplier_source.supplier &&
                  typeof item.supplier_source.supplier === "object" &&
                  item.supplier_source.supplier.name
                    ? item.supplier_source?.supplier?.name
                    : ""
                }}</small>
              </td>
              <td class="w-180px">
                <span class="text-muted fs-7">Date Created</span>
                <br />
                <span>{{ $dateFormat(item.po_created_date) }}</span>
              </td>
              <td class="w-200px">
                <span class="text-muted fs-7">Estimation</span>
                <br />
                <span>{{
                  $dateFormat(item.estimated_arrival_time ?? "")
                }}</span>
                <br />
                <span class="text-muted fs-7">Actual</span>
                <br />
                <span>{{ $dateFormat(item.actual_arrival_time ?? "") }}</span>
              </td>
              <td>
                <div
                  v-for="(mat, matIndex) in item.purchase_order_materials"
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
                      typeof mat.uom === "object" ? mat.uom?.abbreviation : ""
                    }}</small
                  >
                </div>
              </td>
              <td class="w-80px text-center">
                <RouterLink
                  :to="`/purchase-orders/${item.uuid}`"
                  class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                >
                  <KTIcon icon-name="folder" icon-class="fs-3" />
                </RouterLink>
              </td>
            </tr>
            <template
              v-if="
                item.purchase_order_materials &&
                item.purchase_order_materials.length > 0
              "
            >
              <PurchaseOrderDeliveryThumbnail
                :purchase-order-material="item.purchase_order_materials"
                :with-table-style="true"
                :table-colspan="`6`"
              ></PurchaseOrderDeliveryThumbnail>
            </template>
          </template>

          <tr v-if="purchaseOrders.length === 0 && !loading">
            <td colspan="6" class="text-center text-muted py-10">
              No purchase orders found for this period.
            </td>
          </tr>

          <tr v-if="loading">
            <td colspan="6" class="text-center py-10">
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
import { defineComponent, ref, watchEffect } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { PurchaseOrderProperties } from "@/services/purchase-order/type";
import errorHandler from "@/services/ErrorService";
import moment from "moment/moment";
import PurchaseOrderOverdue from "@/components/pages/purchase-order/PurchaseOrderOverdue.vue";
import PurchaseOrderFooter from "@/components/pages/purchase-order/PurchaseOrderFooter.vue";
import PurchaseOrderDeliveryThumbnail from "@/components/pages/purchase-order/PurchaseOrderDeliveryThumbnail.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "purchase-order-filter",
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
    const purchaseOrders = ref<PurchaseOrderProperties[]>([]);
    const loading = ref(true);
    const currentWeek = moment().week();
    const selectedWeek = ref(currentWeek);
    const selectedYear = ref(moment().year());
    const weeks = Array.from({ length: 52 }, (_, i) => i + 1);
    const yearOptions = Array.from(
      { length: 5 },
      (_, i) => moment().year() - 3 + i
    );

    function fetchPurchaseOrder() {
      loading.value = true;
      purchaseOrders.value = [];

      purchaseOrderStore
        .fetchPurchaseOrder({
          filter: props.filter,
          week: selectedWeek.value,
          year: selectedYear.value,
        })
        .then((response) => {
          purchaseOrders.value = response.data.data;
          loading.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const onPrev = () => {
      if (selectedWeek.value <= 1) {
        selectedWeek.value = 52;
        selectedYear.value--;
      } else {
        selectedWeek.value--;
      }
      fetchPurchaseOrder();
    };

    const onNext = () => {
      if (selectedWeek.value >= 52) {
        selectedWeek.value = 1;
        selectedYear.value++;
      } else {
        selectedWeek.value++;
      }
      fetchPurchaseOrder();
    };

    watchEffect(fetchPurchaseOrder);

    return {
      loading,
      purchaseOrders,
      weeks,
      selectedWeek,
      selectedYear,
      yearOptions,
      fetchPurchaseOrder,
      onPrev,
      onNext,
    };
  },
});
</script>
