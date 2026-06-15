<template>
  <div class="position-relative" style="min-height: 200px">
    <div class="card">
      <div class="card-body">
        <div class="row">
          <div class="col-12 mb-3 mb-5">
            <div class="d-flex justify-content-between">
              <h1>Carton List</h1>
              <button class="btn btn-secondary btn-sm" @click="onScanPallet">
                <KTIcon icon-name="scan-barcode" class="fs-3"></KTIcon>
                Scan QR Code
              </button>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Production Number</label
              >
              <div class="col-7 fv-row">
                <Field name="supplier_type" tabindex="1" v-slot="{ field }">
                  <Multiselect
                    v-model="finishedGoodsBookingList.value"
                    :options="finishedGoodsBookingList.options"
                    :searchable="true"
                    :canClear="false"
                    placeholder="Select Production Number"
                    @search-change="onSearchFinishedGoodsBooking"
                    @input="field.onChange"
                    @blur="field.onBlur"
                    @update:modelValue="onChangeProductionNumber"
                  />
                </Field>
              </div>
            </div>

            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Factory</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  disabled
                  v-model="palletForm.extend_factory"
                />
              </div>
            </div>

            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >SKU</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  disabled
                  v-model="palletForm.extend_sku"
                />
              </div>
            </div>

            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Line</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  v-model="palletForm.line"
                />
              </div>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Pallet Number</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  v-model="palletForm.pallet_id"
                />
              </div>
            </div>

            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Location</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  disabled
                  v-model="palletForm.location"
                />
              </div>
            </div>

            <div class="row mb-4">
              <label class="col-5 col-form-label required fw-semibold fs-6"
                >Coordinate</label
              >
              <div class="col-7 fv-row">
                <input
                  type="text"
                  class="form-control form-control"
                  disabled
                  v-model="palletForm.coordinate"
                />
              </div>
            </div>
          </div>

          <div
            class="col-12 rounded border-secondary border-dashed px-7 py-5 my-4"
          >
            <div class="row">
              <div class="col-4">
                <div class="d-flex flex-column align-items-center">
                  <span class="text-muted">Total Carton</span>
                  <span class="fs-2x fw-bolder">{{
                    $numberFormat(palletForm.total_carton ?? 0)
                  }}</span>
                </div>
              </div>

              <div class="col-4">
                <div class="d-flex flex-column align-items-center">
                  <span class="text-muted">Total Pack</span>
                  <span class="fs-2x fw-bolder">{{
                    $numberFormat(totalQtyPack ?? 0)
                  }}</span>
                </div>
              </div>

              <div class="col-4">
                <div class="d-flex flex-column align-items-center">
                  <span class="text-muted">Pallet Capacity</span>
                  <span class="fs-2x fw-bolder"
                    >{{ $numberFormat(maxPalletCapacity ?? 0) }}%</span
                  >
                </div>
              </div>
            </div>
          </div>

          <div class="col-12 mb-3 mt-5">
            <div class="d-flex justify-content-between">
              <h1>Carton List</h1>
              <button class="btn btn-primary btn-sm" @click="onAddCarton">
                + Add Carton
              </button>
            </div>
          </div>

          <div class="col-12">
            <table class="table table-bordered">
              <thead>
                <tr class="bg-light-primary">
                  <th class="w-10px text-center">No.</th>
                  <th class="w-150px">Carton Number</th>
                  <th class="w-150px text-center">Production Time</th>
                  <th class="w-50px text-center">Pack</th>
                  <th class="w-50px text-center">Product ID</th>
                  <th class="w-50px text-center"></th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="(item, index) in palletForm.cartons"
                  :key="index"
                >
                  <tr>
                    <td class="text-center pt-7">{{ index + 1 }}.</td>
                    <td>
                      <div class="d-flex gap-3">
                        <input
                          type="text"
                          class="form-control form-control"
                          v-model="item.carton_id"
                        />

                        <button
                          class="btn btn-icon btn-secondary px-5"
                          @click="onScanCarton(item)"
                        >
                          <KTIcon
                            icon-name="scan-barcode"
                            class="fs-3"
                          ></KTIcon>
                        </button>
                      </div>
                    </td>
                    <td>
                      <el-date-picker
                        type="datetime"
                        v-model="item.production_time"
                        @change="onChangeProductionTime(item)"
                      >
                      </el-date-picker>
                      <small class="d-block text-muted mt-2"
                        >Expired date: {{ item.expired_date ?? "-" }}</small
                      >
                    </td>
                    <td class="text-center pt-7">
                      {{ item.qty_pack }}
                    </td>
                    <td class="text-center">
                      <span class="d-flex flex-column">
                        <button
                          class="btn btn-secondary btn-sm"
                          @click="onAddId(index)"
                        >
                          Add ID
                        </button>
                      </span>
                      <template
                        v-for="(product, productIndex) in item.product_ids"
                        :key="productIndex"
                      >
                        <input
                          type="text"
                          class="form-control form-control form-control-sm mt-1"
                          v-model="product.product_id"
                        />
                      </template>
                    </td>
                    <td class="text-center">
                      <button
                        type="button"
                        class="btn btn-danger btn-icon"
                        @click="onRemoveCarton(index)"
                      >
                        <KTIcon icon-name="trash" icon-class="fs-3" />
                      </button>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button :disabled="loading" class="btn btn-primary" @click="onSave">
          {{ loading ? "Please wait..." : "Save" }}
          <div v-if="loading" class="spinner-border spinner-border-sm" />
        </button>
      </div>
    </div>

    <!-- Loading Overlay -->
    <div
      v-if="loading"
      class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-light bg-opacity-75"
      style="z-index: 2"
    >
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>

  <!-- Scan Pallet -->
  <ScanQrCodeModal
    v-if="showScanPalletModal"
    :show="showScanPalletModal"
    title="Scan Pallet"
    information="Please scan the Pallet QR Code to import the data."
    emit-method="on-read-pallet"
    @close-modal="onCloseModal"
    @on-read-pallet="onReadPallet"
  ></ScanQrCodeModal>

  <!-- Scan Carton -->
  <ScanQrCodeModal
    v-if="showScanCartonModal"
    :show="showScanCartonModal"
    title="Scan Carton"
    information="Please scan the Carton QR Code to import the data."
    emit-method="on-read-pallet"
    @close-modal="onCloseModal"
    @on-read-pallet="onReadCarton"
  ></ScanQrCodeModal>
