<template>
  <div :class="widgetClasses" class="card">
    <IncomingTransactionOverdue />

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
          @change="fetchIncomingTransaction"
        >
          <option v-for="week in weeks" :key="week" :value="week">
            Week {{ week }}
          </option>
        </select>
        <select
          class="form-select w-auto"
          v-model="selectedYear"
          @change="fetchIncomingTransaction"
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
            incomingTransactions.length
          }}</span>
          <span class="text-muted fs-7">Total Delivery</span>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <table
        class="table table-bordered table align-middle table-row-dashed no-footer"
      >
        <thead>
          <tr class="bg-light-primary">
            <th>Shipping Number</th>
            <th>Supplier</th>
            <th>Shipping Date</th>
            <th>Arrival Time</th>
            <th>Truck ID</th>
            <th>Material</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in incomingTransactions" :key="index">
            <td class="w-200px">
              <div class="d-flex flex-column gap-1">
                <span class="text-black fw-bolder">{{
                  item.delivery_number
                }}</span>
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
                    class="badge badge-warning"
                    >Delivery</span
                  >
                  <span
                    v-else-if="item.status === 2"
                    class="badge badge-success"
                    >Received</span
                  >
                  <span v-else-if="item.status === 3" class="badge badge-danger"
                    >Canceled</span
                  >
                  <span
                    v-else-if="item.status === 4"
                    class="badge badge-secondary"
                    >Adjusted</span
                  >
                </div>
              </div>
            </td>
            <td class="w-200px">
              <span class="text-black">{{
                typeof item.supplier === "object" ? item.supplier?.name : ""
              }}</span>
            </td>
            <td class="w-180px">
              <span>{{ $dateFormat(item.shipping_date ?? "") }}</span>
            </td>
            <td class="w-200px">
              <div
                class="border border-dashed rounded px-4 py-2"
                :class="
                  item.status === 2
                    ? 'bg-light-success border-success'
                    : item.status === 1 &&
                      !$isDueDate(item.estimated_arrival_time ?? '')
                    ? 'bg-light-warning border-warning'
                    : 'bg-light-danger border-danger'
                "
              >
                <small class="d-block text-black">
                  <i class="fas fa-truck fs-8 text-black me-1"></i>
                  {{ $dateFormat(item.estimated_arrival_time ?? "") }}
                </small>
                <small class="d-block text-black">
                  <i class="fas fa-check fs-8 text-black me-3"></i>
                  {{ $dateFormat(item.actual_arrival_time ?? "") }}
                </small>
              </div>
            </td>
            <td>
              <span>{{ item.truck_number }}</span>
            </td>
            <td>
              <div
                v-for="(mat, matIndex) in item.incoming_transaction_materials"
                :key="matIndex"
                class="d-flex align-items-center gap-2 mb-1"
              >
                <span class="badge badge-light-primary">{{
                  typeof mat.material === "object" && mat.material
                    ? mat.material.name
                    : typeof mat.purchase_order_material === "object" &&
                      typeof mat.purchase_order_material.material === "object"
                    ? mat.purchase_order_material.material.name
                    : ""
                }}</span>
                <small class="text-muted">{{
                  $numberFormat(mat.quantity ?? 0)
                }}</small>
              </div>
            </td>
            <td class="w-80px text-center">
              <RouterLink
                :to="`/incoming-transactions/${item.uuid}`"
                class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
              >
                <KTIcon icon-name="folder" icon-class="fs-3" />
              </RouterLink>
            </td>
          </tr>

          <tr v-if="incomingTransactions.length === 0 && !loading">
            <td colspan="7" class="text-center text-muted py-10">
              No deliveries found for this period.
            </td>
          </tr>

          <tr v-if="loading">
            <td colspan="7" class="text-center py-10">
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
      <IncomingTransactionFooter />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransactionProperties } from "@/services/incoming-transaction/type";
import errorHandler from "@/services/ErrorService";
import moment from "moment/moment";
import IncomingTransactionOverdue from "@/components/pages/incoming-transaction/IncomingTransactionOverdue.vue";
import IncomingTransactionFooter from "@/components/pages/incoming-transaction/IncomingTransactionFooter.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "incoming-transaction-filter",
  components: { KTIcon, IncomingTransactionFooter, IncomingTransactionOverdue },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    filter: { type: String, required: false, default: "" },
  },
  setup(props) {
    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransactions = ref<IncomingTransactionProperties[]>([]);
    const loading = ref(true);
    const selectedWeek = ref(moment().week());
    const selectedYear = ref(moment().year());
    const weeks = Array.from({ length: 52 }, (_, i) => i + 1);
    const yearOptions = Array.from(
      { length: 5 },
      (_, i) => moment().year() - 3 + i
    );

    const fetchIncomingTransaction = () => {
      loading.value = true;
      incomingTransactions.value = [];

      incomingTransactionStore
        .fetchIncomingTransaction({
          filter: props.filter,
          week: selectedWeek.value,
          year: selectedYear.value,
        })
        .then((response) => {
          incomingTransactions.value = response.data.data;
          loading.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onPrev = () => {
      if (selectedWeek.value <= 1) {
        selectedWeek.value = 52;
        selectedYear.value--;
      } else {
        selectedWeek.value--;
      }
      fetchIncomingTransaction();
    };

    const onNext = () => {
      if (selectedWeek.value >= 52) {
        selectedWeek.value = 1;
        selectedYear.value++;
      } else {
        selectedWeek.value++;
      }
      fetchIncomingTransaction();
    };

    watchEffect(fetchIncomingTransaction);

    return {
      loading,
      incomingTransactions,
      weeks,
      selectedWeek,
      selectedYear,
      yearOptions,
      fetchIncomingTransaction,
      onPrev,
      onNext,
    };
  },
});
</script>
