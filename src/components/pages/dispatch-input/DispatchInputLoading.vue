<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <div class="d-flex justify-content-between mb-10 align-items-center">
        <h1>Loading Item</h1>

        <button
          v-if="payloads.utils?.loading_form_edit"
          type="button"
          class="btn btn-primary"
          @click="onScanQr"
        >
          <div class="d-flex gap-3 align-items-center">
            <KTIcon icon-name="scan-barcode" icon-class="fs-1" />
            Scan QR Code
          </div>
        </button>
      </div>

      <div v-if="payloads.request_type === 'pallet'" class="d-flex flex-column">
        <h3>Pallet List</h3>

        <table class="table table-bordered">
          <thead>
            <tr class="bg-light-primary">
              <th class="w-50px text-center">#</th>
              <th class="text-center">Pallet</th>
              <th class="text-center w-150px">Dispatch By</th>
              <th class="text-center w-150px">Dispatch At</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(item, index) in pallets" :key="index">
              <tr>
                <td class="text-center">{{ index + 1 }}</td>
                <td>
                  <div class="d-flex flex-column">
                    <span class="fw-bolder">{{ item.pallet_number }}</span>
                    <span>{{ item.location }}</span>
                    <span>{{ item.line }}</span>
                  </div>
                </td>
                <td class="text-center">
                  <span>{{ item.dispatched_by }}</span>
                </td>
                <td class="text-center">
                  <div class="d-flex flex-column justify-content-center">
                    <span>{{ $dateFormat(item.dispatched_at) }}</span>
                    <span>{{ $timeFormat(item.dispatched_at) }}</span>
                  </div>
                </td>
              </tr>
            </template>
            <tr v-if="pallets.length < 1">
              <td colspan="4">No Data.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="payloads.request_type === 'carton'" class="d-flex flex-column">
        <h3>Carton List</h3>

        <table class="table table-bordered">
          <thead>
            <tr class="bg-light-primary">
              <th class="w-50px text-center">#</th>
              <th class="text-center">Carton Number</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Expired Date</th>
              <th class="text-center w-150px">Dispatch By</th>
              <th class="text-center w-150px">Dispatch At</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(item, index) in pallets" :key="index">
              <tr>
                <td class="text-center">{{ index + 1 }}</td>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td class="text-center">
                  <span>{{ item.dispatched_by }}</span>
                </td>
                <td class="text-center">
                  <div class="d-flex flex-column justify-content-center">
                    <span>{{ $dateFormat(item.dispatched_at) }}</span>
                    <span>{{ $timeFormat(item.dispatched_at) }}</span>
                  </div>
                </td>
              </tr>
            </template>
            <tr v-if="pallets.length < 1">
              <td colspan="6">No Data.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <ScanQrCodeModal
    v-if="showScanQRModal"
    :show="showScanQRModal"
    title="Scan QR Code"
    information="Please scan the QR Code to start receiving process."
    emit-method="on-read-qrcode"
    @close-modal="onCloseModal"
    @on-read-qrcode="onReadQrcode"
  ></ScanQrCodeModal>

  <LoadingModal v-if="showLoadingModal" :show="showLoadingModal" />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type {
  DispatchOrder,
  DispatchOrderPalletProperties,
} from "@/services/dispatch-order/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ScanQrCodeModal from "@/components/modals/ScanQrCodeModal.vue";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import LoadingModal from "@/components/modals/LoadingModal.vue";

export default defineComponent({
  name: "dispatch-input-loading",
  components: { LoadingModal, ScanQrCodeModal, KTIcon },
  props: {
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
  setup(props) {
    const dispatchOrderStore = useDispatchOrderStore();
    const showScanQRModal = ref<boolean>(false);
    const showLoadingModal = ref<boolean>(false);
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });
    const pallets = ref<DispatchOrderPalletProperties[]>([]);

    const onScanQr = () => {
      showScanQRModal.value = true;
    };

    const onCloseModal = () => {
      showScanQRModal.value = false;
      showLoadingModal.value = false;
    };

    const onReadQrcode = (val: string) => {
      console.log(val);

      onCloseModal();
      showLoadingModal.value = true;

      dispatchOrderStore
        .loadingQrScan(String(props.payloads.uuid), val)
        .then((response) => {
          console.log("response: ", response);
          fetchPallet();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          onCloseModal();
        });
    };

    const fetchPallet = () => {
      if (props.payloads && props.payloads.uuid) {
        dispatchOrderStore
          .fetchOrderPallet(
            {
              q: "",
            },
            options.value,
            props.payloads && props.payloads.uuid ? props.payloads.uuid : ""
          )
          .then((response) => {
            pallets.value = response.data.data.records;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    onMounted(() => {
      fetchPallet();
    });

    return {
      showLoadingModal,
      showScanQRModal,
      pallets,
      onScanQr,
      onCloseModal,
      onReadQrcode,
    };
  },
});
</script>
