<template>
  <div class="row mb-5">
    <div class="col-6">
      <h1>Receiving</h1>
    </div>
    <div class="col-6 text-end">
      <button
        v-if="!receivingForm.start_receiving_date"
        class="btn btn-light-primary btn-active-color-white"
        @click="onStartReceiving()"
      >
        <KTIcon icon-name="delivery-3" icon-class="fs-3" /> Start Receiving
      </button>
    </div>
  </div>
  <template v-if="receivingForm.start_receiving_date">
    <template v-if="!approved">
      <!-- Date information -->
      <div class="row mb-5">
        <div class="col-12 col-md-6">
          <div class="card card-bordered">
            <div class="card-body py-3 px-5">
              <div class="d-flex flex-column flex-md-row px-1">
                <span class="pe-7 fs-4"
                  ><i class="fa-regular fa-calendar fs-4"></i> Start
                  Receiving</span
                >
                <span class="pe-3 fs-4 fw-bolder">{{
                  $dateFormat(receivingForm.start_receiving_date)
                }}</span>
                <span class="fs-4 fw-bolder">{{
                  $timeFormat(receivingForm.start_receiving_time)
                }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <div class="card card-bordered">
            <div class="card-body py-3 px-5">
              <div class="d-flex flex-column flex-md-row px-1">
                <span class="pe-7 fs-4"
                  ><i class="fa-regular fa-calendar fs-4"></i> End
                  Receiving</span
                >
                <span class="pe-3 fs-4 fw-bolder">{{
                  receivingForm.end_receiving_date
                    ? $dateFormat(receivingForm.end_receiving_date)
                    : "-"
                }}</span>
                <span class="fs-4 fw-bolder">{{
                  receivingForm.end_receiving_time
                    ? $timeFormat(receivingForm.end_receiving_time)
                    : "-"
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Form -->
      <template
        v-if="
          receivingForm.distributions && receivingForm.distributions.length > 0
        "
      >
        <div
          v-for="(item, index) in receivingForm.distributions"
          :key="index"
          class="card card-bordered mb-5"
        >
          <div class="card-body pb-0 px-5 pt-5">
            <div class="row mb-5">
              <div class="col-12 col-md-6">
                <!-- Location -->
                <div class="row mb-2">
                  <div class="col-12 mb-3">
                    <span>Location:</span>
                    <div class="d-flex gap-3">
                      <Multiselect
                        :modelValue="onGetWarehouseValue(item)"
                        @update:modelValue="
                          (value) => onSetWarehouseValue(item, value)
                        "
                        :options="warehouseList.options"
                        :searchable="true"
                        :canClear="false"
                        placeholder="Select Warehouse"
                        :disabled="loading"
                        @search-change="searchWarehouse"
                      ></Multiselect>
                    </div>
                  </div>
                </div>

                <div class="row mb-2">
                  <!-- Qty -->
                  <div class="col-12 mb-3">
                    <span class="text-capitalize">Qty:</span>
                    <div class="d-flex flex-column">
                      <input
                        type="number"
                        class="form-control"
                        v-model="item.unit_quantity"
                        :disabled="loading"
                        @change="onWatchReceptionStation"
                      />
                    </div>
                  </div>
                </div>

                <div class="row mb-2">
                  <span class="text-capitalize">Expired date:</span>
                  <div class="col-12">
                    <el-date-picker
                      type="datetime"
                      v-model="item.expired_date"
                      :disabled="loading"
                      placeholder="Expired date"
                    >
                    </el-date-picker>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6">
                <h3 class="mb-3 pt-5">Warehouse Information</h3>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Warehouse</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.name }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Factory</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.factory }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Capacity</span>
                  </div>
                  <div class="col-8">
                    {{ $numberFormat(warehouseInfo.capacity) }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Type</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.type }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>
    <template v-else>
      <template
        v-if="
          receivingForm.distributions && receivingForm.distributions.length > 0
        "
      >
        <div
          v-for="(item, index) in receivingForm.distributions"
          :key="index"
          class="card card-bordered mb-5"
        >
          <div class="card-body pb-0 px-5 pt-5">
            <div class="row mb-5">
              <div class="col-12 col-md-6">
                <h3 class="mb-3">Reception</h3>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Quantity</span>
                  </div>
                  <div class="col-8">
                    {{ $numberFormat(item.unit_quantity ?? 0) }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Expired Date</span>
                  </div>
                  <div class="col-8">
                    {{ $dateFormat(item.expired_date) }}
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6">
                <h3 class="mb-3">Warehouse Information</h3>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Warehouse</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.name }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Factory</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.factory }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Capacity</span>
                  </div>
                  <div class="col-8">
                    {{ $numberFormat(warehouseInfo.capacity ?? 0) }}
                  </div>
                </div>

                <div class="row pt-2">
                  <div class="col-4">
                    <span>Type</span>
                  </div>
                  <div class="col-8">
                    {{ warehouseInfo.type }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </template>

    <!-- Total Data -->
    <ReceivingDistributionTotalData
      v-if="receivingForm.start_receiving_date"
      :payloads="receivingTransaction"
      :total-reception-station="totalReceptionStation"
      :receiving-lot-summary="receivingLotSummary"
    ></ReceivingDistributionTotalData>

    <!-- Utility Buttons -->
    <div
      v-if="
        !receivingTransactionReceiving.approved_at &&
        receivingForm.start_receiving_date
      "
      class="row"
    >
      <div class="col-12 text-end">
        <!-- Finish Receiving -->
        <button
          v-if="!receivingForm.end_receiving_time"
          :disabled="loading"
          class="btn btn-light-primary btn-active-color-white me-3"
          @click="onEndReceiving()"
        >
          <KTIcon icon-name="check" icon-class="fs-3" /> Finish Receiving
        </button>

        <!-- Save/Update Receiving Data -->
        <button
          v-if="!approved"
          :disabled="loading"
          type="button"
          ref="submitBtn"
          class="btn btn-primary"
          @click="onSubmit"
        >
          {{ loading ? "Please wait..." : "Save" }}
          <div v-if="loading" class="spinner-border spinner-border-sm" />
        </button>
      </div>
    </div>
  </template>
  <template v-else>
    <div class="alert alert-primary d-flex align-items-center mt-10">
      <div class="d-flex flex-column">
        <span
          >Please scan the <strong>Raw Material QR Code</strong> to start the
          receiving.</span
        >
      </div>
    </div>
  </template>

  <!-- Start receiving -->
  <ScanQrCodeModal
    v-if="showStartReceivingModal"
    :show="showStartReceivingModal"
    title="Scan QR Code"
    information="Please scan the QR Code to start receiving process."
    emit-method="on-read-qrcode"
    @close-modal="onCloseModal"
    @on-read-qrcode="onReadQrcode"
  ></ScanQrCodeModal>

  <!-- End receiving -->
  <ScanQrCodeModal
    v-if="showEndReceivingModal"
    :show="showEndReceivingModal"
    title="Scan QR Code"
    information="Please scan the QR Code to finish receiving process."
    emit-method="on-read-qrcode"
    @close-modal="onCloseModal"
    @on-read-qrcode="onReadQrcode"
  ></ScanQrCodeModal>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { Options } from "@/core/types";
import { useReceivingTransactionReceivingStore } from "@/services/receiving-transaction-receiving/ReceivingTransactionReceivingService";
import type {
  ReceivingLotSummary,
  ReceivingTransactionForm,
  ReceivingTransactionReceiving,
} from "@/services/receiving-transaction-receiving/type";
import type { Warehouse } from "@/services/warehouse/type";
import errorHandler from "@/services/ErrorService";
import type { Material } from "@/services/material/type";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { DropdownListType } from "@/services/TypeService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import { push } from "notivue";
import DropdownList from "@/utils/DropdownList";
import Multiselect from "@vueform/multiselect";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import ScanQrCodeModal from "@/components/modals/ScanQrCodeModal.vue";
import ReceivingDistributionTotalData from "@/components/pages/receiving-distribution/ReceivingDistributionTotalData.vue";
import moment from "moment/moment";
import Swal from "sweetalert2/dist/sweetalert2.js";
import palletForm from "@/components/pages/pallet/PalletForm.vue";

export default defineComponent({
  name: "reception-non-pallet-type",
  computed: {
    palletForm() {
      return palletForm;
    },
  },
  components: {
    ReceivingDistributionTotalData,
    ScanQrCodeModal,
    Multiselect,
  },
  props: {
    receivingTransaction: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    receivingTransactionReceiving: {
      type: Object as () => ReceivingTransactionReceiving,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const warehouseQuery = ref<string>("");
    const totalReceptionStation = ref<number>(0);
    const selectedLocation = ref<string>("");
    const showRackModal = ref<boolean>(false);
    const showScanModal = ref<boolean>(false);
    const showStartReceivingModal = ref<boolean>(false);
    const showEndReceivingModal = ref<boolean>(false);
    const approved = ref<boolean>(false);

    const materialStore = useMaterialStore();
    const warehouseStore = useWarehouseStore();
    const receivingTransactionReceivingStore =
      useReceivingTransactionReceivingStore();

    const receivingForm = ref<ReceivingTransactionForm>({});
    const receivingLotSummary = ref<ReceivingLotSummary[]>([]);
    const material = ref<Material>({});
    const warehouseData = ref<Warehouse>({});
    const warehouseList = ref<DropdownListType>({
      options: [],
    });
    const warehouseOptions = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    const warehouseInfo = ref({
      name: "-",
      factory: "-",
      capacity: 0,
      type: "-",
    });

    const getMaterial = () => {
      if (
        typeof props.receivingTransaction.material === "object" &&
        props.receivingTransaction.material.uuid
      ) {
        materialStore
          .detailMaterial(props.receivingTransaction.material.uuid)
          .then((response) => {
            material.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const fetchWarehouse = () => {
      warehouseList.value.options = [];
      warehouseStore
        .fetchWarehouseTank(
          {
            q: warehouseQuery.value,
          },
          warehouseOptions.value
        )
        .then((response) => {
          warehouseList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const searchWarehouse = (query) => {
      warehouseQuery.value = query;
    };

    const fetchWarehouseDetail = (uuid) => {
      warehouseStore
        .detailWarehouse(uuid)
        .then((response) => {
          warehouseData.value = response.data.data;

          warehouseInfo.value.name = warehouseData.value.name ?? "-";
          warehouseInfo.value.factory =
            typeof warehouseData.value.factory === "object" &&
            warehouseData.value.factory &&
            warehouseData.value.factory.name
              ? warehouseData.value.factory.name
              : "-";
          warehouseInfo.value.capacity = Number(warehouseData.value.capacity);
          warehouseInfo.value.type =
            typeof warehouseData.value.type === "object" &&
            warehouseData.value.type &&
            warehouseData.value.type.name
              ? warehouseData.value.type?.name
              : "-";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onStartReceiving = () => {
      // receivingForm.value.start_receiving_date = moment(new Date()).format(
      //   "YYYY-MM-DD"
      // );
      // receivingForm.value.start_receiving_time = moment(new Date()).format(
      //   "YYYY-MM-DD hh:mm:ss"
      // );
      // onAddLocation();

      showStartReceivingModal.value = true;
    };

    const onEndReceiving = () => {
      Swal.fire({
        title: "Finish Receiving",
        text: "Are you sure want to finish the receiving process? After this, you can not add more pallet for receive the material.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Finish!",
      }).then((result) => {
        if (result.isConfirmed) {
          // receivingForm.value.end_receiving_date = moment(new Date()).format(
          //   "YYYY-MM-DD"
          // );
          // receivingForm.value.end_receiving_time = moment(new Date()).format(
          //   "YYYY-MM-DD hh:mm:ss"
          // );

          showEndReceivingModal.value = true;
        }
      });
    };

    const onReadQrcode = (value) => {
      const isMatch = value === props.receivingTransaction.material_number;

      if (isMatch) {
        const now = moment();
        const date = now.format("YYYY-MM-DD");
        const time = now.format();

        if (showEndReceivingModal.value) {
          receivingForm.value.end_receiving_date = date;
          receivingForm.value.end_receiving_time = time;
        } else {
          receivingForm.value.start_receiving_date = date;
          receivingForm.value.start_receiving_time = time;
          onAddLocation();
        }
      } else {
        push.warning("The Material ID is not match!");
      }

      onCloseModal();
    };

    const onAddLocation = () => {
      if (receivingForm.value.distributions) {
        receivingForm.value.distributions.push({
          quantity: 0,
          bag: 0,
          use_pallet: false,
          is_half_pallet: false,
          location: "",
          warehouse: "",
          lot: "0",
          expired_date: "",
          unit_quantity: 0,
        });
      }
    };

    const onWatchReceptionStation = () => {
      totalReceptionStation.value = 0;
      if (
        receivingForm.value.distributions &&
        receivingForm.value.distributions.length > 0
      ) {
        for (const distribution of receivingForm.value.distributions) {
          totalReceptionStation.value =
            totalReceptionStation.value +
            Number(distribution.unit_quantity ?? 0);
        }

        receivingLotSummary.value = [];
        const distributions = receivingForm.value.distributions;
        const incomingLots =
          props.receivingTransaction.incoming_transaction_material_lot;

        if (incomingLots) {
          for (const lot of incomingLots) {
            let item = 0;

            for (const distribution of distributions) {
              if (distribution.lot === lot.lot) {
                item = Number(item) + Number(distribution.unit_quantity);
              }
            }

            receivingLotSummary.value.push({
              total: item,
              lot: lot.lot,
            });
          }
        }
      }
    };

    const onGetWarehouseValue = (item) => {
      return typeof item.warehouse === "object"
        ? item.warehouse.uuid
        : item.warehouse;
    };

    const onSetWarehouseValue = (item, value) => {
      item.warehouse = value ?? "";
      fetchWarehouseDetail(value);
    };

    const onCloseModal = () => {
      showRackModal.value = false;
      showScanModal.value = false;
      showStartReceivingModal.value = false;
      showEndReceivingModal.value = false;
    };

    const onSubmit = () => {
      loading.value = true;

      receivingTransactionReceivingStore
        .storeReceivingTank(
          props.receivingTransactionReceiving.uuid,
          receivingForm.value
        )
        .then(() => {
          push.success("Data has been saved");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const updatePayloads = () => {
      emit("update:payloads");
    };

    const onOpenScanModal = () => {
      showScanModal.value = true;
    };

    watch(
      () => props.receivingTransactionReceiving,
      () => {
        if (props.receivingTransaction && props.receivingTransaction.uuid) {
          getMaterial();
          fetchWarehouse();

          const data = props.receivingTransactionReceiving;

          if (data.approved_at) {
            approved.value = true;
          }

          // delete unnecessary prop
          delete data.created_at;
          delete data.approved_at;
          delete data.approved_by;
          delete data.utils;
          delete data.receiving_attachment;
          delete data.receiving_signature;

          receivingForm.value = data;
          receivingForm.value.start_receiving_time = data.start_receiving_date;
          receivingForm.value.end_receiving_time = data.end_receiving_date;

          totalReceptionStation.value = Number(
            props.receivingTransactionReceiving.reception_station ?? 0
          );

          if (
            props.receivingTransaction.warehouse &&
            typeof props.receivingTransaction.warehouse === "object" &&
            props.receivingTransaction.warehouse.uuid
          ) {
            fetchWarehouseDetail(props.receivingTransaction.warehouse.uuid);
          }

          onWatchReceptionStation();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      receivingForm,
      material,
      warehouseInfo,
      warehouseList,
      totalReceptionStation,
      showRackModal,
      selectedLocation,
      warehouseData,
      showScanModal,
      updatePayloads,
      searchWarehouse,
      showStartReceivingModal,
      showEndReceivingModal,
      receivingLotSummary,
      approved,
      onStartReceiving,
      onEndReceiving,
      onReadQrcode,
      onCloseModal,
      onGetWarehouseValue,
      onSetWarehouseValue,
      onSubmit,
      onOpenScanModal,
      onWatchReceptionStation,
    };
  },
});
</script>
