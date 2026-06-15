<template>
  <div
    class="modal fade"
    id="rack-select-container-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>{{ title }}</h2>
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
            class="d-flex flex-column justify-content-center align-items-center"
          >
            <div v-if="show">
              <qrcode-stream
                @decode="onDecode"
                @init="onInit"
                @error="onError"
              />
            </div>
            <div class="d-flex flex-column mt-3">
              <span class="mt-5">{{ information }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { QrcodeStream } from "vue3-qrcode-reader";

export default defineComponent({
  name: "scan-qr-code-modal",
  components: { QrcodeStream },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    title: {
      type: String,
      default: "Scan QR code",
    },
    information: {
      type: String,
      default: "Please scan the QR code to get the information detail.",
    },
    emitMethod: {
      type: String,
      required: true,
    },
  },
  emits: ["close-modal", "on-read-pallet", "on-read-qrcode"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    const onDecode = (decodedString: string) => {
      emit(
        props.emitMethod as "on-read-pallet" | "on-read-qrcode",
        decodedString
      );
    };

    const onInit = (promise: Promise<void>) => {
      promise
        .then(() => {
          console.log("Camera initialized successfully.");
        })
        .catch((error) => {
          console.error("Camera initialization failed: ", error);
        });
    };

    const onError = (error: any) => {
      console.error("QR code reader error: ", error);
    };

    return {
      onClose,
      onDecode,
      onInit,
      onError,
    };
  },
});
</script>
