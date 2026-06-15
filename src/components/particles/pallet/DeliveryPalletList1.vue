<template>
  <div
    v-for="(item, index) in payloads"
    :key="index"
    class="row py-3 bg-white rounded"
  >
    <div class="col-6" @click="onOpenModal(item)" role="button">
      <div class="d-flex gap-2 align-items-center">
        <KTIcon icon-name="scan-barcode" icon-class="fs-3" />
        <span>{{ item.pallet_number }}</span>
      </div>
    </div>
    <div class="col-6">
      <div class="d-flex gap-1">
        <span>{{ item.material }}</span>
        <span class="text-muted"> ({{ item.raw_material_number }}) </span>
      </div>
    </div>
  </div>

  <QrCodeModal
    :show="showQrModal"
    :qr-code="qrcode"
    :qr-code-alt="qrcodeAlt"
    :qr-code-text="qrcodeText"
    @close-modal="onCloseModal"
  ></QrCodeModal>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { DeliveryOrderListItem } from "@/services/delivery-order/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "delivery-pallet-list-1",
  components: { QrCodeModal, KTIcon },
  props: {
    payloads: {
      type: Object as () => DeliveryOrderListItem[],
      required: true,
    },
  },
  setup() {
    const qrCodeStore = useQrcodeStore();
    const showQrModal = ref<boolean>(false);
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("QR Code Image");
    const qrcodeText = ref<string>("QR Code Text");

    const onOpenModal = (item) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      qrCodeStore
        .generateQrcode(item.pallet_number ?? "")
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = `${item.pallet_number}` ?? "";
          qrcodeText.value = `${item.pallet_number}` ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
    };

    return {
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      onOpenModal,
      onCloseModal,
    };
  },
});
</script>
