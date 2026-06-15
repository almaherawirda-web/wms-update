<template>
  <div class="w-800px">
    <div class="border rounded py-2 px-7 mb-5">
      <table class="table table-row-dashed">
        <tbody>
          <tr>
            <td class="w-25 text-muted">PO Number</td>
            <td>: 2505-15177-2604-0200</td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Company</td>
            <td>: Supplier 1 Co., Ltd.</td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Source</td>
            <td>: Source 1</td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Created Date</td>
            <td>: 28-04-2026</td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Estimated Arrival Time</td>
            <td>: 30-04-2026</td>
          </tr>
        </tbody>
      </table>
    </div>

    <table class="table table-bordered mb-5">
      <tbody>
        <tr>
          <td class="w-200px bg-light-primary">
            <span>Shipping Number</span>
          </td>
          <td>
            {{ incomingTransaction.delivery_number ?? "-" }}
          </td>
          <td rowspan="5" class="w-125px">
            <QrCodeImage :text="String(incomingTransaction.delivery_number)" />
          </td>
        </tr>
        <tr>
          <td class="w-200px bg-light-primary">
            <span>Shipping Date</span>
          </td>
          <td>30-04-2026</td>
        </tr>
        <tr>
          <td class="w-200px bg-light-primary">
            <span>Estimated Arrival Time</span>
          </td>
          <td>30-04-2026</td>
        </tr>
        <tr>
          <td class="w-200px bg-light-primary">
            <span>Truck ID</span>
          </td>
          <td>-</td>
        </tr>
        <tr>
          <td class="w-200px bg-light-primary">
            <span>Truck Type</span>
          </td>
          <td>-</td>
        </tr>
      </tbody>
    </table>

    <table class="table table-bordered">
      <thead>
        <tr class="bg-light-primary">
          <th class="text-center">No.</th>
          <th class="text-center">Material</th>
          <th class="text-center">Qty</th>
          <th class="text-center">Lot Number</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="w-50px text-center">1</td>
          <td>蔗糖素 70303</td>
          <td class="w-100px text-center">200kg</td>
          <td class="w-250px">
            <div>
              <span class="badge badge-secondary me-1">851-01</span>
              <small class="badge badge-light-primary">200 kg</small>
            </div>
            <div>
              <small class="text-muted"> Exp: 2027-04-01 00:00:00 </small>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import { useRoute } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransaction } from "@/services/incoming-transaction/type";

export default defineComponent({
  name: "incoming-transaction-print",
  components: { QrCodeImage },
  setup() {
    const route = useRoute();
    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransaction = ref<IncomingTransaction>({
      delivery_number: "",
      truck_number: "",
      truck_type: "",
      supplier: "",
      receiving_transaction: "",
    });

    const getDetail = (incomingUuid: string) => {
      incomingTransactionStore
        .detailIncomingTransaction(incomingUuid)
        .then((response) => {
          incomingTransaction.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => route.query.incoming,
      (val) => {
        if (val) {
          getDetail(String(val));
        }
      },
      { immediate: true }
    );

    return {
      incomingTransaction,
    };
  },
});
</script>
