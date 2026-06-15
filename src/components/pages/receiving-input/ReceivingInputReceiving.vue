<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <!-- Form for pallet type -->
      <ReceptionPalletType
        v-if="!payloads.is_warehouse_tank"
        :receiving-transaction="payloads"
        :receiving-transaction-receiving="receivingTransactionReceiving"
        @update:payloads="onUpdatePayloads"
      />

      <!-- Form for non pallet type (liquid: fresh milk, etc) -->
      <ReceptionNonPalletType
        v-if="payloads.is_warehouse_tank"
        :receiving-transaction="payloads"
        :receiving-transaction-receiving="receivingTransactionReceiving"
        @update:payloads="onUpdatePayloads"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import { useReceivingTransactionReceivingStore } from "@/services/receiving-transaction-receiving/ReceivingTransactionReceivingService";
import type { ReceivingTransactionReceiving } from "@/services/receiving-transaction-receiving/type";
import errorHandler from "@/services/ErrorService";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import ReceptionPalletType from "@/components/pages/reception/ReceptionPalletType.vue";
import ReceptionNonPalletType from "@/components/pages/reception/ReceptionNonPalletType.vue";

export default defineComponent({
  name: "receiving-input-receiving",
  components: {
    ReceptionNonPalletType,
    ReceptionPalletType,
  },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props, { emit }) {
    const receivingTransactionReceivingStore =
      useReceivingTransactionReceivingStore();
    const receivingTransactionReceiving = ref<ReceivingTransactionReceiving>(
      {}
    );

    const getReceiving = () => {
      if (props.payloads.uuid) {
        receivingTransactionReceivingStore
          .getReceiving(props.payloads.uuid ?? "")
          .then((response) => {
            receivingTransactionReceiving.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onUpdatePayloads = () => {
      emit("update:payloads");
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getReceiving();
        }
      },
      { immediate: true }
    );

    return {
      receivingTransactionReceiving,
      onUpdatePayloads,
    };
  },
});
</script>
