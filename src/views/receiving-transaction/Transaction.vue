<template>
  <div class="mb-5 mb-xl-8">
    <template v-if="receivingTransaction && receivingTransaction.uuid">
      <template v-if="receivingTransaction && receivingTransaction.uuid">
        <div class="col-12">
          <!-- General Information -->
          <ReceivingInputInformation :payloads="receivingTransaction" />

          <!-- Security Form -->
          <ReceivingInputSecurity
            v-if="
              typeof receivingTransaction.utils === 'object' &&
              receivingTransaction.utils.security_form
            "
            :payloads="receivingTransaction"
            @update:payloads="onUpdatePayloads"
          />

          <!-- Functional Button -->
          <ReceivingInputAttachment
            v-if="
              typeof receivingTransaction.utils === 'object' &&
              receivingTransaction.utils.can_add_attachment
            "
            :payloads="receivingTransaction"
          />

          <!-- Signature and Approve -->
          <ReceivingInputSignature
            v-if="
              typeof receivingTransaction.utils === 'object' &&
              receivingTransaction.utils.can_add_signature
            "
            :payloads="receivingTransaction"
            @update:payloads="onUpdatePayloads"
          />
        </div>
      </template>
    </template>
    <template v-else>
      <div class="col-12">
        <div class="card">
          <div class="card-body">
            <template v-if="loading">
              <p class="mb-0">Loading ...</p>
            </template>
            <template v-else>
              <p class="mb-0">
                No <strong>Incoming Transaction</strong> or
                <strong>Material ID</strong> detected, please re-check your
                QR-Code
              </p>
            </template>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import errorHandler from "@/services/ErrorService";
import ReceivingInputInformation from "@/components/pages/receiving-input/ReceivingInputInformation.vue";
import ReceivingInputSecurity from "@/components/pages/receiving-input/ReceivingInputSecurity.vue";
import ReceivingInputSignature from "@/components/pages/receiving-input/ReceivingInputSignature.vue";
import ReceivingInputAttachment from "@/components/pages/receiving-input/ReceivingInputAttachment.vue";

export default defineComponent({
  name: "receiving-transaction-transaction",
  components: {
    ReceivingInputAttachment,
    ReceivingInputSignature,
    ReceivingInputSecurity,
    ReceivingInputInformation,
  },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    const receivingTransactionStore = useReceivingTransactionStore();
    const receivingTransaction = ref<ReceivingTransaction>({});
    const loading = ref<boolean>(false);

    const getMaterialId = () => {
      loading.value = true;

      receivingTransactionStore
        .getMaterialId(id ?? "")
        .then((response) => {
          receivingTransaction.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onUpdatePayloads = () => {
      getMaterialId();
    };

    onMounted(() => {
      getMaterialId();
    });

    return {
      id,
      route,
      receivingTransaction,
      loading,
      onUpdatePayloads,
    };
  },
});
</script>
