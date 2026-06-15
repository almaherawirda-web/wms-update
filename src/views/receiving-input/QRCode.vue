<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
    <div class="col-12 col-md-8">
      <div>
        <qrcode-stream @decode="onDecode" @init="onInit" @error="onError" />
      </div>
      <div class="row mt-3">
        <div class="col-10">
          <input type="text" class="form-control" v-model="materialId" />
        </div>
        <div class="col-2">
          <button
            type="button"
            class="btn btn-primary"
            @click="onCheckMaterial"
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
  name: "receiving-qrcode",
  components: { QrcodeStream },
  setup() {
    const result = ref<string | null>(null);
    const router = useRouter();
    const materialId = ref("");

    const onDecode = (decodedString: string) => {
      result.value = decodedString;
      materialId.value = decodedString;
      onCheckMaterial();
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

    const onCheckMaterial = () => {
      if (materialId.value !== "") {
        router.push(`/receiving-input/${materialId.value}`);
      } else {
        Swal.fire({
          title: "Material ID is Empty",
          text: "Please scan the material ID QR Code or fill out the field to process the input.",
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
      onDecode,
      onInit,
      onError,
      materialId,
      onCheckMaterial,
    };
  },
});
</script>
