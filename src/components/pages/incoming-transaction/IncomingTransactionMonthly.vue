<template>
  <div :class="widgetClasses" class="card">
    <IncomingTransactionOverdue />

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
          @change="fetchIncomingTransactions"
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
          @change="fetchIncomingTransactions"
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
              incomingTransactions.reduce(
                (acc, item) => acc + item.records.length,
                0
              )
            }}
          </span>
          <span class="text-muted fs-7">Total Delivery</span>
        </div>
        <div class="separator separator-dashed h-40px"></div>
        <div class="d-flex flex-column align-items-center">
          <span class="fw-bold fs-4 text-gray-800">{{
            incomingTransactions.length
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
          <template v-for="(item, index) in incomingTransactions" :key="index">
            <tr class="bg-light-primary">
              <td colspan="2">
                <div class="d-flex align-items-center gap-2 py-1">
                  <KTIcon icon-name="calendar" icon-class="fs-5 text-primary" />
                  <span class="fw-bold text-primary">
                    Week {{ item.week }}, {{ item.year }}
                  </span>
                  <span class="badge badge-light-primary ms-1">
                    {{ item.records.length }} delivery's
                  </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <table class="table table-row-dashed table-hover mb-0">
                  <tbody>
                    <tr
                      v-for="(delivery, index2) in item.records"
                      :key="index2"
                    >
                      <td class="w-200px">
                        <div class="d-flex flex-column gap-1">
                          <span class="text-black fw-bolder">{{
                            delivery.delivery_number
                          }}</span>
                          <div>
                            <span
                              v-if="
                                $isDueDate(
                                  delivery.estimated_arrival_time ?? ''
                                ) && delivery.status !== 2
                              "
                              class="badge badge-danger"
                              >Due Date</span
                            >
                            <span
                              v-else-if="delivery.status === 1"
                              class="badge badge-warning"
                              >Delivery</span
                            >
                            <span
                              v-else-if="delivery.status === 2"
                              class="badge badge-success"
                              >Received</span
                            >
                            <span
                              v-else-if="delivery.status === 3"
                              class="badge badge-danger"
                              >Canceled</span
                            >
                            <span
                              v-else-if="delivery.status === 4"
                              class="badge badge-secondary"
                              >Adjusted</span
                            >
                          </div>
                        </div>
                      </td>
                      <td class="w-200px">
                        <span class="text-muted fs-7">Supplier</span>
                        <br />
                        <span class="text-black">{{
                          typeof delivery.supplier === "object"
                            ? delivery.supplier?.name
                            : ""
                        }}</span>
                      </td>
                      <td class="w-180px">
                        <span class="text-muted fs-7">Shipping Date</span>
                        <br />
                        <span>{{
                          $dateFormat(delivery.shipping_date ?? "")
                        }}</span>
                      </td>
                      <td class="w-200px">
                        <div
                          class="border border-dashed rounded px-4 py-2"
                          :class="
                            delivery.status === 2
                              ? 'bg-light-success border-success'
                              : delivery.status === 1 &&
                                !$isDueDate(
                                  delivery.estimated_arrival_time ?? ''
                                )
                              ? 'bg-light-warning border-warning'
                              : 'bg-light-danger border-danger'
                          "
                        >
                          <small class="d-block text-black">
                            <i class="fas fa-truck fs-8 text-black me-1"></i>
                            {{ $dateFormat(delivery.estimated_arrival_time) }}
                          </small>
                          <small class="d-block text-black">
                            <i class="fas fa-check fs-8 text-black me-3"></i>
                            {{ $dateFormat(delivery.actual_arrival_time) }}
                          </small>
                        </div>
                      </td>
                      <td>
                        <span class="text-muted fs-7">Truck ID</span>
                        <br />
                        <span>{{ delivery.truck_number }}</span>
                      </td>
                      <td>
                        <div
                          v-for="(
                            mat, matIndex
                          ) in delivery.incoming_transaction_materials"
                          :key="matIndex"
                          class="d-flex align-items-center gap-2 mb-1"
                        >
                          <span class="badge badge-light-primary">{{
                            typeof mat.material === "object" && mat.material
                              ? mat.material.name
                              : typeof mat.purchase_order_material ===
                                  "object" &&
                                typeof mat.purchase_order_material.material ===
                                  "object"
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
                          :to="`/incoming-transactions/${delivery.uuid}`"
                          class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                        >
                          <KTIcon icon-name="folder" icon-class="fs-3" />
                        </RouterLink>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </template>

          <tr v-if="incomingTransactions.length === 0 && !loading">
            <td colspan="2" class="text-center text-muted py-10">
              No deliveries found for this period.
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
      <IncomingTransactionFooter />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransactionMonthlyProperties } from "@/services/incoming-transaction/type";
import errorHandler from "@/services/ErrorService";
import IncomingTransactionOverdue from "@/components/pages/incoming-transaction/IncomingTransactionOverdue.vue";
import IncomingTransactionFooter from "@/components/pages/incoming-transaction/IncomingTransactionFooter.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "incoming-transaction-monthly",
  components: { KTIcon, IncomingTransactionFooter, IncomingTransactionOverdue },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    filter: { type: String, required: false, default: "" },
  },
  setup(props) {
    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransactions = ref<IncomingTransactionMonthlyProperties[]>(
      []
    );
    const loading = ref(true);

    const now = new Date();
    const selectedMonth = ref(now.getMonth() + 1);
    const selectedYear = ref(now.getFullYear());
    const monthOptions = [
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
    ];
    const yearOptions = Array.from(
      { length: 5 },
      (_, i) => now.getFullYear() - 3 + i
    );

    const fetchIncomingTransactions = () => {
      loading.value = true;
      incomingTransactions.value = [];

      incomingTransactionStore
        .fetchIncomingTransaction({
          filter: props.filter,
          month: selectedMonth.value,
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
      if (selectedMonth.value <= 1) {
        selectedMonth.value = 12;
        selectedYear.value--;
      } else {
        selectedMonth.value--;
      }
      fetchIncomingTransactions();
    };

    const onNext = () => {
      if (selectedMonth.value >= 12) {
        selectedMonth.value = 1;
        selectedYear.value++;
      } else {
        selectedMonth.value++;
      }
      fetchIncomingTransactions();
    };

    onMounted(fetchIncomingTransactions);

    return {
      loading,
      incomingTransactions,
      selectedMonth,
      selectedYear,
      monthOptions,
      yearOptions,
      fetchIncomingTransactions,
      onPrev,
      onNext,
    };
  },
});
</script>
