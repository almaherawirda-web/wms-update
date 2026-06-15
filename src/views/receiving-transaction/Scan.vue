<template>
  <div class="mb-5 mb-xl-8">
    <template v-if="scanTruck || scanQr || scanDoc">
      <div v-if="scanTruck" class="card">
        <div class="card-body">
          <!-- Scanner -->
          <div v-if="!showData">
            <div class="row">
              <label class="col-12 fw-semibold text-muted mb-3"
                >Browse or Take a Picture to scan the Truck Number</label
              >
              <div class="col-12">
                <input
                  type="file"
                  class="form-control"
                  @change="onHandleFileUpload"
                />
              </div>
            </div>

            <div class="my-10 text-center">
              <span class="text-muted">or</span>
            </div>

            <div class="row mt-3">
              <label class="col-12 fw-semibold text-muted mb-3">
                Type the Truck Number
                <strong class="text-dark">(format: AA-1234-XYZ)</strong>
              </label>
              <div class="col-12 mb-5 d-flex align-items-center">
                <input type="text" class="form-control" v-model="truckNumber" />
              </div>
              <div class="col-12">
                <div class="d-flex gap-2">
                  <button
                    :disabled="loading"
                    type="button"
                    class="btn btn-primary"
                    @click="onCheckTruckNumber"
                  >
                    {{ loading ? "Please wait..." : "Check" }}
                    <div
                      v-if="loading"
                      class="spinner-border spinner-border-sm"
                    />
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

          <!-- Show incoming truck -->
          <div v-if="showData && !showDetail">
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
                                  material.purchase_order_material
                                    .purchase_order.number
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
                              <small class="d-block text-muted"
                                >Quantity:</small
                              >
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

      <div v-if="scanDoc" class="card">
        <div class="card-body">
          <!-- Scanner -->
          <div v-if="!showData">
            <div>
              <qrcode-stream
                @decode="onDecode"
                @init="onInit"
                @error="onError"
              />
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
                    <div
                      v-if="loading"
                      class="spinner-border spinner-border-sm"
                    />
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

          <!-- Show incoming truck -->
          <div v-if="showData && !showDetail">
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
                                  material.purchase_order_material
                                    .purchase_order.number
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
                              <small class="d-block text-muted"
                                >Quantity:</small
                              >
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

      <div v-if="scanQr"></div>
    </template>
    <div v-else class="row">
      <div class="col-6 col-md-4 mb-5 mb-md-0">
        <div class="card">
          <div class="card-body">
            <div class="d-flex flex-column align-items-center">
              <KTIcon icon-name="truck" icon-class="fs-5tx py-5" />

              <h2>Scan Incoming Truck</h2>
              <span class="text-muted">
                Point the camera at the license plate
              </span>

              <button
                type="button"
                class="btn btn-warning mt-10"
                @click="scanTruck = true"
              >
                Scan Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-6 col-md-4 mb-5 mb-md-0">
        <div class="card">
          <div class="card-body">
            <div class="d-flex flex-column align-items-center">
              <KTIcon icon-name="document" icon-class="fs-5tx py-5" />

              <h2>Scan Incoming Document</h2>
              <span class="text-muted">
                Point the camera on the document QR Code
              </span>

              <button
                type="button"
                class="btn btn-info mt-10"
                @click="scanDoc = true"
              >
                Scan Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-4">
        <div class="card">
          <div class="card-body">
            <div class="d-flex flex-column align-items-center">
              <KTIcon icon-name="scan-barcode" icon-class="fs-5tx py-5" />

              <h2>Scan Document QR Code</h2>
              <span class="text-muted"
                >Point the camera at qr code document</span
              >

              <button
                type="button"
                class="btn btn-primary mt-10"
                @click="scanQr = true"
              >
                Scan Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import errorHandler from "@/services/ErrorService";
import { useToolStore } from "@/services/tool/ToolService";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransactionProperties } from "@/services/incoming-transaction/type";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useRouter } from "vue-router";
import { QrcodeStream } from "vue3-qrcode-reader";

export default defineComponent({
  name: "receiving-transaction-scan",
  components: { KTIcon, QrcodeStream },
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
          router.push(
            `transaction/${receivingTransaction.value.material_number}`
          );
          onCancel();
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
    };
  },
});
</script>
