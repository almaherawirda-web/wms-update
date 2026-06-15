<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
    <div class="col-12 col-md-8">
      <div>
        <qrcode-stream @decode="onDecode" @init="onInit" @error="onError" />
      </div>
      <div class="row mt-3">
        <div class="col-10">
          <input type="text" class="form-control" v-model="dispatchNumber" />
        </div>
        <div class="col-2">
          <button
            type="button"
            class="btn btn-primary"
            @click="onCheckDispatch"
          >
            Check
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import { QrcodeStream } from "vue3-qrcode-reader";
import { useRouter } from "vue-router";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "dispatch-input-qrcode",
  components: { QrcodeStream },
  setup() {
    const result = ref<string | null>(null);
    const router = useRouter();
    const dispatchNumber = ref<string>("");

    const onDecode = (decodedString: string) => {
      result.value = decodedString;
      dispatchNumber.value = decodedString;
      onCheckDispatch();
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

    const onCheckDispatch = () => {
      if (dispatchNumber.value !== "") {
        router.push(`/dispatch-input/${dispatchNumber.value}`);
      } else {
        Swal.fire({
          title: "Dispatch Number is Empty",
          text: "Please scan the DDispatch Number QR Code or fill out the field to process the input.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      }
    };

    return {
      getAssetPath,
      result,
      dispatchNumber,
      onDecode,
      onInit,
      onError,
      onCheckDispatch,
    };
  },
});
</script>
