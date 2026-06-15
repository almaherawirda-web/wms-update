<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
    <!-- Scanner -->
    <div v-if="!showData" class="col-12 col-md-8">
      <div v-if="!showData">
        <div>
          <qrcode-stream @decode="onDecode" @init="onInit" @error="onError" />
        </div>

        <div class="my-10 text-center">
          <span class="text-muted">or</span>
        </div>

        <div class="row mt-3">
          <label class="col-12 fw-semibold text-muted mb-3">
            Type the Incoming Document Number
          </label>
          <div class="col-12 mb-5 d-flex align-items-center">
            <input type="text" class="form-control" v-model="docNumber" />
          </div>
          <div class="col-12">
            <div class="d-flex gap-2">
              <button
                :disabled="loading"
                type="button"
                class="btn btn-primary"
                @click="onCheckDocNumber"
              >
                {{ loading ? "Please wait..." : "Check" }}
                <div v-if="loading" class="spinner-border spinner-border-sm" />
              </button>

              <button
                :disabled="loading"
                type="button"
                class="btn btn-secondary"
                @click="onCancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Show incoming truck -->
    <div v-if="showData && !showDetail" class="col-12">
      <div class="card">
        <div class="card-body p-9">
          <table
            class="table table-bordered table align-middle table-row-dashed no-footer"
          >
            <thead>
              <tr>
                <th>Shipping Number</th>
                <th>Supplier</th>
                <th class="w-120px">Shipping Date</th>
                <th class="w-120px">Est. Arrival TIme</th>
                <th>Truck ID</th>
                <th>Truck Type</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(item, index) in incomingTransactions"
                :key="index"
              >
                <tr>
                  <td>
                    <span class="text-black fw-bold">{{
                      item.delivery_number
                    }}</span>
                    <div
                      v-if="
                        $isDueDate(item.estimated_arrival_time ?? '') &&
                        item.status !== 2
                      "
                      class="d-block"
                    >
                      <span class="badge badge-danger d-block">Due Date</span>
                    </div>
                  </td>
                  <td>
                    <span class="text-black">{{
                      typeof item.supplier === "object"
                        ? item.supplier?.name
                        : ""
                    }}</span>
                  </td>
                  <td>
                    <span>{{ $dateFormat(item.shipping_date ?? "") }}</span>
                  </td>
                  <td>
                    <span>{{
                      $dateFormat(item.estimated_arrival_time ?? "")
                    }}</span>
                  </td>
                  <td>
                    <span>{{ item.truck_number }}</span>
                  </td>
                  <td>
                    <span>{{ item.truck_type }}</span>
                  </td>
                </tr>
                <tr>
                  <td colspan="6" class="px-7">
                    <table class="table mb-0">
                      <tbody>
                        <tr
                          v-for="(
                            material, index2
                          ) in item.incoming_transaction_materials"
                          :key="index2"
                        >
                          <td class="w-250px">
                            <div class="mb-5">
                              <small class="d-block text-muted"
                                >PO Number:</small
                              >
                              {{
                                typeof material.purchase_order_material ===
                                  "object" &&
                                typeof material.purchase_order_material
                                  .purchase_order === "object" &&
                                material.purchase_order_material.purchase_order
                                  .number
                                  ? material.purchase_order_material
                                      .purchase_order.number
                                  : ""
                              }}
                            </div>
                            <div>
                              <small class="d-block text-muted"
                                >Material:</small
                              >
                              {{
                                typeof material.purchase_order_material ===
                                  "object" &&
                                typeof material.purchase_order_material
                                  .material === "object"
                                  ? material.purchase_order_material.material
                                      .name
                                  : "-"
                              }}
                            </div>
                          </td>
                          <td>
                            <small class="d-block text-muted">Quantity:</small>
                            {{ $numberFormat(material.quantity ?? 0) }}
                          </td>
                          <td class="">
                            <small class="d-block text-muted"
                              >Lot Number:</small
                            >
                            <template
                              v-if="
                                typeof material.purchase_order_material ===
                                  'object' &&
                                typeof material.purchase_order_material
                                  .material === 'object' &&
                                material.purchase_order_material.material
                                  .type &&
                                material.purchase_order_material.material.type.toLowerCase() ===
                                  'liquid'
                              "
                            >
                              -
                            </template>
                            <template v-else>
                              <template
                                v-if="
                                  typeof material.incoming_transaction_material_lot ===
                                    'object' &&
                                  material.incoming_transaction_material_lot
                                    .length > 0
                                "
                              >
                                <ul class="mb-0">
                                  <li
                                    v-for="(
                                      lot, index
                                    ) in material.incoming_transaction_material_lot"
                                    :key="index"
                                    class="mb-2"
                                  >
                                    <div>
                                      <span
                                        class="badge badge-secondary me-1"
                                        >{{ lot.lot }}</span
                                      >
                                      <small class="badge badge-light-primary"
                                        >{{
                                          $numberFormat(lot.quantity ?? 0)
                                        }}
                                        kg</small
                                      >
                                    </div>
                                    <div>
                                      <small class="text-muted"
                                        >Exp: {{ lot.expired_date }}</small
                                      >
                                    </div>
                                  </li>
                                </ul>
                              </template>
                              <template v-else>
                                <span>No lot found.</span>
                              </template>
                            </template>
                          </td>
                          <td class="text-end w-100px">
                            <div class="d-flex flex-column">
                              <button
                                :disabled="loading"
                                type="button"
                                class="btn btn-primary btn-sm"
                                @click="onProcess(material.uuid ?? '')"
                              >
                                Process
                              </button>

                              <button
                                :disabled="loading"
                                type="button"
                                class="btn btn-outline btn-outline-danger btn-sm mt-3"
                                @click="onReject()"
                              >
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </template>

              <tr v-if="incomingTransactions.length === 0 && !loading">
                <td colspan="6">No data.</td>
              </tr>

              <tr v-if="loading">
                <td colspan="6">Loading ...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import errorHandler from "@/services/ErrorService";
