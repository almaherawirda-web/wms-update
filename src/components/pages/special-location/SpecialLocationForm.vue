<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="special-location-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <!-- Warehouse -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Warehouse
          </label>
          <div class="col-lg-9 fv-row">
            <select
              class="form-select"
              v-model="warehouseUuid"
              :disabled="!!dataId"
            >
              <option value="">-- Select Warehouse --</option>
              <option v-for="wh in warehouses" :key="wh.uuid" :value="wh.uuid">
                {{ wh.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Name -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Name
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Special location name"
              v-model="form.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <!-- Color -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Color</label>
          <div class="col-lg-9 fv-row d-flex align-items-center gap-3">
            <input
              tabindex="2"
              type="color"
              class="form-control form-control-color"
              v-model="form.color"
              style="width: 50px; height: 38px; padding: 2px"
            />
            <input
              tabindex="3"
              type="text"
              class="form-control"
              placeholder="#RRGGBB"
              v-model="form.color"
            />
          </div>
        </div>
      </div>

      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>
        <button
          tabindex="4"
          type="submit"
          ref="submitBtn"
          class="btn btn-primary"
          :disabled="!warehouseUuid"
        >
          <span class="indicator-label">Save</span>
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
import { defineComponent, ref, type PropType } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useRouter, useRoute } from "vue-router";
import { push } from "notivue";
import { useSpecialLocationStore } from "@/services/special-location/SpecialLocationService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { SpecialLocation } from "@/services/special-location/type";
import type { Warehouse } from "@/services/warehouse/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "special-location-form",
  components: { ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const specialLocationStore = useSpecialLocationStore();
    const warehouseStore = useWarehouseStore();
    const router = useRouter();
    const route = useRoute();

    const warehouses = ref<Warehouse[]>([]);
    const warehouseUuid = ref<string>((route.query.warehouse as string) ?? "");
    const form = ref<SpecialLocation>({ name: "", color: "#cccccc" });
    const submitBtn = ref<HTMLElement | null>(null);

    warehouseStore
      .fetchWarehouse(
        { q: "" },
        { page: 1, length: 100, sort: "asc", sortColumn: "id" }
      )
      .then((res) => {
        warehouses.value = res.data?.data?.records ?? [];
      })
      .catch((error) => errorHandler(error.response?.data?.message));

    if (props.dataId && warehouseUuid.value) {
      specialLocationStore
        .detailSpecialLocation(warehouseUuid.value, props.dataId.toString())
        .then((res) => {
          form.value = res.data?.data ?? form.value;
        })
        .catch((error) => errorHandler(error.response?.data?.message));
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Name"),
    });

    const submitForm = () => {
      if (!warehouseUuid.value) return;
      if (!submitBtn.value) return;

      submitBtn.value.setAttribute("data-kt-indicator", "on");

      const payload: SpecialLocation = {
        name: form.value.name,
        color: form.value.color || null,
      };

      const action = props.dataId
        ? specialLocationStore.updateSpecialLocation(
            warehouseUuid.value,
            props.dataId.toString(),
            payload
          )
        : specialLocationStore.addSpecialLocation(warehouseUuid.value, payload);

      const successMsg = props.dataId
        ? `${form.value.name} has been updated.`
        : "New special location has been added.";

      action
        .then(() => {
          push.success(successMsg);
          router.go(-1);
        })
        .catch((error) => errorHandler(error.response?.data?.message))
        .finally(() => submitBtn.value?.removeAttribute("data-kt-indicator"));
    };

    return {
      router,
      warehouses,
      warehouseUuid,
      form,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
