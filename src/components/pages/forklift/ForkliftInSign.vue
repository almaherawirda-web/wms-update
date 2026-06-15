<template>
  <div
    class="modal fade"
    id="rack-select-container-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered mw-600px">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Sign to finish the task</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-10 px-lg-10">
          <div
            class="d-flex flex-column justify-content-center align-items-center py-5"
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
                Reset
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
                {{ loading ? "Please wait..." : "Finish Task" }}
                <div v-if="loading" class="spinner-border spinner-border-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, nextTick, onMounted, ref, watch } from "vue";
import SignaturePad from "signature_pad";
import { push } from "notivue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "forklift-in-sign",
  components: { KTIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["close-modal", "finish-task"],
  setup(props, { emit }) {
    const signaturePad = ref<SignaturePad | null>(null);
    const canvas = ref<HTMLCanvasElement | null>(null);
    const loading = ref<boolean>(false);

    const onClose = () => {
      emit("close-modal");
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

    const resizeCanvas = () => {
      if (canvas.value) {
        const canvasElement = canvas.value;
        const parent = canvasElement.parentElement;

        if (parent) {
          canvasElement.width = 500;
          canvasElement.height = 200;
        }

        const ctx = canvasElement.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
        }
      }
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

      loading.value = true;
      emit("finish-task");
    };

    watch(
      () => props.show,
      (newVal) => {
        if (newVal) {
          nextTick(() => {
            resizeCanvas();
            if (canvas.value) {
              signaturePad.value = new SignaturePad(canvas.value);
            }
          });
        }
      }
    );

    return {
      canvas,
      loading,
      onClose,
      onApproveConfirmation,
      onClearSignature,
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
