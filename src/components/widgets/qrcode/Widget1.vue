<template>
  <img :src="qrcode" :alt="qrcodeAlt" :class="imgWidth" />
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "qrcode-widget-1",
  props: {
    imgWidth: {
      type: String,
      required: false,
      default: "w-100px",
    },
    text: {
      type: String,
      required: true,
    },
    altText: {
      type: String,
      required: false,
      default: "QR Code Image",
    },
  },
  setup(props) {
    const qrcodeStore = useQrcodeStore();
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("");

    const generate = () => {
      qrcodeStore
        .generateQrcode(props.text)
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = props.altText;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.text,
      () => {
        if (props.text) {
          generate();
        }
      },
      { immediate: true }
    );

    return {
      qrcode,
      qrcodeAlt,
    };
  },
});
</script>
