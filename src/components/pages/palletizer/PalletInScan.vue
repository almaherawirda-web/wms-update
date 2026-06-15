<template>
  <div class="card">
    <div class="card-body">
      <!-- Scan the pallet -->
      <template v-if="!palletId">
        <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
          <div class="col-12 col-md-8">
            <div>
              <qrcode-stream
                @decode="onDecode"
                @init="onInit"
                @error="onError"
              />
            </div>
            <div class="row mt-3">
              <div class="col-10">
                <input type="text" class="form-control" v-model="palletId" />
              </div>
              <div class="col-2">
                <button
                  type="button"
                  class="btn btn-primary"
                  @click="onCheckPallet"
                >
                  Check
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Pallet Information -->
      <template v-else>
        <div class="row">
          <div class="col-12 mb-3">
            <h1>Pallet Information</h1>
          </div>
          <div class="col-12 col-md-6">
            <table class="table table-bordered">
              <tbody>
                <tr>
                  <td class="bg-light-primary w-200px">Pallet Number</td>
                  <td>FG-P0415</td>
                </tr>
                <tr>
                  <td class="bg-light-primary w-200px">Total Carton</td>
                  <td>0</td>
                </tr>
                <tr>
                  <td class="bg-light-primary w-200px">Total Pack</td>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="col-12 col-md-6">
            <table class="table table-bordered">
              <tbody>
                <tr>
                  <td class="bg-light-primary w-200px">Production Number</td>
                  <td>UHT115CCI322W05002</td>
                </tr>
                <tr>
                  <td class="bg-light-primary w-200px">SKU</td>
                  <td>UHT115C</td>
                </tr>
                <tr>
                  <td class="bg-light-primary w-200px">Line</td>
                  <td>Line 3</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="col-12 my-3">
            <h1>Carton List</h1>
          </div>
          <div class="col-12">
            <table class="table table-bordered">
              <thead>
                <tr class="bg-light-primary">
                  <th class="w-50px">No.</th>
                  <th>Carton Number</th>
                  <th>Production Time</th>
                  <th>Expired Date</th>
                  <th>Quantity Pack</th>
                  <th>Product ID</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colspan="6">No data.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="col-12 my-3">
            <h1>Distribution</h1>
          </div>
          <div class="col-12">
            <table class="table table-bordered">
              <thead>
                <tr class="bg-light-primary">
                  <th class="text-center w-50px">No.</th>
                  <th>Warehouse</th>
                  <th class="text-center w-150px">Capacity</th>
                  <th class="text-center w-150px">Available</th>
                  <th class="w-200px"></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="text-center align-middle">1</td>
                  <td class="align-middle">FG Warehouse - 01</td>
                  <td class="text-center align-middle">
                    {{ $numberFormat(5000) }}
                  </td>
                  <td class="text-center align-middle text-success">
                    {{ $numberFormat(3700) }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-secondary btn-sm"
                      @click="onOpenWarehouseRackModal"
                    >
                      Choose
                    </button>
                  </td>
                </tr>
                <tr>
                  <td class="text-center align-middle">2</td>
                  <td class="align-middle">FG Warehouse - 02</td>
                  <td class="text-center align-middle">
                    {{ $numberFormat(3000) }}
                  </td>
                  <td class="text-center align-middle text-success">
                    {{ $numberFormat(3000) }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-secondary btn-sm"
                      @click="onOpenWarehouseRackModal"
                    >
                      Choose
                    </button>
                  </td>
                </tr>
                <tr>
                  <td class="text-center align-middle">3</td>
                  <td class="align-middle">FG Warehouse - 03</td>
                  <td class="text-center align-middle">
                    {{ $numberFormat(3000) }}
                  </td>
                  <td class="text-center align-middle text-success">
                    {{ $numberFormat(500) }}
                  </td>
                  <td class="text-center">
                    <button
                      class="btn btn-secondary btn-sm"
                      @click="onOpenWarehouseRackModal"
                    >
                      Choose
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </div>
  </div>

  <FinishedGoodsWarehouseRackModal
    :show="showWarehouseRackModal"
    :selected-location="selectedLocation"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import { QrcodeStream } from "vue3-qrcode-reader";
import Swal from "sweetalert2/dist/sweetalert2.js";
import FinishedGoodsWarehouseRackModal from "@/components/modals/FinishedGoodsWarehouseRack.vue";

export default defineComponent({
  name: "palletizer-pallet-in-scan",
  components: {
    FinishedGoodsWarehouseRackModal,
    QrcodeStream,
  },
  setup() {
    const result = ref<string | null>(null);
    const palletId = ref<string>("8b56565c-cb25-44b8-86fc-9a6d486b2010");
    // const palletId = ref<string>("");
    const showWarehouseRackModal = ref<boolean>(false);
    const selectedLocation = ref<string>("");

    const onDecode = (decodedString: string) => {
      result.value = decodedString;
      palletId.value = decodedString;
      onCheckPallet();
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

    const onCheckPallet = () => {
      if (palletId.value === "") {
        Swal.fire({
          title: "Pallet ID is Empty",
          text: "Please scan the pallet ID QR Code or fill out the field to process the input.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      }
    };

    const onOpenWarehouseRackModal = () => {
      showWarehouseRackModal.value = true;
    };

    const onCloseModal = () => {
      showWarehouseRackModal.value = false;
    };

    return {
      getAssetPath,
      result,
      palletId,
      showWarehouseRackModal,
      selectedLocation,
      onDecode,
      onInit,
      onError,
      onCheckPallet,
      onOpenWarehouseRackModal,
      onCloseModal,
    };
  },
});
</script>
