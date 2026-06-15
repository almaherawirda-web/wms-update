<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
    <template v-if="showForm">
      <div class="col-12 col-md-8">
        <div>
          <qrcode-stream @decode="onDecode" @init="onInit" @error="onError" />
        </div>
        <div class="row mt-3">
          <div class="col-10">
            <input type="text" class="form-control" v-model="palletNumber" />
          </div>
          <div class="col-2">
            <button
              type="button"
              class="btn btn-primary"
              @click="onCheckPalletNumber"
            >
              Check
            </button>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="col-12 col-md-8">
        <div class="card">
          <div class="card-body">
            <table class="table table-bordered">
              <tbody>
                <tr>
                  <td class="w-25">Pallet Number</td>
                  <td>{{ deliveryOrderDetail.pallet_number ?? "" }}</td>
                </tr>
                <tr>
                  <td class="w-25">Raw Material Number</td>
                  <td>{{ deliveryOrderDetail.raw_material_number ?? "" }}</td>
                </tr>
                <tr>
                  <td class="w-25">Delivery Order</td>
                  <td>
                    {{
                      typeof deliveryOrderDetail.info === "object" &&
                      deliveryOrderDetail.info.production_order_number
                        ? deliveryOrderDetail.info.production_order_number
                        : ""
                    }}
                  </td>
                </tr>
                <tr>
                  <td class="w-25">Raw Material Number</td>
                  <td>
                    {{
                      typeof deliveryOrderDetail.info === "object" &&
                      deliveryOrderDetail.info.delivery_order_number
                        ? deliveryOrderDetail.info.delivery_order_number
                        : ""
                    }}
                  </td>
                </tr>
              </tbody>
            </table>

            <div class="d-flex flex-column">
              <button
                :disabled="loading"
                class="btn btn-primary"
                @click="onConfirmArrival"
              >
                {{ loading ? "Please wait..." : "Confirm" }}
                <div v-if="loading" class="spinner-border spinner-border-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { QrcodeStream } from "vue3-qrcode-reader";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type { DeliveryOrderItemDetail } from "@/services/delivery-order/type";
import { useDeliveryOrderStore } from "@/services/delivery-order/DeliveryOrderService";
import errorHandler from "@/services/ErrorService";
import { useRoute, useRouter } from "vue-router";

export default defineComponent({
  name: "delivery-order-list-receive",
  components: {
    QrcodeStream,
  },
  setup() {
    const loading = ref<boolean>(false);
    const result = ref<string | null>(null);
    const palletNumber = ref("");
    const showForm = ref<boolean>(true);
    const deliveryOrderStore = useDeliveryOrderStore();
    const deliveryOrderDetail = ref<DeliveryOrderItemDetail>({});
    const router = useRouter();
    const route = useRoute();

    const onDecode = (decodedString: string) => {
      result.value = decodedString;
      palletNumber.value = decodedString;
      onCheckPalletNumber();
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

    const onCheckPalletNumber = () => {
      if (
        route.query &&
        route.query.pallet &&
        String(route.query.pallet) === palletNumber.value
      ) {
        onCheckMaterial();
      } else {
        push.error("The pallet number is not match!");
      }
    };

    const onCheckMaterial = () => {
      if (palletNumber.value !== "") {
        getDetailOrderByPallet();
      } else {
        Swal.fire({
          title: "Pallet Number is Empty",
          text: "Please scan the Pallet QR Code or fill out the field to process the input.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      }
    };

    const getDetailOrderByPallet = () => {
      deliveryOrderStore
        .getDetailOrderByPallet(palletNumber.value)
        .then((response) => {
          deliveryOrderDetail.value = response.data.data;
          showForm.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onConfirmArrival = () => {
      Swal.fire({
        title: "Confirm Order",
        text: "Are you sure want to finish the order?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Finish!",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          doFinish();
        }
      });
    };

    const doFinish = () => {
      deliveryOrderStore
        .finishOrder(palletNumber.value)
        .then(() => {
          push.success("Order successfully confirmed");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    return {
      onDecode,
      onInit,
      onError,
      palletNumber,
      onCheckMaterial,
      showForm,
      deliveryOrderDetail,
      onConfirmArrival,
      loading,
      onCheckPalletNumber,
    };
  },
});
</script>
