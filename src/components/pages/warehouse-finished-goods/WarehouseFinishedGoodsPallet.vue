<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-50px">No.</th>
            <th class="text-center">Pallet ID</th>
            <th class="text-center">Carton</th>
            <th class="text-center">Time In</th>
            <th class="text-center">Time Out</th>
            <th class="text-center w-200px">Location</th>
            <th class="w-150px"></th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(pallet, index) in pallets" :key="index">
            <tr>
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ pallet.palletId }}</td>
              <td class="text-center">
                <span class="d-block">{{ pallet.carton }} Ctn</span>
                <small class="text-muted">Full Pallet</small>
              </td>
              <td class="text-center">
                <span v-if="$dateFormat(pallet.dateIn) === '01-01-1997'">
                  -
                </span>
                <span v-else>
                  {{ $dateFormat(pallet.dateIn) }}
                  {{ $timeFormat(`${pallet.dateIn}`) }}
                </span>
              </td>
              <td class="text-center">-</td>
              <td>
                <span class="d-block">{{ pallet.location }}</span>
                <small class="text-muted">{{ pallet.coordinate }}</small>
              </td>
              <td class="text-center">
                <button
                  class="btn btn-icon"
                  @click="onOpenModal(`${pallet.palletId}`)"
                >
                  <KTIcon icon-name="scan-barcode" icon-class="fs-1" />
                </button>
                <button class="btn btn-icon">
                  <KTIcon icon-name="folder" icon-class="fs-1" />
                </button>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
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
import errorHandler from "@/services/ErrorService";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import type { WarehouseFinishedGoodsPallet } from "@/services/warehouse-finished-goods/type";

export default defineComponent({
  name: "warehouse-finished-goods-pallet",
  components: { QrCodeModal },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const showQrModal = ref<boolean>(false);
    const qrcodeStore = useQrcodeStore();
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("");
    const qrcodeText = ref<string>("");

    const onOpenModal = (item) => {
      showQrModal.value = true;

      qrcodeStore
        .generateQrcode(item)
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = item;
          qrcodeText.value = item;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
    };

    const pallets = ref<WarehouseFinishedGoodsPallet[]>([
      {
        palletId: "FG-P0001",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0002",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0003",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0004",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0005",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0006",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0007",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0008",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0009",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
      {
        palletId: "FG-P0010",
        location: "FGWH-01",
        coordinate: "loc:E;row:1;col:1;stack:1;deep:1;",
        dateIn: "2025-06-10 10:00:00",
        dateOut: "",
        carton: 168,
      },
    ]);

    return {
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      pallets,
      onOpenModal,
      onCloseModal,
    };
  },
});
</script>
