<template>
  <div class="mb-7">
    <h3 class="mb-7">
      <KTIcon icon-name="delivery-2" icon-class="fs-3 me-1" /> Pallet List
    </h3>

    <template v-if="receiving">
      <!-- Pallet Material -->
      <table v-if="!receiving.tank_warehouse" class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-30px">#</th>
            <th class="text-center w-400px">Pallet</th>
            <th class="text-center w-100px">Rack Status</th>
            <th class="text-center w-80px">Lot</th>
            <th class="text-center w-80px">Qty</th>
            <th class="text-center"></th>
          </tr>
        </thead>
        <tbody>
          <template
            v-if="receiving.distributions && receiving.distributions.length > 0"
          >
            <tr v-for="(item, index) in receiving.distributions" :key="index">
              <td class="text-center">{{ index + 1 }}</td>
              <td>
                <div class="row">
                  <div class="col-3 text-muted">Pallet Number</div>
                  <div class="col-9">
                    :
                    <span class="fw-bolder">{{
                      item.pallet_number ?? ""
                    }}</span>
                  </div>
                </div>

                <div class="row">
                  <div class="col-3 text-muted">Pallet ID</div>
                  <div class="col-9">
                    <div class="d-flex">
                      :
                      <span class="ms-1">{{
                        item.use_pallet ? "Use Pallet" : "Not Use Pallet"
                      }}</span>
                      <span v-if="item.use_pallet" class="ms-1">
                        <router-link
                          :to="`/pallets/${item.pallet?.uuid ?? '-'}`"
                          class="link-primary fw-bold"
                        >
                          ({{
                            typeof item.pallet === "object" && item.pallet?.name
                              ? item.pallet.name
                              : "-"
                          }})
                        </router-link></span
                      >
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-3 text-muted">Expired Date</div>
                  <div class="col-9">
                    : <span>{{ item.expired_date ?? "" }}</span>
                  </div>
                </div>

                <div class="row">
                  <div class="col-3 text-muted">Type</div>
                  <div class="col-9">
                    :
                    <span
                      :class="[
                        item.is_half_pallet ? 'text-warning' : 'text-success',
                      ]"
                      >{{
                        item.is_half_pallet ? "Half Pallet" : "Full Pallet"
                      }}</span
                    >
                  </div>
                </div>

                <div class="row">
                  <div class="col-3 text-muted">Location</div>
                  <div class="col-9">
                    <div class="d-flex">
                      :&nbsp;
                      <span>
                        {{
                          typeof item.warehouse === "object" && item.warehouse
                            ? item.warehouse.name
                            : ""
                        }}</span
                      >&nbsp;-&nbsp;
                      <span
                        class="text-muted"
                        role="button"
                        @click="onShowPalletLocation(item.location ?? '')"
                        >{{ $locationFormat(item.location ?? "") }}</span
                      >
                    </div>
                  </div>
                </div>
              </td>
              <td class="text-center align-middle">
                <small
                  class="badge"
                  :class="[
                    item.is_on_stock ? 'badge-success' : 'badge-secondary',
                  ]"
                  >{{ item.is_on_stock ? "On Rack" : "Not Yet" }}</small
                >
              </td>
              <td class="text-center align-middle">{{ item.lot }}</td>
              <td class="align-middle">
                <div class="d-flex flex-column text-end">
                  <span class="fw-bolder"
                    >{{ $numberFormat(item.unit_quantity ?? 0) }} bag</span
                  >
                  <small class="text-muted"
                    >{{ $numberFormat(item.quantity ?? 0) }}
                    {{
                      typeof payloads.material === "object" &&
                      payloads.material.one_item_type
                        ? payloads.material.one_item_type
                        : "(Null)"
                    }}</small
                  >
                </div>
              </td>
              <td class="text-center w-100px align-middle">
                <button class="btn btn-icon" @click="onOpenModal(item)">
                  <KTIcon icon-name="scan-barcode" icon-class="fs-1" />
                </button>
              </td>
            </tr>
          </template>
          <template v-else>
            <tr>
              <td colspan="6">
                Please add a new location of the distribution.
              </td>
            </tr>
          </template>
        </tbody>
      </table>

      <!-- Non Pallet Material -->
      <table v-if="receiving.tank_warehouse" class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-30px">#</th>
            <th class="text-center w-400px">Material</th>
            <th class="text-center w-100px">Transfer Status</th>
            <th class="text-center w-100px">Lot</th>
            <th class="text-center w-100px">Qty</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="text-center">1</td>
            <td>
              <div class="row">
                <div class="col-3 text-muted">Warehouse Number</div>
                <div class="col-9">: -</div>
              </div>

              <div class="row">
                <div class="col-3 text-muted">Expired Date</div>
                <div class="col-9">: -</div>
              </div>

              <div class="row">
                <div class="col-3 text-muted">Location</div>
                <div class="col-9">: -</div>
              </div>
            </td>
            <td class="text-center align-middle">-</td>
            <td class="text-center align-middle">-</td>
            <td class="text-center align-middle">0</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template v-else>
      <table class="table table-bordered">
        <tbody>
          <tr>
            <td>No data received.</td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>

  <QrCodeModal
    :show="showQrModal"
    :qr-code="qrcode"
    :qr-code-alt="qrcodeAlt"
    :qr-code-text="qrcodeText"
    @close-modal="onCloseModal"
  ></QrCodeModal>

  <RackPalletLocationModal
    :show="showPalletLocationModal"
    :selected-location="selectedLocation"
    :blink="false"
    @close-modal="onCloseModal"
  ></RackPalletLocationModal>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import type { ReceivingTransactionForm } from "@/services/receiving-transaction-receiving/type";
import errorHandler from "@/services/ErrorService";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import RackPalletLocationModal from "@/components/pages/rack/RackPalletLocationModal.vue";

export default defineComponent({
  name: "receiving-transaction-pallet-list",
  components: { RackPalletLocationModal, QrCodeModal },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    receiving: {
      type: Object as () => ReceivingTransactionForm,
      required: true,
    },
  },
  setup() {
    const receivingTransactionStore = useReceivingTransactionStore();
    const showQrModal = ref<boolean>(false);
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("QR Code Image");
    const qrcodeText = ref<string>("QR Code Text");
    const showPalletLocationModal = ref<boolean>(false);
    const selectedLocation = ref<string>("");

    const onOpenModal = (item) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      receivingTransactionStore
        .generateQrcode(item.pallet_number ?? "")
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = item.pallet_number ?? "";
          qrcodeText.value = item.pallet_number ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onShowPalletLocation = (location: string) => {
      if (location && location !== "floor") {
        selectedLocation.value = location;
        showPalletLocationModal.value = true;
      }
    };

    const onCloseModal = () => {
      showQrModal.value = false;
      showPalletLocationModal.value = false;
    };

    return {
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      showPalletLocationModal,
      selectedLocation,
      onOpenModal,
      onCloseModal,
      onShowPalletLocation,
    };
  },
});
</script>
