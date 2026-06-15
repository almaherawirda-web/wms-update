<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="warehouse-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Code
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              id="warehouse-name-form"
              tabindex="1"
              type="text"
              name="code"
              class="form-control"
              placeholder="Warehouse code"
              v-model="warehouse.code"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="code" />
              </div>
            </div>
          </div>
        </div>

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
              placeholder="Warehouse name"
              v-model="warehouse.name"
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
            Factory
          </label>
          <div class="col-lg-9 fv-row">
            <FactoryDropdown @set-factory-value="onSetFactoryValue" />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Type
          </label>
          <div class="col-lg-9 fv-row">
            <WarehouseTypeDropdown
              @set-warehouse-type-value="onSetWarehouseTypeValue"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Grade </label>
          <div class="col-lg-9 fv-row">
            <WarehouseGradeDropdown
              @set-warehouse-grade-value="onSetWarehouseGradeValue"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Contact Person
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="contact_person"
              class="form-control"
              placeholder="Contact person"
              v-model="warehouse.contact_person"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">
            Contact Number
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="contact_number"
              class="form-control"
              placeholder="0123xxxx"
              v-model="warehouse.contact_number"
            />
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="warehouse-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="warehouse-btn-submit-form"
          tabindex="4"
          type="submit"
          ref="submitBtn"
          class="btn btn-primary"
        >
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
import type { Warehouse } from "@/services/warehouse/type";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";
import WarehouseTypeDropdown from "@/components/pages/warehouse-type/WarehouseTypeDropdown.vue";
import WarehouseGradeDropdown from "@/components/pages/warehouse-grade/WarehouseGradeDropdown.vue";

export default defineComponent({
  name: "warehouse-form",
  components: {
    WarehouseGradeDropdown,
    WarehouseTypeDropdown,
    FactoryDropdown,
    ErrorMessage,
    Field,
    VForm,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();
    const router = useRouter();
    const warehouse = ref<Warehouse>({
      code: "",
      name: "",
      factory: "",
      type: "",
      grade: "",
      area: "",
      location: "",
      capacity: "",
      capacity_uom: "",
      contact_person: "",
      contact_number: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      warehouseStore
        .detailWarehouse(id.toString())
        .then((response) => {
          warehouse.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      code: Yup.string().required().label("Warehouse Code"),
      name: Yup.string().required().label("Warehouse Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          code: warehouse.value.code,
          name: warehouse.value.name,
          factory_id: String(warehouse.value.factory),
          type_id: String(warehouse.value.type),
          grade_id: String(warehouse.value.grade),
          area: warehouse.value.area,
          location: warehouse.value.location,
          capacity: warehouse.value.capacity,
          capacity_uom: warehouse.value.capacity_uom,
          contact_person: warehouse.value.contact_person,
          contact_number: warehouse.value.contact_number,
        };

        const warehouseAction = id
          ? warehouseStore.updateWarehouse(id, submittedData)
          : warehouseStore.addWarehouse(submittedData);

        const warehouseSuccessMsg = id
          ? `${warehouse.value.name} has been updated.`
          : "New Warehouse has been added.";

        warehouseAction
          .then(() => {
            push.success(warehouseSuccessMsg);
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

    const onSetFactoryValue = (val) => {
      warehouse.value.factory = val;
    };

    const onSetWarehouseTypeValue = (val) => {
      warehouse.value.type = val;
    };

    const onSetWarehouseGradeValue = (val) => {
      warehouse.value.grade = val;
    };

    return {
      router,
      warehouse,
      formValidator,
      submitBtn,
      onSubmitForm,
      onSetFactoryValue,
      onSetWarehouseTypeValue,
      onSetWarehouseGradeValue,
    };
  },
});
</script>
