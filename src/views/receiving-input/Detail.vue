<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
    <template v-if="receivingTransaction && receivingTransaction.uuid">
      <div class="col-12">
        <!-- General Information -->
        <ReceivingInputInformation
          :payloads="receivingTransaction"
        ></ReceivingInputInformation>

        <!-- Security Form -->
        <ReceivingInputSecurity
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.security_form
          "
          :payloads="receivingTransaction"
          @update:payloads="updatePayloads"
        ></ReceivingInputSecurity>

        <!-- Weighbridge Form -->
        <ReceivingInputWeighbridge
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            (receivingTransaction.utils.weighbridge_form ||
              receivingTransaction.utils.weighbridge_out_form)
          "
          :payloads="receivingTransaction"
          @update:payloads="updatePayloads"
        ></ReceivingInputWeighbridge>

        <!-- Receiving Form -->
        <ReceivingInputReceiving
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.receiving_form
          "
          :payloads="receivingTransaction"
          @update:payloads="updatePayloads"
        ></ReceivingInputReceiving>

        <!-- QC Form -->
        <ReceivingInputQuality
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.qc_form
          "
          :payloads="receivingTransaction"
          @update:payloads="updatePayloads"
        ></ReceivingInputQuality>

        <!-- Functional Button -->
        <ReceivingInputAttachment
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.can_add_attachment
          "
          :payloads="receivingTransaction"
        ></ReceivingInputAttachment>

        <!-- Signature and Approve -->
        <ReceivingInputSignature
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.can_add_signature
          "
          :payloads="receivingTransaction"
          @update:payloads="updatePayloads"
        ></ReceivingInputSignature>

        <!-- Temporary Weighbridge out Sign -->
        <!-- Need to modify later! -->
        <ReceivingInputSignature
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.can_add_signature &&
            receivingTransaction.utils.weighbridge_form &&
            receivingTransaction.utils.weighbridge_out_form
          "
          :payloads="receivingTransaction"
          :out="`out`"
          @update:payloads="updatePayloads"
        ></ReceivingInputSignature>

        <!-- Temporary Security out Sign -->
        <!-- Need to modify later! -->
        <ReceivingInputSignature
          v-if="
            typeof receivingTransaction.utils === 'object' &&
            receivingTransaction.utils.can_add_signature &&
            receivingTransaction.utils.security_form &&
            receivingTransaction.utils.security_out_form
          "
          :payloads="receivingTransaction"
          :out="`out2`"
          @update:payloads="updatePayloads"
        ></ReceivingInputSignature>
      </div>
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
import ReceivingInputAttachment from "@/components/pages/receiving-input/ReceivingInputAttachment.vue";
import ReceivingInputSignature from "@/components/pages/receiving-input/ReceivingInputSignature.vue";
import ReceivingInputSecurity from "@/components/pages/receiving-input/ReceivingInputSecurity.vue";
import ReceivingInputWeighbridge from "@/components/pages/receiving-input/ReceivingInputWeighbridge.vue";
import ReceivingInputReceiving from "@/components/pages/receiving-input/ReceivingInputReceiving.vue";
import ReceivingInputQuality from "@/components/pages/receiving-input/ReceivingInputQuality.vue";

export default defineComponent({
  name: "receiving-detail",
  components: {
    ReceivingInputQuality,
    ReceivingInputReceiving,
    ReceivingInputWeighbridge,
    ReceivingInputSecurity,
    ReceivingInputSignature,
    ReceivingInputAttachment,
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

    const updatePayloads = () => {
      getMaterialId();
    };

    onMounted(() => {
      getMaterialId();
    });

    return {
      id,
      route,
      receivingTransaction,
      updatePayloads,
      loading,
    };
  },
});
</script>
