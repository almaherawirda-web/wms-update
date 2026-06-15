<template>
  <h3 class="mt-5">Continue to Receiving</h3>
  <small class="text-muted"
    >The receiving input will continue to distribution and will do parallel with
    quality check</small
  >
  <div class="card mt-5">
    <div class="card-body p-9">
      <div
        v-if="showForm"
        class="d-flex flex-column text-center py-5 signature-container bg-light-secondary border border-dashed border-secondary rounded"
      >
        <div>
          <canvas ref="canvas" width="500" height="200"></canvas>
        </div>
        <div class="mt-3">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-secondary btn-lg me-3"
            @click="onClearSignature"
          >
            Reset Signature
          </button>
          <button
            :disabled="loading"
            type="submit"
            class="btn btn-primary btn-lg"
            @click="onApproveConfirmation"
          >
            <KTIcon
              v-if="!loading"
              icon-name="check-square"
              class="fs-2"
            ></KTIcon>
            {{ loading ? "Please wait..." : "Continue" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>
      <template v-else>
        <h1 class="mb-10">Signature</h1>
        <img
          :alt="attachment.remarks"
          :src="attachment.file_url"
          style="width: 50%"
        />
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import SignaturePad from "signature_pad";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import { useReceivingFileStore } from "@/services/receiving-file/ReceivingFileService";
import type { ReceivingFile } from "@/services/receiving-file/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type { ReceivingTransactionQuality } from "@/services/receiving-transaction-quality/type";

export default defineComponent({
  name: "receiving-input-continue-signature",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => ReceivingTransactionQuality,
      required: true,
    },
  },
  setup(props, { emit }) {
    const receivingFileStore = useReceivingFileStore();
    const signaturePad = ref<SignaturePad | null>(null);
    const canvas = ref<HTMLCanvasElement | null>(null);
    const loading = ref<boolean>(false);
    const showForm = ref<boolean>(true);
    const attachment = ref<ReceivingFile>({});

    onMounted(() => {
      if (canvas.value) {
        const canvasElement = canvas.value;
        const ctx = canvasElement.getContext("2d");

        canvasElement.width = canvasElement.offsetWidth;
        canvasElement.height = canvasElement.offsetHeight;

        if (ctx) {
          ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
        }

        signaturePad.value = new SignaturePad(canvasElement);
      }
    });

    const onClearSignature = () => {
      if (signaturePad.value) {
        signaturePad.value.clear();
      }
    };

    const onApproveConfirmation = () => {
      if (signaturePad.value && signaturePad.value.isEmpty()) {
        push.error("Please provide a signature.");
        return;
      }

      Swal.fire({
        title: "Continue Confirmation",
        text: "By clicking the continue button, data will be continue to receiving process",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Continue!",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          doUploadSignature();
        }
      });
    };

    const doUploadSignature = async () => {
      const formData = new FormData();

      if (signaturePad.value) {
        const signatureDataUrl = signaturePad.value.toDataURL("image/png");
        formData.append("file", signatureDataUrl);
      }

      receivingFileStore
        .continueAttachmentUpload(props.payloads.uuid, formData)
        .then(() => {
          push.success("Signature has been added.");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    return {
      loading,
      showForm,
      canvas,
      attachment,
      onClearSignature,
      onApproveConfirmation,
    };
  },
});
</script>

<style scoped>
canvas {
  border: 1px dashed #ccc;
  background-color: #fff;
}
</style>
