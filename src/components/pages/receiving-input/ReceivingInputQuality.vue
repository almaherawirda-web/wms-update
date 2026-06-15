<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <h1 class="mb-10">Quality Check</h1>

      <!-- Form -->
      <template v-if="!receivingTransactionQuality.is_locked">
        <!-- Showing active form -->
        <template v-if="qualityForm.length > 0">
          <div
            v-for="(lot, index) in qualityForm"
            :key="index"
            class="card card-bordered mb-5"
          >
            <div class="card-body">
              <div
                v-if="!receivingTransactionQuality.is_rejected"
                class="d-flex"
              >
                <!-- Only show lot number if material is non liquid -->
                <h3
                  v-if="
                    typeof payloads.material === 'object' &&
                    payloads.material.type &&
                    payloads.material.type.toLowerCase() != 'liquid'
                  "
                  class="pt-3 me-5"
                >
                  # Lot: {{ lot.lot }}
                </h3>

                <!-- Add sample -->
                <button
                  class="btn btn-primary btn-sm"
                  @click="onAddSample(lot)"
                >
                  <i class="fas fa-plus"></i> Sample
                </button>
              </div>

              <template v-if="lot.samples && lot.samples.length > 0">
                <!-- Tab -->
                <ul class="nav nav-tabs flex-nowrap text-nowrap mt-5">
                  <li
                    v-for="(sample, index2) in lot.samples"
                    :key="index2"
                    class="nav-item"
                  >
                    <a
                      class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0"
                      :class="[index2 === 0 ? 'active' : '']"
                      data-bs-toggle="tab"
                      :href="`#qc_tab_${index2 + 1}`"
                      >#Sample - {{ index2 + 1 }}</a
                    >
                  </li>
                </ul>

                <!-- Tab Content -->
                <div class="tab-content">
                  <template
                    v-for="(sample, index2) in lot.samples"
                    :key="index2"
                  >
                    <div
                      class="tab-pane fade"
                      :class="[index2 === 0 ? 'show active' : '']"
                      :id="`qc_tab_${index2 + 1}`"
                      role="tabpanel"
                    >
                      <div
                        class="rounded border-secondary border-dashed px-7 py-5 my-4"
                      >
                        <div class="d-flex justify-content-between mb-3">
                          <h3 class="pt-2"># Sample {{ index2 + 1 }}</h3>

                          <button
                            v-if="sample.is_can_remove"
                            class="btn btn-danger btn-sm"
                            @click="onRemoveSample(lot.samples, index2)"
                          >
                            Remove
                          </button>
                        </div>

                        <template
                          v-if="
                            sample.is_show ||
                            !receivingTransactionQuality.is_need_scan_pallet
                          "
                        >
                          <table
                            v-if="
                              receivingTransactionQuality.is_need_scan_pallet
                            "
                            class="table table-bordered mb-10"
                          >
                            <tbody>
                              <tr>
                                <td class="w-200px bg-light-primary fw-bolder">
                                  Material
                                </td>
                                <td>
                                  {{
                                    typeof sample.material === "object"
                                      ? sample.material?.name
                                      : "-"
                                  }}
                                </td>
                              </tr>
                              <tr>
                                <td class="w-200px bg-light-primary fw-bolder">
                                  Location
                                </td>
                                <td>
                                  {{ sample.location }}
                                </td>
                              </tr>
                              <tr>
                                <td class="w-200px bg-light-primary fw-bolder">
                                  Pallet Number
                                </td>
                                <td>
                                  {{ sample.pallet_number }}
                                </td>
                              </tr>
                              <tr>
                                <td class="w-200px bg-light-primary fw-bolder">
                                  Pallet ID
                                </td>
                                <td>{{ sample.pallet_id }}</td>
                              </tr>
                              <tr>
                                <td class="w-200px bg-light-primary fw-bolder">
                                  Stock on Pallet
                                </td>
                                <td>
                                  {{
                                    typeof sample.material === "object"
                                      ? $numberFormat(sample.unit_quantity ?? 0)
                                      : "-"
                                  }}
                                  {{
                                    typeof sample.material === "object"
                                      ? sample.material?.on_pallet_type
                                      : "-"
                                  }}
                                </td>
                              </tr>
                              <tr>
                                <td
                                  class="w-200px bg-light-primary fw-bolder align-middle"
                                >
                                  Sampling Qty
                                </td>
                                <td>
                                  <div class="d-flex">
                                    <input
                                      type="number"
                                      class="form-control w-100px form-control-sm"
                                      v-model="sample.sampling_quantity"
                                    />
                                    <span class="mt-2 ms-2">kg</span>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <div class="d-block mb-10 mt-5">
                            <h5 class="d-flex">
                              <KTIcon
                                icon-name="tablet-text-down"
                                icon-class="fs-2 me-1"
                              />Mandatory Input
                            </h5>
                            <ReceivingInputQualityForm
                              :receiving-transaction-quality="
                                receivingTransactionQuality
                              "
                              :sample="sample"
                              :mandatory="true"
                            ></ReceivingInputQualityForm>
                            <div
                              v-if="!receivingTransactionQuality.is_rejected"
                              class="alert alert-warning"
                            >
                              Please complete the NEGATIVE/POSITIVE
                              specification before locking the data. Refer to
                              the documentation for exceptions where the
                              NEGATIVE/POSITIVE specification can be left empty.
                            </div>
                          </div>

                          <div>
                            <h5 class="d-flex">
                              <KTIcon
                                icon-name="tablet-text-down"
                                icon-class="fs-2 me-1"
                              />Measurement Input
                            </h5>
                            <ReceivingInputQualityForm
                              :receiving-transaction-quality="
                                receivingTransactionQuality
                              "
                              :sample="sample"
                            ></ReceivingInputQualityForm>
                            <div
                              v-if="!receivingTransactionQuality.is_rejected"
                              class="alert alert-warning"
                            >
                              After save the value, you can not change the
                              existing value. Please contact your SPV to make
                              any changes.
                            </div>
                          </div>
                        </template>
                        <template v-else>
                          <button
                            class="btn btn-light-primary btn-active-color-white"
                            @click="onScanPallet(sample, lot.lot)"
                          >
                            <KTIcon icon-name="delivery-2" icon-class="fs-3" />
                            Scan Pallet ID
                          </button>
                        </template>
                      </div>
                    </div>
                  </template>
                </div>
                <!-- End -->
              </template>
            </div>
          </div>

          <template
            v-if="
              !receivingTransactionQuality.is_locked &&
              !receivingTransactionQuality.is_rejected
            "
          >
            <div class="d-flex flex-row-reverse">
              <button
                :disabled="loading"
                class="btn btn-warning"
                @click="onLock"
              >
                {{ loading ? "Please wait..." : "Submit & Lock" }}
                <div v-if="loading" class="spinner-border spinner-border-sm" />
              </button>

              <button
                :disabled="loading"
                class="btn btn-primary me-3"
                @click="onSave"
              >
                {{ loading ? "Please wait..." : "Save" }}
                <div v-if="loading" class="spinner-border spinner-border-sm" />
              </button>
            </div>
          </template>
        </template>
      </template>
      <template v-else>
        <!-- View & Setup final sample -->
        <ReceivingInputQualityData
          :payloads="payloads"
          :quality-form="qualityForm"
          :receiving-transaction-quality="receivingTransactionQuality"
        ></ReceivingInputQualityData>
      </template>
    </div>
  </div>

  <ScanQrCodeModal
    v-if="showScanModal"
    :show="showScanModal"
    title="Scan Pallet"
    information="Please scan the Pallet ID to link the Pallet Number into a Empty Pallet."
    emit-method="on-read-pallet"
    @close-modal="onCloseModal"
    @on-read-pallet="onReadQr"
  ></ScanQrCodeModal>
