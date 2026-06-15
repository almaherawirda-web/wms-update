<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="name"
              class="form-control"
              placeholder="Type name"
              v-model="vehicle.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Cargo Type
          </label>
          <div class="col-lg-9 fv-row">
            <CargoTypeDropdown
              @set-cargo-type-value="onSetCargoTypeValue"
              :default-value="vehicle.cargo_type_id"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Description
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="description"
              class="form-control"
              placeholder="Description"
              v-model="vehicle.description"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Capacity Weight (kg)
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="number"
              name="capacity_weight"
              class="form-control"
              placeholder="0"
              v-model="vehicle.capacity_weight"
              v-maska="'#########'"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Capacity Volume (m3)
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="number"
              name="capacity_volume"
              class="form-control"
              placeholder="0"
              v-model="vehicle.capacity_volume"
              v-maska="'#########'"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Axle Config
          </label>
          <div class="col-lg-9 fv-row">
            <select
              class="form-control"
              name="axle_config"
              v-model="vehicle.axle_config"
            >
              <option value="4x2">4x2</option>
              <option value="6x2">6x2</option>
              <option value="6x4">6x4</option>
              <option value="8x4">8x4</option>
            </select>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button type="submit" ref="submitBtn" class="btn btn-primary">
          <span class="indicator-label"> Save </span>
          <span class="indicator-progress">
            Please wait...
            <span
              class="spinner-border spinner-border-sm align-middle ms-2"
            ></span>
          </span>
        </button>
      </div>
    </VForm>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useTransportVehicleStore } from "@/services/transport-vehicle/TransportVehicleService";
import type { TransportVehicleForm } from "@/services/transport-vehicle/type";
import CargoTypeDropdown from "@/components/pages/cargo-type/CargoTypeDropdown.vue";

export default defineComponent({
  name: "transport-vehicle-form",
  components: { CargoTypeDropdown, ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const transportVehicleStore = useTransportVehicleStore();
    const router = useRouter();
    const vehicle = ref<TransportVehicleForm>({
      cargo_type_id: "",
      name: "",
      description: "",
      capacity_weight: 0,
      capacity_volume: 0,
      axle_config: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      transportVehicleStore
        .detailTransportVehicle(id.toString())
        .then((response) => {
          vehicle.value = response.data.data;
          vehicle.value.cargo_type_id = response.data.data.cargo_type?.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Vehicle Name"),
    });

    const onSetCargoTypeValue = (val) => {
      vehicle.value.cargo_type_id = val;
    };

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        if (!vehicle.value.cargo_type_id) {
          push.warning("Please select the cargo type first!");
          return;
        }

        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          cargo_type_id: vehicle.value.cargo_type_id,
          name: vehicle.value.name,
          description: vehicle.value.description,
          capacity_weight: vehicle.value.capacity_weight,
          capacity_volume: vehicle.value.capacity_volume,
          axle_config: vehicle.value.axle_config,
        };

        const action = id
          ? transportVehicleStore.updateTransportVehicle(id, submittedData)
          : transportVehicleStore.addTransportVehicle(submittedData);

        const successMsg = id
          ? `${vehicle.value.name} has been updated.`
          : "New Vehicle has been added.";

        action
          .then(() => {
            push.success(successMsg);
            router.go(-1);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
          });
      }
    };

    return {
      router,
      vehicle,
      formValidator,
      submitBtn,
      onSubmitForm,
      onSetCargoTypeValue,
    };
  },
});
</script>