</template>
<script lang="ts">
import { computed, defineComponent, ref, watchEffect } from "vue";
import type {
  FinishedGoodsCartoonForm,
  FinishedGoodsPalletForm,
} from "@/services/finished-goods/type";
import { useFinishedGoodsBookingStore } from "@/services/finished-goods-booking/FinishedGoodsBookingService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import { Field } from "vee-validate";
import moment from "moment";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ScanQrCodeModal from "@/components/modals/ScanQrCodeModal.vue";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import { push } from "notivue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "palletizer-pallet-in-form",
  components: { ScanQrCodeModal, KTIcon, Multiselect, Field },
  setup() {
    const router = useRouter();
    const finishedGoodsStore = useFinishedGoodsStore();

    const palletForm = ref<FinishedGoodsPalletForm>({
      production_number: "",
      pallet_id: "",
      location: "",
      coordinate: "",
      time_in: "",
      line: "",
      total_carton: 1,
      total_pack: 40,
      extend_factory: "",
      extend_sku: "",
      cartons: [
        {
          carton_id: "",
          production_time: "",
          expired_date: "",
          qty_pack: 40,
        },
      ],
    });

    const totalQtyPack = computed(() => {
      if (palletForm.value.cartons) {
        return palletForm.value.cartons.reduce((total, carton) => {
          return total + (carton.qty_pack || 0);
        }, 0);
      }

      return 0;
    });

    const finishedGoodsBookingStore = useFinishedGoodsBookingStore();
    const finishedGoodsBookingList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const finishedGoodsBookingSearch = ref<string>("");
    const finishedGoodsBookingOptions = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "production_number",
      search: undefined,
      isActive: true,
    });

    const maxPalletCapacity = computed(() => {
      const capacity = 168;

      if (palletForm.value.total_carton) {
        return (palletForm.value.total_carton / capacity) * 100;
      }

      return 0;
    }); // Total max carton

    const showScanPalletModal = ref<boolean>(false);
    const showScanCartonModal = ref<boolean>(false);

    const scannedItem = ref<FinishedGoodsCartoonForm>({});
    const loading = ref<boolean>(false);

    const fetchFinishedGoodsBooking = () => {
      finishedGoodsBookingStore
        .fetchFinishedGoodsBooking(
          {
            q: finishedGoodsBookingSearch.value,
            mode: "dropdown",
          },
          finishedGoodsBookingOptions.value
        )
        .then((response) => {
          finishedGoodsBookingList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getProductionDetail = () => {
      finishedGoodsStore
        .getProductionDetail(finishedGoodsBookingList.value.value)
        .then((response) => {
          if (!response.data.data.sku) {
            push.error("Production number is not found on GCS.");
            return;
          }

          palletForm.value.production_number =
            response.data.data.production_number;
          palletForm.value.extend_factory = response.data.data.factory;
          palletForm.value.extend_sku = response.data.data.sku;
          palletForm.value.location = response.data.data.location;
          palletForm.value.coordinate = response.data.data.coordinate;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const clearForm = () => {
      palletForm.value.production_number = "";
      palletForm.value.pallet_id = "";
      palletForm.value.location = "";
      palletForm.value.coordinate = "";
      palletForm.value.date_in = "";
      palletForm.value.time_in = "";
      palletForm.value.line = "";
      palletForm.value.cartons = [
        {
          carton_id: "",
          production_time: "",
          expired_date: "",
          qty_pack: 40,
        },
      ];
      palletForm.value.total_carton = 1;
      palletForm.value.total_pack = 40;
      palletForm.value.extend_factory = "";
      palletForm.value.extend_sku = "";
    };

    const onAddCarton = () => {
      palletForm.value.cartons?.push({
        carton_id: "",
        production_time: "",
        expired_date: "",
        qty_pack: 40,
        product_ids: [],
      });

      if (palletForm.value.total_carton) {
        palletForm.value.total_carton = palletForm.value.total_carton + 1;
      }
    };

    const onRemoveCarton = (index) => {
      palletForm.value.cartons?.splice(index, 1);

      if (palletForm.value.total_carton) {
        palletForm.value.total_carton = palletForm.value.total_carton - 1;
      }
    };

    const onSearchFinishedGoodsBooking = (query) => {
      finishedGoodsBookingSearch.value = query;
    };

    const onChangeProductionNumber = () => {
      if (finishedGoodsBookingList.value.value !== "") {
        clearForm();
        getProductionDetail();
      }
    };

    const onChangeProductionTime = (item) => {
      const expired = 9;
      const expiredDate = moment(item.production_time).add(expired, "month");
      item.expired_date = moment(expiredDate).format("YYYY-MM-DD");
    };

    const onScanPallet = () => {
      showScanPalletModal.value = true;
      // onReadPallet("3138cfa7-d2bb-49f5-92a9-f9aa156303dc");
    };

    const onReadPallet = (value) => {
      onCloseModal();
      clearForm();

      finishedGoodsStore
        .getScannedPallet(value)
        .then((response) => {
          if (!response.data.data) {
            push.error("Pallet number is not found on Data Center.");
            return;
          }

          finishedGoodsBookingList.value.value =
            response.data.data.production_number;
          palletForm.value.production_number =
            response.data.data.production_number;
          palletForm.value.line = response.data.data.line;
          palletForm.value.pallet_id = response.data.data.pallet_id;
          palletForm.value.extend_factory = response.data.data.factory_id;
          palletForm.value.extend_sku = response.data.data.sku;
          palletForm.value.location = "FGWH-01";
          palletForm.value.coordinate = "Bank:C;x:8;y:1;z:6;d:1;";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onScanCarton = (item) => {
      scannedItem.value = item;
      showScanCartonModal.value = true;
      // onReadCarton("03940127-398e-42f1-aad7-0eaeea2b7d08");
    };

    const onReadCarton = (value) => {
      onCloseModal();

      finishedGoodsStore
        .getScannedCarton(value)
        .then((response) => {
          if (!response.data.data) {
            push.error("Carton number is not found on Data Center.");
            return;
          }

          if (isCartonNumberTaken(response.data.data.carton_id)) {
            push.error("Carton number already taken.");
            return;
          }

          scannedItem.value.carton_id = response.data.data.carton_id;
          scannedItem.value.production_time =
            response.data.data.production_date +
            " " +
            response.data.data.production_time;
          scannedItem.value.expired_date = response.data.data.expired_date;
          scannedItem.value.qty_pack = parseInt(response.data.data.qty_pack);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showScanPalletModal.value = false;
      showScanCartonModal.value = false;
    };

    const onAddId = (cartonIndex) => {
      if (palletForm.value.cartons) {
        const carton = palletForm.value.cartons[cartonIndex];
        if (!carton.product_ids) {
          carton.product_ids = [];
        }
        carton.product_ids.push({
          product_id: "",
        });
      }
    };

    const onRemoveId = (carton, index) => {
      carton.product_ids.splice(index, 1);
    };

    const onSave = () => {
      loading.value = true;

      finishedGoodsStore
        .addFinishedGoodsPallet(palletForm.value)
        .then(() => {
          push.success("New Pallet has been added.");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watchEffect(fetchFinishedGoodsBooking);

    const isCartonNumberTaken = (cartonNumber) => {
      if (palletForm.value.cartons) {
        for (const item of palletForm.value.cartons) {
          if (item.carton_id === cartonNumber) {
            return true;
          }
        }
      }

      return false;
    };

    return {
      loading,
      palletForm,
      maxPalletCapacity,
      totalQtyPack,
      finishedGoodsBookingList,
      showScanPalletModal,
      showScanCartonModal,
      scannedItem,
      onAddCarton,
      onRemoveCarton,
      onSearchFinishedGoodsBooking,
      onChangeProductionNumber,
      onChangeProductionTime,
      onScanPallet,
      onReadPallet,
      onScanCarton,
      onReadCarton,
      onCloseModal,
      onAddId,
      onRemoveId,
      onSave,
    };
  },
});
</script>
