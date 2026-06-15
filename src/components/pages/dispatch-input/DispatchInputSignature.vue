<template>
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
            {{ loading ? "Please wait..." : btnApprove }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>
      <template v-else>
        <h1 class="mb-10">
          Signature {{ config.type === "out" ? "Out" : "" }}
        </h1>
        <img
          :alt="attachment.remarks"
          :src="attachment.file_url"
          class="w-50"
        />

        <small class="d-block text-muted">
          {{ $dateFormat(attachment.created_at) }} -
          {{ $timeFormat(attachment.created_at) }}
        </small>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import type {
  DispatchOrder,
  DispatchUtilSignature,
} from "@/services/dispatch-order/type";
import SignaturePad from "signature_pad";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import { useDispatchFileStore } from "@/services/dispatch-file/DispatchFileService";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import type { DispatchFile } from "@/services/dispatch-file/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "dispatch-input-signature",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
    config: {
      type: Object as () => DispatchUtilSignature,
      required: true,
    },
    btnApprove: {
      type: String,
      required: false,
      default: "Approve Data",
    },
  },
  setup(props, { emit }) {
    const dispatchFileStore = useDispatchFileStore();
    const dispatchOrderStore = useDispatchOrderStore();
    const signaturePad = ref<SignaturePad | null>(null);
    const canvas = ref<HTMLCanvasElement | null>(null);
    const loading = ref<boolean>(false);
    const showForm = ref<boolean>(true);
    const attachment = ref<DispatchFile>({});

    const getSignature = () => {
      loading.value = true;

      dispatchFileStore
        .getAttachment(props.payloads.uuid, true, String(props.config.type))
        .then((response) => {
          if (response.data.data) {
            attachment.value = response.data.data;
            showForm.value = false;
          } else {
            showForm.value = true;
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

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
        title: "Approval Confirmation",
        text: "By clicking the approve button, the data will be processed in the next step. Make sure there are no wrong inputs.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Approve!",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          onApproveProcess();
        }
      });
    };

    const onApproveProcess = () => {
      dispatchOrderStore
        .approveProcess(String(props.payloads.uuid))
        .then(() => {
          push.success("Data has been approved.");
          doUploadSignature();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const doUploadSignature = async () => {
      const formData = new FormData();

      if (signaturePad.value) {
        formData.append("is_signature", "true");
        formData.append("remarks", "Signature Image");

        const signatureDataUrl = signaturePad.value.toDataURL("image/png");
        formData.append("file", signatureDataUrl);

        let typeState = props.payloads.utils?.weighbridge_state;
        if (props.payloads.utils?.security_state === "out") {
          typeState = props.payloads.utils?.security_state;
        }

        formData.append("type", String(typeState));
      }

      dispatchFileStore
        .attachmentUpload(props.payloads.uuid, formData)
        .then(() => {
          push.success("Signature has been added.");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getSignature();
        }
      },
      { immediate: true }
    );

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
