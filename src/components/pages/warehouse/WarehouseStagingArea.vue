<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <template v-if="!onlyComponent">
        <div
          v-if="!showForm"
          class="d-flex justify-content-between align-items-center mb-5"
        >
          <h1>Staging Area List</h1>
          <button
            type="button"
            class="btn btn-primary"
            @click="showForm = !showForm"
          >
            <KTIcon icon-name="plus" icon-class="fs-3" />
            <span>Add New</span>
          </button>
        </div>
        <div v-else class="row border border-dashed border-3 rounded p-5 mb-5">
          <div class="col-12 mb-5">
            <div class="row mb-5">
              <label
                class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
              >
                Name
              </label>
              <div class="col-12 col-md-9 fv-row">
                <input
                  :disabled="loading"
                  class="form-control"
                  type="text"
                  placeholder="Name"
                  v-model="form.name"
                />
              </div>
            </div>
          </div>

          <div class="col-12 text-end">
            <button
              type="button"
              class="btn btn-secondary me-2"
              @click="onCancel"
            >
              Cancel
            </button>
            <button type="button" class="btn btn-primary" @click="onSave">
              Save
            </button>
          </div>
        </div>
      </template>

      <template v-for="(sa, index) in stagingAreas" :key="index">
        <div class="mb-7">
          <WarehouseStagingAreaList
            :warehouse-staging-area="sa"
            :warehouse="payloads"
          />
        </div>
      </template>

      <div v-if="stagingAreas.length < 1">
        <span>No staging area data found.</span>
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
import { defineComponent, ref, watch } from "vue";
import type {
  Warehouse,
  WarehouseStagingArea,
  WarehouseStagingAreaForm,
} from "@/services/warehouse/type";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";
import WarehouseStagingAreaList from "@/components/pages/warehouse/WarehouseStagingAreaList.vue";

export default defineComponent({
  name: "warehouse-staging-area",
  components: { WarehouseStagingAreaList, QrCodeModal, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
    onlyComponent: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();
    const loading = ref<boolean>(false);
    const stagingAreas = ref<WarehouseStagingArea[]>([]);
    const showForm = ref<boolean>(false);
    const form = ref<WarehouseStagingAreaForm>({
      name: "",
    });
    const qrCodeStore = useQrcodeStore();
    const showQrModal = ref<boolean>(false);
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("QR Code Image");
    const qrcodeText = ref<string>("QR Code Text");

    const fetchStagingArea = () => {
      warehouseStore
        .fetchStagingArea(String(props.payloads.uuid ?? ""))
        .then((response) => {
          stagingAreas.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSave = () => {
      loading.value = true;

      warehouseStore
        .addStagingArea(String(props.payloads.uuid ?? ""), form.value)
        .then(() => {
          fetchStagingArea();
          onCancel();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onCancel = () => {
      showForm.value = false;
      form.value = {
        name: "",
      };
    };

    const onOpenQRModal = (item, type: string) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      const qrValue =
        type === "id" ? item.pallet.pallet?.name : item.pallet.pallet_number;
      const qrLabel = type === "id" ? "Pallet ID" : "Pallet Number";

      qrCodeStore
        .generateQrcode(String(qrValue))
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = `${qrLabel}: ${qrValue}` ?? "";
          qrcodeText.value = `${qrLabel}: ${qrValue}` ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
    };

    watch(
      () => props.payloads.uuid,
      () => {
        if (props.payloads.uuid) {
          fetchStagingArea();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      stagingAreas,
      showForm,
      form,
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      onSave,
      onCancel,
      onOpenQRModal,
      onCloseModal,
    };
  },
});
</script>
