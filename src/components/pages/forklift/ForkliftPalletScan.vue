<template>
  <div>
    <qrcode-stream @decode="onDecode" @init="onInit" @error="onError" />
  </div>
  <div class="d-flex flex-column mt-3">
    <button class="btn btn-danger" @click="onCancelScan">Cancel</button>

    <span class="mt-5"
      >Please scan the <strong>Pallet Number (ID)</strong> to continue the
      process.</span
    >
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { QrcodeStream } from "vue3-qrcode-reader";

export default defineComponent({
  name: "forklift-pallet-scan",
  components: { QrcodeStream },
  emits: ["on-cancel-scan", "on-read-pallet"],
  setup(props, { emit }) {
    const onDecode = (decodedString: string) => {
      emit("on-read-pallet", decodedString);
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

    const onCancelScan = () => {
      emit("on-cancel-scan");
    };

    return {
      onDecode,
      onInit,
      onError,
      onCancelScan,
    };
  },
});
</script>