import type { IncomingTransactionProperties } from "@/services/incoming-transaction/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useRouter } from "vue-router";
import { useToolStore } from "@/services/tool/ToolService";
import { push } from "notivue";
import { QrcodeStream } from "vue3-qrcode-reader";

export default defineComponent({
  name: "receiving-document",
  components: { QrcodeStream },
  setup() {
    const router = useRouter();
    const toolStore = useToolStore();
    const incomingTransactionStore = useIncomingTransactionStore();
    const receivingTransaction = ref<ReceivingTransaction>({});
    const incomingTransactions = ref<IncomingTransactionProperties[]>([]);

    const loading = ref<boolean>(false);
    const scanTruck = ref<boolean>(false);
    const scanDoc = ref<boolean>(false);
    const scanQr = ref<boolean>(false);
    const showData = ref<boolean>(false);
    const showDetail = ref<boolean>(false);
    const truckNumber = ref<string>("");
    const docNumber = ref<string>("");
    const licensePlate = ref<string | File>("");

    const onCancel = () => {
      scanTruck.value = false;
      scanQr.value = false;
      scanDoc.value = false;
    };

    const onHandleFileUpload = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        licensePlate.value = target.files[0];

        loading.value = true;
        const formData = new FormData();
        formData.append("image", licensePlate.value);

        toolStore
          .readVehicleNumber(formData)
          .then((response) => {
            truckNumber.value = response.data.data;

            licensePlate.value = "";
            onCheckTruckNumber();
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      }
    };

    const onCheckTruckNumber = () => {
      if (truckNumber.value !== "") {
        loading.value = true;
        incomingTransactionStore
          .getTruckDelivery(truckNumber.value.toString())
          .then((response) => {
            showData.value = true;
            incomingTransactions.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      } else {
        showData.value = false;
        Swal.fire({
          title: "Truck Number is Empty",
          text: "Please scan the truck number or fill out the field to get the detail data.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      }
    };

    const onCheckDocNumber = () => {
      if (docNumber.value !== "") {
        loading.value = true;
        incomingTransactionStore
          .getDeliveryDocument(docNumber.value.toString())
          .then((response) => {
            showData.value = true;
            incomingTransactions.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      } else {
        showData.value = false;
        Swal.fire({
          title: "Document Number is Empty",
          text: "Please scan the document qr code or fill out the field to get the detail data.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      }
    };

    const onProcess = (uuid: string) => {
      Swal.fire({
        title: "Process Incoming Delivery",
        text: "By clicking the button, the data will be processed in the receiving.",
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
          doProcess(uuid);
        }
      });
    };

    const doProcess = (uuid: string) => {
      incomingTransactionStore
        .processIncomingTransaction(uuid)
        .then((response) => {
          receivingTransaction.value = response.data.data;
          router.push(`${receivingTransaction.value.material_number}`);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onDecode = (decodedString: string) => {
      docNumber.value = decodedString;
      onCheckDocNumber();
    };

    const onInit = (promise: Promise<void>) => {
      promise
        .then(() => {
          console.log("Camera initialized successfully.");
        })
        .catch((error) => {
          console.error("Camera initialization failed: ", error);
        });
    };

    const onError = (error: any) => {
      console.error("QR code reader error: ", error);
    };

    const onReject = () => {
      push.info({
        title: "Coming Soon",
        message: "Later security can reject incoming truck",
      });
    };

    return {
      loading,
      scanTruck,
      scanDoc,
      scanQr,
      showData,
      showDetail,
      truckNumber,
      docNumber,
      incomingTransactions,
      onCancel,
      onHandleFileUpload,
      onCheckTruckNumber,
      onCheckDocNumber,
      onProcess,
      onDecode,
      onInit,
      onError,
      onReject,
    };
  },
});
</script>