</template>

<script lang="ts">
import { defineComponent, getCurrentInstance, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionQualityStore } from "@/services/receiving-transaction-quality/ReceivingTransactionQualityService";
import type {
  QualityForm,
  QualitySampleForm,
  QualitySpecForm,
  ReceivingTransactionQuality,
  SampleOption,
} from "@/services/receiving-transaction-quality/type";
import errorHandler from "@/services/ErrorService";
import { useMaterialSpecificationDetailStore } from "@/services/material-specification-detail/MaterialSpecificationDetailService";
import type { MaterialSpecificationDetailProperties } from "@/services/material-specification-detail/type";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import ReceivingInputQualityForm from "@/components/pages/receiving-input/ReceivingInputQualityForm.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ReceivingInputQualityData from "@/components/pages/receiving-input/ReceivingInputQualityData.vue";
import ScanQrCodeModal from "@/components/modals/ScanQrCodeModal.vue";
import type { Pallet } from "@/services/pallet/type";

export default defineComponent({
  name: "receiving-input-quality",
  components: {
    ScanQrCodeModal,
    ReceivingInputQualityData,
    KTIcon,
    ReceivingInputQualityForm,
  },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props, { emit }) {
    const receivingTransactionQualityStore =
      useReceivingTransactionQualityStore();
    const receivingTransactionQuality = ref<ReceivingTransactionQuality>({});
    const materialSpecificationDetailStore =
      useMaterialSpecificationDetailStore();
    const materialSpecificationDetail = ref<
      MaterialSpecificationDetailProperties[]
    >([]);
    const qualityForm = ref<QualityForm[]>([]);
    const sampleOptions = ref<SampleOption[]>([]);
    const loading = ref<boolean>(false);
    const instance = getCurrentInstance();
    const numberFormat =
      instance?.appContext.config.globalProperties.$numberFormat;

    const showScanModal = ref(false);
    const selectedLot = ref<string>("");
    const selectedSample = ref<QualitySampleForm>();
    const scannedPallet = ref<Pallet>({});

    const getQuality = () => {
      if (props.payloads.uuid) {
        receivingTransactionQualityStore
          .getQuality(props.payloads.uuid ?? "")
          .then((response) => {
            receivingTransactionQuality.value = response.data.data;
            getMaterialSpecificationDetail();
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const generateQualityForm = () => {
      qualityForm.value = [];

      // if data already exist
      if (
        receivingTransactionQuality.value.lots &&
        receivingTransactionQuality.value.lots?.length > 0
      ) {
        qualityForm.value = receivingTransactionQuality.value.lots;

        sampleOptions.value = [];
        for (const lot of receivingTransactionQuality.value.lots) {
          if (lot.samples) {
            for (const sample of lot.samples) {
              sampleOptions.value.push({
                value: String(sample.sample),
                lot: String(lot.lot),
                sample: String(sample.sample),
              });
            }
          }
        }

        return;
      }

      // if not exist, init a new format first
      if (
        props.payloads.incoming_transaction_material_lot &&
        props.payloads.incoming_transaction_material_lot.length > 0
      ) {
        for (const lot of props.payloads.incoming_transaction_material_lot) {
          qualityForm.value.push({
            lot: lot.lot ?? "",
            samples: [],
          });
        }
      }
    };

    const getMaterialSpecificationDetail = () => {
      if (typeof props.payloads.material === "object") {
        materialSpecificationDetailStore
          .getMsd(props.payloads.material.uuid)
          .then((response) => {
            materialSpecificationDetail.value = response.data.data;

            generateQualityForm();
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onAddSample = (lot) => {
      if (lot) {
        const specs: QualitySpecForm[] = [];

        if (materialSpecificationDetail.value.length > 0) {
          for (const spec of materialSpecificationDetail.value) {
            if (typeof spec.material_specification === "object") {
              const standardSpec = ref<string>("");

              if (spec.material_specification.operation === "CASE") {
                standardSpec.value = spec.standard_value_min ?? "";
              } else {
                if (spec.standard_value_max) {
                  // Between
                  standardSpec.value = `${spec.standard_value_min} ${
                    spec.operation_symbol
                      ? spec.operation_symbol
                      : spec.material_specification.operation_symbol
                  } ${spec.standard_value_max}`;
                } else {
                  standardSpec.value = `${spec.operation_symbol} ${
                    numberFormat?.(
                      Number(
                        spec.standard_value_min ? spec.standard_value_min : 0
                      )
                    ) ?? 0
                  }`;
                }
              }

              specs.push({
                material_specification: spec.material_specification.uuid,
                spec_name: spec.material_specification.name
                  ? spec.material_specification.name
                  : "",
                spec_standard: standardSpec.value,
                value: "",
                operation: spec.operation
                  ? spec.operation
                  : spec.material_specification.operation,
                is_can_input: true,
                is_mandatory: spec.is_mandatory,
              });
            }
          }
        }

        lot.samples.push({
          is_can_remove: true,
          is_show: false,
          specs: specs,
        });
      }
    };

    const onRemoveSample = (sample, index) => {
      sample.splice(index, 1);
    };

    const onSave = () => {
      loading.value = true;

      receivingTransactionQualityStore
        .storeQuality(
          receivingTransactionQuality.value.uuid ?? "",
          qualityForm.value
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

    const onLock = () => {
      Swal.fire({
        title: "Submit & Lock Sample",
        text: "Are you sure want to lock the sample value list?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Continue",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          doLock();
        }
      });
    };

    const doLock = () => {
      receivingTransactionQualityStore
        .lockQuality(receivingTransactionQuality.value.uuid ?? "")
        .then(() => {
          push.success("Sample has been locked");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onSaveFinalSample = (lot: string, sample: string) => {
      if (sample === "") {
        push.error("Select sample first!");
        return;
      }

      loading.value = true;

      receivingTransactionQualityStore
        .finalQuality(receivingTransactionQuality.value.uuid ?? "", lot, sample)
        .then(() => {
          push.success("Sample has been selected");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onUpdatePayloads = () => {
      emit("update:payloads");
    };

    const onScanPallet = (value, lot) => {
      showScanModal.value = true;
      selectedSample.value = value;
      selectedLot.value = lot;
      // onReadQr("010002");
    };

    const onReadQr = (palletId) => {
      onCloseModal();

      if (typeof selectedSample.value === "object" && palletId !== "") {
        receivingTransactionQualityStore
          .getPalletQc(
            palletId,
            selectedLot.value ?? "",
            receivingTransactionQuality.value.uuid ?? ""
          )
          .then((response) => {
            scannedPallet.value = response.data.data;

            if (selectedSample.value && selectedSample.value) {
              selectedSample.value.is_show = true;
              selectedSample.value.pallet_id = scannedPallet.value.name;
              selectedSample.value.material = scannedPallet.value.material;
              selectedSample.value.location = scannedPallet.value.location;
              selectedSample.value.pallet_number =
                scannedPallet.value.pallet_number;
              selectedSample.value.unit_quantity =
                scannedPallet.value.unit_quantity;
              selectedSample.value.sampling_quantity =
                scannedPallet.value.sampling_quantity;
            }
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      }
    };

    const onCloseModal = () => {
      showScanModal.value = false;
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getQuality();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      receivingTransactionQuality,
      materialSpecificationDetail,
      qualityForm,
      showScanModal,
      scannedPallet,
      onAddSample,
      onRemoveSample,
      onSave,
      onLock,
      sampleOptions,
      onSaveFinalSample,
      onUpdatePayloads,
      onScanPallet,
      onReadQr,
      onCloseModal,
    };
  },
});
</script>
