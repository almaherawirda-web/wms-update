<template>
  <div
    v-if="incomingTransactions.length > 0"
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
            <h3 class="mb-0 text-danger">Overdue Delivery</h3>
            <span class="text-muted fs-7">
              {{
                incomingTransactions.reduce(
                  (acc, item) => acc + item.records.length,
                  0
                )
              }}
              delivery(s) have passed their estimated arrival date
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
          <template v-for="(item, index) in incomingTransactions" :key="index">
            <!-- Week group header -->
            <tr
              class="bg-light cursor-pointer text-hover-primary"
              @click="toggleWeek(index)"
            >
              <td class="w-30px">
                <KTIcon icon-name="calendar" icon-class="fs-5" />
              </td>
              <td class="d-flex justify-content-between align-items-center">
                <span>
                  Week {{ item.week }}, {{ item.year }}
                  <span class="text-muted fw-normal fs-7"
                    >({{ item.records.length }} delivery`s)</span
                  >
                </span>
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

            <!-- Week content -->
            <tr v-show="!collapsedWeeks[index]">
              <td colspan="2">
                <table class="table table-row-dashed table-hover mb-0">
                  <tr v-for="(delivery, index2) in item.records" :key="index2">
                    <td class="w-250px">
                      <div class="d-flex flex-column">
                        <div>
                          <span class="badge badge-danger">
                            Overdue
                            {{ $overdueDays(delivery.estimated_arrival_time) }}
                            days
                          </span>
                        </div>
                        <span class="text-black fw-bolder">{{
                          delivery.delivery_number
                        }}</span>
                      </div>
                    </td>
                    <td class="w-250px">
                      <span class="text-muted">Supplier:</span>
                      <br />
                      <span class="text-black">{{
                        typeof delivery.supplier === "object"
                          ? delivery.supplier?.name
                          : ""
                      }}</span>
                    </td>
                    <td class="w-250px">
                      <span class="text-muted">Shipping Date:</span>
                      <br />
                      <span>{{
                        $dateFormat(delivery.shipping_date ?? "")
                      }}</span>
                    </td>
                    <td class="w-250px">
                      <span class="text-muted"
                        >Estimation:
                        <strong class="text-black fw-normal">{{
                          $dateFormat(delivery.estimated_arrival_time)
                        }}</strong></span
                      >
                      <br />
                      <span class="text-muted"
                        >Actual:
                        <strong class="text-black fw-normal">{{
                          $dateFormat(delivery.actual_arrival_time)
                        }}</strong></span
                      >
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
                            : typeof mat.purchase_order_material === "object" &&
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
                    <td class="w-100px">
                      <RouterLink
                        :to="`/incoming-transactions/${delivery.uuid}`"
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

          <tr v-if="incomingTransactions.length === 0 && !loading">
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
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransactionMonthlyProperties } from "@/services/incoming-transaction/type";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "incoming-transaction-overdue",
  components: { KTIcon },
  setup() {
    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransactions = ref<IncomingTransactionMonthlyProperties[]>(
      []
    );
    const loading = ref<boolean>(true);
    const showOverdue = ref<boolean>(true);
    const collapsedWeeks = ref<Record<number, boolean>>({});

    const toggleWeek = (index: number) => {
      collapsedWeeks.value[index] = !collapsedWeeks.value[index];
    };

    const fetchIncomingTransaction = () => {
      loading.value = true;
      incomingTransactions.value = [];

      incomingTransactionStore
        .fetchIncomingTransaction({ filter: "overdue" })
        .then((response) => {
          incomingTransactions.value = response.data.data;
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

    watchEffect(fetchIncomingTransaction);

    return {
      loading,
      incomingTransactions,
      showOverdue,
      collapsedWeeks,
      toggleWeek,
    };
  },
});
</script>
