<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10 justify-content-center">
    <!-- Scanner -->
    <div class="col-12 col-md-8">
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
          <input
            type="text"
            class="form-control"
            v-model="truckNumber"
            :disabled="loading"
          />
        </div>
        <div class="col-12">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-primary"
            @click="onCheckTruckNumber"
          >
            {{ loading ? "Please wait..." : "Check" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import errorHandler from "@/services/ErrorService";
import { useRouter } from "vue-router";
import { useToolStore } from "@/services/tool/ToolService";

export default defineComponent({
  name: "dispatch-input-truck",
  setup() {
    const router = useRouter();
    const truckNumber = ref<string>("");
    const loading = ref<boolean>(false);
    const dispatchOrderStore = useDispatchOrderStore();
    const licensePlate = ref<string | File>("");
    const toolStore = useToolStore();

    const onCheckTruckNumber = () => {
      if (truckNumber.value === "") {
        Swal.fire({
          title: "Truck Number is Empty",
          text: "Please scan the truck number or fill out the field to get the detail data.",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-primary",
          },
        });
      } else {
        loading.value = true;
        dispatchOrderStore
          .getDetailByTruck(truckNumber.value.toString())
          .then((response) => {
            router.push(`${response.data.data.dispatch_number}`);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      }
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

    return {
      truckNumber,
      loading,
      onHandleFileUpload,
      onCheckTruckNumber,
    };
  },
});
</script>
