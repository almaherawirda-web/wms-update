<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <div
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
            @click="onSave"
          >
            <KTIcon
              v-if="!loading"
              icon-name="check-square"
              class="fs-2"
            ></KTIcon>
            {{ loading ? "Please wait..." : "Save Sampling" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useSamplingFileStore } from "@/services/sampling-file/SamplingFileService";
import SignaturePad from "signature_pad";
import type { SamplingFile } from "@/services/sampling-file/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "sampling-product-signature",
  components: { KTIcon },
  props: {
    uuid: {
      type: String,
      required: false,
      default: "",
    },
    randomId: {
      type: String,
      required: false,
      default: "",
    },
    isNeedActionBack: {
      type: Boolean,
      required: false,
      default: false,
    },
    loading: {
      type: Boolean,
      required: false,
      default: false,
    },
    processSignatureUpload: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  emits: ["callback", "router-go-back"],
  setup(props, { emit }) {
    const samplingFileStore = useSamplingFileStore();
    const signaturePad = ref<SignaturePad | null>(null);
    const canvas = ref<HTMLCanvasElement | null>(null);
    const showForm = ref<boolean>(true);
    const attachment = ref<SamplingFile>({});

    const onClearSignature = () => {
      if (signaturePad.value) {
        signaturePad.value.clear();
      }
    };

    const onSave = () => {
      if (signaturePad.value && signaturePad.value.isEmpty()) {
        push.error("Please provide a signature.");
        return;
      }

      Swal.fire({
        title: "Save Confirmation",
        text: "By clicking the save button, the data will be processed. Make sure there are no wrong inputs.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Approve!",
      }).then((result) => {
        if (result.isConfirmed) {
          doSave();
        }
      });
    };

    const doSave = () => {
      if (props.isNeedActionBack) {
        emit("callback");
      } else {
        doUploadSignature();
      }
    };

    const doUploadSignature = async () => {
      const formData = new FormData();

      if (signaturePad.value) {
        formData.append("is_signature", "true");
        formData.append("remarks", "Signature Image");

        const signatureDataUrl = signaturePad.value.toDataURL("image/png");
        formData.append("file", signatureDataUrl);
      }

      const samplingFileAction = props.uuid
        ? samplingFileStore.attachmentUpload(props.uuid, formData)
        : samplingFileStore.dummyAttachmentUpload(props.randomId, formData);

      samplingFileAction
        .then(() => {
          push.success("Signature has been added.");
          emit("router-go-back");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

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

    watch(
      () => props.processSignatureUpload,
      () => {
        if (props.processSignatureUpload) {
          doUploadSignature();
        }
      },
      { immediate: true }
    );

    return {
      showForm,
      canvas,
      attachment,
      onClearSignature,
      onSave,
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
