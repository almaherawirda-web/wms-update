<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-5">
      <div class="card-title align-items-start flex-column">
        <h3 class="fw-bold m-0">{{ formEvent }}</h3>
      </div>
    </div>

    <VForm
      id="material-specification-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              id="material-specification-name-form"
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Specification Name"
              v-model="materialSpecification.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Operation</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="operation" tabindex="2" v-slot="{ field }">
              <Multiselect
                v-model="operationList.value"
                :options="operationList.options"
                :canClear="false"
                placeholder="Select Operation"
                @input="field.onChange"
                @blur="field.onBlur"
              ></Multiselect>
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="operation" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Unit</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              id="material-specification-unit-form"
              tabindex="3"
              type="text"
              name="unit"
              class="form-control"
              placeholder="Unit"
              v-model="materialSpecification.unit"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="unit" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Value</label>
          <div class="col-lg-9 fv-row">
            <Field name="value_min" tabindex="4">
              <InputNumber
                v-model="materialSpecification.value_min"
                inputId="minmaxfraction"
                :minFractionDigits="2"
                :maxFractionDigits="5"
                fluid
                inputClass="form-control"
              />
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="value_min" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6"
            >Need value compared?</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="value_min" tabindex="5">
              <div class="form-check form-check-custom form-check-solid pt-3">
                <input class="form-check-input" type="checkbox" />
              </div>
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="value_min" />
              </div>
            </div>
          </div>
        </div>

        <!--
        <div v-if="materialSpecification.value_compared" class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6"
            >Value Max</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="value_max" tabindex="4">
              <InputNumber
                v-model="materialSpecification.value_max"
                inputId="minmaxfraction"
                :minFractionDigits="2"
                :maxFractionDigits="5"
                fluid
                inputClass="form-control"
              />
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="value_max" />
              </div>
            </div>
          </div>
        </div>
        -->
      </div>
      <div class="card-footer d-flex justify-content-end py-6 px-9">
        <a
          href="#"
          id="material-specification-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="material-specification-btn-submit-form"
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
import { defineComponent, type PropType, ref, watchEffect } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { MaterialSpecification } from "@/services/material-specification/type";
import { useMaterialSpecificationStore } from "@/services/material-specification/MaterialSpecificationService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import InputNumber from "primevue/inputnumber";
import type { DropdownListType } from "@/services/TypeService";

export default defineComponent({
  name: "material-specification-form",
  components: { ErrorMessage, Field, VForm, Multiselect, InputNumber },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    formEvent: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const materialSpecificationStore = useMaterialSpecificationStore();
    const router = useRouter();
    const materialSpecification = ref<MaterialSpecification>({
      name: "",
      operation: "",
      value_min: 0.0,
      value_max: 0.0,
      unit: "",
      // value_compared: false,
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    const operationList = ref<DropdownListType>({
      value: "",
      options: [],
    });

    function getOperation() {
      materialSpecificationStore
        .getOperation()
        .then((response) => {
          operationList.value.options = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    // fetch existing data
    if (id) {
      materialSpecificationStore
        .detailMaterialSpecification(id.toString())
        .then((response) => {
          watchEffect(getOperation);

          const result = response.data.data;
          materialSpecification.value = result;

          operationList.value.value = result?.operation;
          materialSpecification.value.operation = result?.operation;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(getOperation);
    }

    const formValidator = Yup.object().shape({
      operation: Yup.string().when("id", {
        is: (id) => !id && !operationList.value.value,
        then: (schema) => schema.required().label("Operation"),
        otherwise: (schema) => schema,
      }),
      name: Yup.string().required().label("Specification Name"),
      unit: Yup.string().required().label("Unit"),
      value_max: Yup.string().when(
        "materialSpecification.value.value_compared",
        {
          is: (id) => id,
          then: (schema) => schema.required().label("Value Max"),
          otherwise: (schema) => schema,
        }
      ),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const minVal = (
          Math.round((materialSpecification.value.value_min ?? 0) * 100) / 100
        ).toFixed(2);
        // const maxVal = materialSpecification.value.value_compared
        //   ? (
        //       Math.round((materialSpecification.value.value_max ?? 0) * 100) /
        //       100
        //     ).toFixed(2)
        //   : null;
        const maxVal = 0;

        const submittedData = {
          name: materialSpecification.value.name,
          operation: operationList.value.value,
          value_min: Number(minVal),
          value_max: Number(maxVal),
          unit: materialSpecification.value.unit,
        };

        const materialSpecificationAction = id
          ? materialSpecificationStore.updateMaterialSpecification(
              id,
              submittedData
            )
          : materialSpecificationStore.addMaterialSpecification(submittedData);

        const materialSpecificationSuccessMsg = id
          ? `${materialSpecification.value.name} has been updated.`
          : "New Specification has been added.";

        materialSpecificationAction
          .then(() => {
            push.success(materialSpecificationSuccessMsg);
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
      materialSpecification,
      formValidator,
      submitBtn,
      submitForm,
      operationList,
    };
  },
});
</script>
