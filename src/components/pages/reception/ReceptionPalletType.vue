<template>
  <div
    class="d-flex justify-content-md-between align-items-center mb-5 flex-column flex-md-row"
  >
    <h1 class="mb-5 mb-md-0">Receiving</h1>

    <button
      v-if="!form.start_receiving_date"
      class="btn btn-light-primary btn-active-color-white"
      @click="onStartReceiving()"
    >
      <KTIcon icon-name="delivery-3" icon-class="fs-3" /> Start Receiving
    </button>
  </div>

  <template v-if="form.start_receiving_date">
    <template v-if="!isApproved">
      <!-- Material Info -->
      <div
        v-if="typeof receivingTransaction.material === 'object'"
        class="mb-5"
      >
        <MaterialInformationAdvanced
          :material="receivingTransaction.material"
        />
      </div>

      <div class="mb-10 mt-10">
        <div class="card card-bordered">
          <div class="card-body py-3 px-5">
            <table class="table table-row-dashed">
              <tbody>
                <tr>
                  <td class="w-250px pt-5">
                    <span class="fs-4 fw-bold">Order Conformity</span>
                  </td>
                  <td>
                    <Field name="value_min" tabindex="5">
                      <div
                        class="form-check form-check-custom form-check-solid pt-3"
                      >
                        <input class="form-check-input" type="checkbox" />
                      </div>
                    </Field>
                  </td>
                </tr>
                <tr>
                  <td class="w-250px pt-5">
                    <span class="fs-4 fw-bold">Material Condition</span>
                  </td>
                  <td>
                    <Field name="value_min" tabindex="5">
                      <div
                        class="form-check form-check-custom form-check-solid pt-3"
                      >
                        <input class="form-check-input" type="checkbox" />
                      </div>
                    </Field>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Date information -->
      <div class="row mb-5">
        <div class="col-12 col-md-6">
          <div class="card card-bordered">
            <div class="card-body py-3 px-5">
              <div class="d-flex flex-column flex-md-row px-1">
                <span class="pe-7 fs-4">
                  <i class="fa-regular fa-calendar fs-4"></i>
                  Start Receiving
                </span>
                <span class="pe-3 fs-4 fw-bolder">
                  {{ $dateFormat(form.start_receiving_date) }}
                  {{ $timeFormat(form.start_receiving_time) }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 mt-5 mt-md-0">
          <div class="card card-bordered">
            <div class="card-body py-3 px-5">
              <div class="d-flex flex-column flex-md-row px-1">
                <span class="pe-7 fs-4">
                  <i class="fa-regular fa-calendar fs-4"></i>
                  End Receiving
                </span>
                <span class="pe-3 fs-4 fw-bolder">
                  {{
                    form.end_receiving_date
                      ? $dateFormat(form.end_receiving_date)
                      : "-"
                  }}
                  {{
                    form.end_receiving_time
                      ? $timeFormat(form.end_receiving_time)
                      : "-"
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Form -->
      <template v-if="form.distributions && form.distributions.length > 0">
        <div
          v-for="(item, index) in form.distributions"
          :key="index"
          class="card card-bordered mb-5"
        >
          <div class="card-body pb-0 px-5 pt-5">
            <div class="row mb-5">
              <div class="col-12 col-md-6">
                <span class="fs-4 badge badge-primary px-3 me-2">
                  #{{ index + 1 }}
                </span>
                <span class="fs-4">Pallet</span>
              </div>
              <div class="col-12 col-md-6 text-md-end">
                <span class="fs-4 fw-bolder">
                  {{ item.pallet_number ?? "-" }}
                </span>
              </div>
            </div>

            <div class="row">
              <div class="col-12 col-md-5">
                <!-- Location -->
                <div class="row mb-2">
                  <div class="col-12 mb-3">
                    <span>Location:</span>
                    <div class="d-flex gap-3">
                      <WarehouseDropdown
                        :default-value="item.warehouse_uuid"
                        :is-location-mode="true"
                        :warehouse-type="'general'"
                        @set-warehouse-value="
                          (value) => onSetWarehouseValue(value, item)
                        "
                      />

                      <button
                        v-if="item.location === '' && item.warehouse_uuid"
                        type="button"
                        class="btn btn-secondary btn-lg"
                        @click="onOpenModal(item)"
                      >
                        Browse
                      </button>

                      <button
                        v-if="item.location === '' && item.warehouse_uuid"
                        type="button"
                        class="btn btn-primary btn-lg"
                        @click="onOpenModal2(item)"
                      >
                        <span class="required">Browse</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div class="row mb-2">
                  <!-- Lot -->
                  <div class="col-12 col-md-6 mb-3">
                    <span>Lot Number:</span>
                    <template
                      v-if="
                        typeof receivingTransaction.incoming_transaction_material_lot ===
                          'object' &&
                        receivingTransaction.incoming_transaction_material_lot
                          .length > 0
                      "
                    >
                      <select
                        v-model="item.lot"
                        class="form-select"
                        @change="onSelectLot(item)"
                        :disabled="isHideFooter"
                      >
                        <option
                          v-for="(
                            option, index
                          ) in receivingTransaction.incoming_transaction_material_lot"
                          :key="index"
                          :value="option.lot"
                        >
                          {{ option.lot }}
                        </option>
                      </select>
                    </template>
                  </div>

                  <!-- Qty -->
                  <div class="col-12 col-md-6 mb-3">
                    <span class="text-capitalize"
                      >{{
                        typeof receivingTransaction.material === "object" &&
                        receivingTransaction.material.on_pallet_type
                          ? receivingTransaction.material.on_pallet_type
                          : "(null)"
                      }}
                      Qty:</span
                    >
                    <div class="d-flex flex-column">
                      <input
                        type="number"
                        class="form-control"
                        v-model="item.unit_quantity"
                        @change="onUpdateUnitQty(item)"
                        :disabled="isHideFooter"
                      />
                      <small class="text-muted mt-2">
                        {{ $numberFormat(Number(item.quantity ?? 0)) }} kg
                      </small>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-12 col-md-7">
                <div class="row mb-2">
                  <!-- Pallet ID -->
                  <div class="row mb-3 pt-2">
                    <div class="col-4">
                      <span>Pallet ID</span>
                    </div>
                    <div class="col-8">
                      <template v-if="item.use_pallet">
                        <span v-if="item.pallet" class="fw-bolder">
                          {{ item.pallet.name ?? "-" }}
                        </span>
                        <span v-else class="fw-bolder">
                          {{ item.pallet_id ?? "-" }}
                        </span>
                      </template>
                      <template v-else>
                        <span class="fw-bolder">-</span>
                      </template>
                    </div>
                  </div>

                  <!-- Pallet Location -->
                  <div class="row mb-3">
                    <div class="col-4">
                      <span>Pallet Location</span>
                    </div>
                    <div class="col-8">
                      <span class="fs-6 fw-bolder">
                        <span
                          v-if="item.warehouse_uuid && item.location"
                          class="d-flex gap-1 pt-1"
                        >
                          <span class="fw-bolder">
                            {{ $locationFormat(item.location ?? "") }}
                          </span>
                          <span
                            v-if="!isHideFooter"
                            class="text-danger cursor-pointer"
                            @click="onClearLocation(item)"
                            >[remove]</span
                          >
                        </span>
                        <span v-else class="fw-bolder"> - </span>
                      </span>
                    </div>
                  </div>

                  <!-- Pallet Type -->
                  <div class="row mb-3">
                    <div class="col-4">
                      <span>Pallet Type</span>
                    </div>
                    <div class="col-8">
                      <template v-if="item.unit_quantity">
                        <span
                          v-if="
                            typeof receivingTransaction.material === 'object' &&
                            receivingTransaction.material.full_pallet_qty
                          "
                          class="fw-bolder"
                        >
                          {{
                            item.unit_quantity ==
                            receivingTransaction.material.full_pallet_qty
                              ? "Full Pallet"
                              : item.unit_quantity >
                                receivingTransaction.material.full_pallet_qty
                              ? "Over Capacity"
                              : "Half Pallet"
                          }}
                        </span>
                      </template>
                      <template v-else>
                        <span class="fw-bolder">-</span>
                      </template>
                    </div>
                  </div>

                  <!-- Expired Date -->
                  <div class="row mb-3">
                    <div class="col-4">
                      <span>Expired Date</span>
                    </div>
                    <div class="col-8">
                      <span class="fw-bolder">
                        {{ item.expired_date ?? "-" }}
                      </span>
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-4">
                      <span>Use Empty Pallet</span>
                    </div>
                    <div class="col-8">
                      <template v-if="item.pallet_id">
                        <span class="text-success">Yes</span>
                      </template>
                      <template v-else>
                        <div
                          class="form-check form-switch form-check-custom form-check-solid"
                        >
                          <input
                            class="form-check-input"
                            type="checkbox"
                            v-model="item.use_pallet"
                          />
                        </div>
                      </template>
                    </div>
                  </div>

                  <div class="row my-3">
                    <div class="col-12 border rounded">
                      <div class="d-flex gap-4">
                        <!-- Approve -->
                        <div class="d-flex align-items-center gap-2">
                          <label class="col-form-label fw-semibold fs-6 mb-0"
                            >Approve</label
                          >
                          <Field name="action" value="approve">
                            <div
                              class="form-check form-check-custom form-check-solid"
                            >
                              <input
                                class="form-check-input"
                                type="radio"
                                name="action"
                                value="approve"
                              />
                            </div>
                          </Field>
                        </div>

                        <!-- Repackage -->
                        <div class="d-flex align-items-center gap-2">
                          <label class="col-form-label fw-semibold fs-6 mb-0"
                            >Repackage</label
                          >
                          <Field name="action" value="repackage">
                            <div
                              class="form-check form-check-custom form-check-solid"
                            >
                              <input
                                class="form-check-input"
                                type="radio"
                                name="action"
                                value="repackage"
                              />
                            </div>
                          </Field>
                        </div>

                        <!-- Reject -->
                        <div class="d-flex align-items-center gap-2">
                          <label class="col-form-label fw-semibold fs-6 mb-0"
                            >Reject</label
                          >
                          <Field name="action" value="reject">
                            <div
                              class="form-check form-check-custom form-check-solid"
                            >
                              <input
                                class="form-check-input"
                                type="radio"
                                name="action"
                                value="reject"
                              />
                            </div>
                          </Field>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            v-if="!form.end_receiving_time && !item.pallet"
            class="card-footer p-3 d-flex justify-content-between"
          >
            <template v-if="!item.pallet_id && !item.pallet && item.use_pallet">
              <button
                class="btn btn-light-primary btn-active-color-white btn-sm"
                @click="onOpenScanModal(item)"
              >
                <KTIcon icon-name="scan-barcode" icon-class="fs-3" />
                <span class="ms-2">Scan Empty Pallet</span>
              </button>
            </template>
            <template v-else>
              <div></div>
            </template>

            <button
              @click="onRemoveLocation(index)"
              class="btn btn-sm btn-secondary"
            >
              <KTIcon icon-name="trash" icon-class="fs-3 text-danger" />
              <span class="pt-2 ms-1 text-danger">Remove</span>
            </button>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="card card-bordered mb-5">
          <div class="card-body p-5">
            <span>Please add a new location of the distribution.</span>
          </div>
        </div>
      </template>
    </template>
    <template v-else>
      <ReceivingDistributionViewData
        v-if="typeof receivingTransaction.material === 'object'"
        :payloads="receivingTransaction"
        :receiving="receivingTransactionReceiving"
        :material="receivingTransaction.material"
      />
    </template>

    <!-- Total Data -->
    <ReceivingDistributionTotalData
      v-if="form.start_receiving_date"
      :payloads="receivingTransaction"
      :total-reception-station="totalReceptionStation"
      :receiving-lot-summary="receivingLotSummary"
    />

    <!-- Utility Buttons -->
    <div
      v-if="
        !receivingTransactionReceiving.approved_at && form.start_receiving_date
      "
      class="row"
    >
      <div class="col-6">
        <!-- Add Pallet -->
        <button
          v-if="isCanAddPallet"
          :disabled="loading"
          type="button"
          class="btn btn-light-primary"
          @click="onAddLocation()"
        >
          <KTIcon icon-name="plus" icon-class="fs-3" /> Add Pallet
        </button>
      </div>
      <div class="col-6 text-end">
        <!-- Finish Receiving -->
        <button
          v-if="isCanAddPallet"
          :disabled="loading"
          class="btn btn-light-primary btn-active-color-white me-3"
          @click="onEndReceiving()"
        >
          <KTIcon icon-name="check" icon-class="fs-3" /> Finish Receiving
        </button>

        <!-- Save/Update Receiving Data -->
        <button
          v-if="!isApproved"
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
        <span>
          Please scan the <strong>Raw Material QR Code</strong> to start the
          receiving.
        </span>
      </div>
    </div>
  </template>

  <RackSelectContainerModal
    :show="showRackModal"
    :selected-location="selectedLocation"
    :warehouse="warehouseData"
    :material="material"
    :filled-block="filledBlock"
    :available-block="availableBlock"
    :selected-block="selectedBlock"
    @select-location="onSelectLocation"
    @select-location-map="onSelectLocationMap"
    @close-modal="onCloseModal"
  />

  <ReceivingInputSelectLocation
    v-if="typeof receivingTransaction.material === 'object'"
    :show="showSelectLocationModal"
    :material="receivingTransaction.material"
    @close-modal="onCloseModal"
    @select-new-location-map="onSelectNewLocationMap"
  />

  <!-- Start receiving -->
  <ScanQrCodeModal
    v-if="showStartReceivingModal"
    :show="showStartReceivingModal"
    title="Scan QR Code"
    information="Please scan the QR Code to start receiving process."
    emit-method="on-read-qrcode"
    @close-modal="onCloseModal"
    @on-read-qrcode="onReadQrcode"
  />

  <!-- End receiving -->
  <ScanQrCodeModal
    v-if="showEndReceivingModal"
    :show="showEndReceivingModal"
    title="Scan QR Code"
    information="Please scan the QR Code to finish receiving process."
    emit-method="on-read-qrcode"
    @close-modal="onCloseModal"
    @on-read-qrcode="onReadQrcode"
  />

  <!-- Connect to the empty pallet -->
  <ScanQrCodeModal
    v-if="showScanModal"
    :show="showScanModal"
    title="Scan Pallet"
    information="Please scan the Pallet ID to link the Pallet Number into a Empty Pallet."
    emit-method="on-read-pallet"
    @close-modal="onCloseModal"
    @on-read-pallet="onReadPallet"
  />
</template>
<script lang="ts">
import { defineComponent, getCurrentInstance, ref, watch } from "vue";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import moment from "moment/moment";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type {
  ReceivingLotSummary,
  ReceivingTransactionForm,
  ReceivingTransactionReceiving,
} from "@/services/receiving-transaction-receiving/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import ScanQrCodeModal from "@/components/modals/ScanQrCodeModal.vue";
import MaterialInformationAdvanced from "@/components/pages/material/MaterialInformationAdvanced.vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type {
  RackBlock,
  RackLocation,
  Warehouse,
} from "@/services/warehouse/type";
import WarehouseDropdown from "@/components/pages/warehouse/WarehouseDropdown.vue";
import type { ReceivingTransactionDistributionForm } from "@/services/receiving-transaction-distribution/type";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { Material } from "@/services/material/type";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { AvailablePallet } from "@/services/pallet/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import RackSelectContainerModal from "@/components/pages/rack/RackSelectContainerModal.vue";
import ReceivingDistributionViewData from "@/components/pages/receiving-distribution/ReceivingDistributionViewData.vue";
import ReceivingDistributionTotalData from "@/components/pages/receiving-distribution/ReceivingDistributionTotalData.vue";
import { useReceivingTransactionReceivingStore } from "@/services/receiving-transaction-receiving/ReceivingTransactionReceivingService";
import ReceivingInputSelectLocation from "@/components/pages/receiving-input/dump/ReceivingInputSelectLocation.vue";
import { Field } from "vee-validate";

export default defineComponent({
  name: "reception-pallet-type",
  components: {
    Field,
    ReceivingInputSelectLocation,
    ReceivingDistributionTotalData,
    ReceivingDistributionViewData,
    RackSelectContainerModal,
    KTIcon,
    WarehouseDropdown,
    MaterialInformationAdvanced,
    ScanQrCodeModal,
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
    const showSelectLocationModal = ref<boolean>(false);
    const showRackModal = ref<boolean>(false);
    const showScanModal = ref<boolean>(false);
    const showStartReceivingModal = ref<boolean>(false);
    const showEndReceivingModal = ref<boolean>(false);
    const isCanAddPallet = ref<boolean>(true);
    const isApproved = ref<boolean>(false);
    const isHideFooter = ref<boolean>(false);

    const form = ref<ReceivingTransactionForm>({});
    const receivingLotSummary = ref<ReceivingLotSummary[]>([]);
    const rackMapping = ref<RackLocation[]>([]);
    const filledBlock = ref<RackBlock[]>([]);
    const availablePallets = ref<AvailablePallet[]>([]);
    const availableBlock = ref<RackBlock[]>([]);
    const selectedBlock = ref<RackBlock[]>([]);
    const onActiveItem = ref<ReceivingTransactionDistributionForm>({});
    const selectedLocation = ref<string>("");
    const totalReceptionStation = ref<number>(0);
    const unitConversion = ref<number>(0);

    const { proxy } = getCurrentInstance()!;
    const materialStore = useMaterialStore();
    const warehouseStore = useWarehouseStore();
    const palletStore = usePalletStore();
    const receivingTransactionReceivingStore =
      useReceivingTransactionReceivingStore();
    const material = ref<Material>({});
    const warehouseData = ref<Warehouse>({});

    const getMaterial = () => {
      if (
        typeof props.receivingTransaction.material === "object" &&
        props.receivingTransaction.material.uuid
      ) {
        materialStore
          .detailMaterial(props.receivingTransaction.material.uuid)
          .then((response) => {
            material.value = response.data.data;
            unitConversion.value = Number(material.value.one_item_weight) ?? 0;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const fetchWarehouseDetail = (uuid: string) => {
      rackMapping.value = [];

      warehouseStore
        .detailWarehouse(uuid)
        .then((response) => {
          warehouseData.value = response.data.data;

          const locations = JSON.parse(
            String(warehouseData.value.location_map)
          );

          for (const location of locations) {
            rackMapping.value.push(location);
          }

          const filledLocations = warehouseData.value.filled_location_map
            ? JSON.parse(String(warehouseData.value.filled_location_map))
            : [];

          for (const item of filledLocations) {
            availableBlock.value.push({
              loc: item.loc,
              row: Number(item.row),
              col: Number(item.col),
              stack: Number(item.stack),
              deep: Number(item.deep),
            });
          }

          getAvailablePallet();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getAvailablePallet = () => {
      if (warehouseData.value && warehouseData.value.uuid) {
        palletStore
          .getAvailablePalletOnRack(String(warehouseData.value.uuid))
          .then((response) => {
            availablePallets.value = response.data.data;

            if (availablePallets.value.length > 0) {
              for (const pallet of availablePallets.value) {
                const match = (pallet.location ?? "").match(
                  /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
                );

                if (match) {
                  const [, loc, row, col, stack, deep] = match;
                  availableBlock.value.push({
                    loc: loc,
                    row: Number(row),
                    col: Number(col),
                    stack: Number(stack),
                    deep: Number(deep),
                  });
                }
              }
            }
          });
      }
    };

    const generateFilledBlock = () => {
      filledBlock.value = [];

      if (
        form.value &&
        form.value.distributions &&
        form.value.distributions.length > 0
      ) {
        for (const item of form.value.distributions) {
          const match = (item.location ?? "").match(
            /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
          );

          if (match) {
            const [, loc, row, col, stack, deep] = match;
            filledBlock.value.push({
              loc: loc,
              row: Number(row),
              col: Number(col),
              stack: Number(stack),
              deep: Number(deep),
            });
          }
        }
      }
    };

    const onAddLocation = () => {
      if (form.value.distributions) {
        form.value.distributions.push({
          quantity: 0,
          bag: 0,
          use_pallet: true,
          is_half_pallet: false,
          location: "",
          warehouse: "",
          lot: "0",
          expired_date: "",
          unit_quantity: 0,
        });
      }
    };

    const onClearLocation = (item: ReceivingTransactionDistributionForm) => {
      item.location = "";

      availableBlock.value = [];

      generateFilledBlock();
      getAvailablePallet();
    };

    const onCloseModal = () => {
      showSelectLocationModal.value = false;
      showRackModal.value = false;
      showScanModal.value = false;
      showStartReceivingModal.value = false;
      showEndReceivingModal.value = false;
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

          // isCanAddPallet.value = false;
          showEndReceivingModal.value = true;
        }
      });
    };

    const onOpenModal = (item: ReceivingTransactionDistributionForm) => {
      showRackModal.value = true;
      selectedLocation.value = "";
      onActiveItem.value = item;

      fetchWarehouseDetail(String(item.warehouse_uuid));

      if (item.location) {
        selectedLocation.value = proxy!.$locationFormat(item.location);
      }
    };

    const onOpenModal2 = (item: ReceivingTransactionDistributionForm) => {
      showSelectLocationModal.value = true;
      selectedLocation.value = "";
      onActiveItem.value = item;

      fetchWarehouseDetail(String(item.warehouse_uuid));

      if (item.location) {
        selectedLocation.value = proxy!.$locationFormat(item.location);
      }
    };

    const onOpenScanModal = (item: ReceivingTransactionDistributionForm) => {
      showScanModal.value = true;
      onActiveItem.value = item;
    };

    const onReadPallet = (value: string) => {
      const distributions = form.value.distributions;
      const foundSamePallet = distributions?.find(
        (item) => item.pallet_id === value
      );

      if (!foundSamePallet) {
        onActiveItem.value.pallet_id = value;
        onActiveItem.value.use_pallet = true;
      } else {
        if (
          onActiveItem.value.pallet_number !== foundSamePallet.pallet_number
        ) {
          push.error("Empty pallet already used by another material pallet!");
        }
      }

      showScanModal.value = false;
    };

    const onReadQrcode = (value: string) => {
      const isMatch = value === props.receivingTransaction.material_number;

      if (isMatch) {
        const now = moment();
        const date = now.format("YYYY-MM-DD");
        const time = now.format();

        if (showEndReceivingModal.value) {
          form.value.end_receiving_date = date;
          form.value.end_receiving_time = time;
          isCanAddPallet.value = false;
        } else {
          form.value.start_receiving_date = date;
          form.value.start_receiving_time = time;
        }
      } else {
        push.warning("The Material ID is not match!");
      }

      onCloseModal();
    };

    const onRemoveLocation = (index: number) => {
      if (form.value.distributions) {
        form.value.distributions.splice(index, 1);

        onWatchReceptionStation();
      }
    };

    const onSelectLocation = (location) => {
      if (location.location) {
        selectedLocation.value = proxy!.$locationFormat(
          `loc:${location.location};row:${location.row};col:${location.col};stack:${location.stack};deep:${location.deep};`
        );
        onActiveItem.value.location = `loc:${location.location};row:${location.row};col:${location.col};stack:${location.stack};deep:${location.deep};`;
      } else {
        selectedLocation.value = location;
        onActiveItem.value.location = location;
      }

      generateFilledBlock();
      getAvailablePallet();

      push.success("Location selected.");
    };

    const onSelectLocationMap = () => {
      if (!onActiveItem.value.location) {
        push.warning("Please select a location first!");
      } else {
        showRackModal.value = false;
        push.success("Success select a location");
      }
    };

    const onSelectLot = (item: ReceivingTransactionDistributionForm) => {
      const lots = props.receivingTransaction.incoming_transaction_material_lot;
      if (typeof lots === "object") {
        const selectedLot = lots.find((obj) => obj.lot === item.lot);
        item.expired_date = selectedLot ? selectedLot.expired_date : "";

        onWatchReceptionStation();
      }
    };

    const onSetWarehouseValue = (
      value: string,
      item: ReceivingTransactionDistributionForm
    ) => {
      item.warehouse_uuid = value;
    };

    const onStartReceiving = async () => {
      // receivingForm.value.start_receiving_date = moment(new Date()).format(
      //   "YYYY-MM-DD"
      // );
      // receivingForm.value.start_receiving_time = moment(new Date()).format(
      //   "YYYY-MM-DD hh:mm:ss"
      // );
      showStartReceivingModal.value = true;
    };

    const onUpdateUnitQty = (item: ReceivingTransactionDistributionForm) => {
      const qty = item.bag ? item.bag : item.unit_quantity;
      if (qty && qty > 0) {
        item.quantity = Math.ceil(qty * Number(unitConversion.value));
        onWatchReceptionStation();
      }

      if (qty === 0) {
        item.quantity = 0;
      }
    };

    const onWatchReceptionStation = () => {
      totalReceptionStation.value = 0;
      if (form.value.distributions && form.value.distributions.length > 0) {
        for (const distribution of form.value.distributions) {
          totalReceptionStation.value =
            totalReceptionStation.value + Number(distribution.quantity ?? 0);
        }

        receivingLotSummary.value = [];
        const distributions = form.value.distributions;
        const incomingLots =
          props.receivingTransaction.incoming_transaction_material_lot;

        if (incomingLots) {
          for (const lot of incomingLots) {
            let item = 0;

            for (const distribution of distributions) {
              if (distribution.lot === lot.lot) {
                item = Number(item) + Number(distribution.quantity);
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

    // final function
    const onSubmit = () => {
      loading.value = true;

      receivingTransactionReceivingStore
        .storeReceiving(props.receivingTransactionReceiving.uuid, form.value)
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

    const onSelectNewLocationMap = (val: any) => {
      if (val.label && val.label !== "-") {
        selectedLocation.value = val.label;
        onActiveItem.value.location = val.label;

        push.success("Location selected.");
        generateFilledBlock();
        getAvailablePallet();
        onCloseModal();
      }
    };

    watch(
      () => props.receivingTransactionReceiving,
      () => {
        if (props.receivingTransaction && props.receivingTransaction.uuid) {
          getMaterial();
          generateFilledBlock();

          const data = props.receivingTransactionReceiving;

          if (data.approved_at) {
            isApproved.value = true;
          }

          // delete unnecessary prop
          delete data.created_at;
          delete data.approved_at;
          delete data.approved_by;
          delete data.utils;
          delete data.receiving_attachment;
          delete data.receiving_signature;

          form.value = data;
          form.value.start_receiving_time = data.start_receiving_date;
          form.value.end_receiving_time = data.end_receiving_date;

          totalReceptionStation.value = Number(
            props.receivingTransactionReceiving.reception_station ?? 0
          );

          if (data.end_receiving_date) {
            isCanAddPallet.value = false;
          }

          onWatchReceptionStation();
        }
      },
      { immediate: true }
    );

    watch(
      () => form.value.distributions,
      () => {
        generateFilledBlock();

        if (form.value.end_receiving_time) {
          isHideFooter.value = true;
        }
      },
      { immediate: true }
    );

    return {
      loading,
      form,
      totalReceptionStation,
      showStartReceivingModal,
      isCanAddPallet,
      isApproved,
      isHideFooter,
      receivingLotSummary,
      selectedLocation,
      showRackModal,
      showEndReceivingModal,
      showScanModal,
      warehouseData,
      material,
      filledBlock,
      availableBlock,
      selectedBlock,
      showSelectLocationModal,
      onStartReceiving,
      onOpenModal,
      onOpenScanModal,
      onCloseModal,
      onReadQrcode,
      onActiveItem,
      onSelectLot,
      onRemoveLocation,
      onClearLocation,
      onReadPallet,
      onSelectLocation,
      onSelectLocationMap,
      onUpdateUnitQty,
      onEndReceiving,
      onSubmit,
      onAddLocation,
      onSetWarehouseValue,
      onSelectNewLocationMap,
      onOpenModal2,
    };
  },
});
</script>
