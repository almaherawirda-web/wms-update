<!-- Deprecated -->
<template>
  <template
    v-if="
      typeof payloads.utils === 'object' &&
      typeof payloads.utils.button_next === 'object' &&
      payloads.utils.button_next.length > 0
    "
  >
    <div class="d-block text-center mt-5">
      <button
        v-for="(btn, index) in payloads.utils.button_next"
        :key="index"
        :disabled="loading"
        type="button"
        class="btn btn-primary btn-lg me-5 py-7"
        @click="
          nextStep(
            btn.next_status ?? '',
            btn.confirm_text ?? '',
            btn.detail_text ?? ''
          )
        "
      >
        {{ loading ? "Please wait..." : btn?.label }}
        <div v-if="loading" class="spinner-border spinner-border-sm" />
        <KTIcon
          v-if="!loading"
          :icon-name="btn.icon"
          class="fs-1 ms-2"
        ></KTIcon>
      </button>
    </div>
  </template>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "receiving-input-btn-continue",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props, { emit }) {
    const receivingTransactionStore = useReceivingTransactionStore();
    const loading = ref<boolean>(false);

    function nextStep(step: string, title: string, text: string) {
      Swal.fire({
        title: title,
        text: text,
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Process!",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          receivingTransactionStore
            .updateStatus(props.payloads.uuid ?? "", step)
            .then(() => {
              push.success(`Transaction already moved to next process`);
              emit("update:payloads");
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            })
            .finally(() => {
              loading.value = false;
            });
        }
      });
    }

    return {
      nextStep,
      loading,
    };
  },
});
</script>
