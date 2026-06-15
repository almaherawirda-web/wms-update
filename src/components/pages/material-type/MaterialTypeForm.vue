<template>
  <div :class="widgetClasses" class="card">
    <VForm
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
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Material type name"
              v-model="form.name"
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
            >Code</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              tabindex="2"
              type="text"
              name="code"
              class="form-control"
              placeholder="Code"
              v-model="form.code"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="code" />
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Used In</label
          >
          <div class="col-lg-9 fv-row">
            <div class="d-flex gap-3">
              <label class="form-check form-check-custom form-check-solid">
                <input
                  class="form-check-input"
                  id="radio1"
                  type="radio"
                  v-model="form.used_in"
                  value="1"
                />
                <span class="form-check-label" for="radio1"> Pallet </span>
              </label>

              <label class="form-check form-check-custom form-check-solid">
                <input
                  class="form-check-input"
                  id="radio2"
                  type="radio"
                  v-model="form.used_in"
                  value="2"
                />
                <span class="form-check-label" for="radio2"> Non Pallet </span>
              </label>

              <label class="form-check form-check-custom form-check-solid">
                <input
                  class="form-check-input"
                  id="radio3"
                  type="radio"
                  v-model="form.used_in"
                  value="3"
                />
                <span class="form-check-label" for="radio3"> All </span>
              </label>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          tabindex="4"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          tabindex="3"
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
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useMaterialTypeStore } from "@/services/material-type/MaterialTypeService";
import type { MaterialTypeForm } from "@/services/material-type/type";

export default defineComponent({
  name: "material-type-form",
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
    const materialTypeStore = useMaterialTypeStore();
    const router = useRouter();
    const form = ref<MaterialTypeForm>({
      name: "",
      code: "",
      used_in: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      materialTypeStore
        .detailMaterialType(id.toString())
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Type Name"),
      code: Yup.string().required().label("Code"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: form.value.name,
          code: form.value.code,
          used_in: form.value.used_in,
        };

        const action = id
          ? materialTypeStore.updateMaterialType(id, submittedData)
          : materialTypeStore.addMaterialType(submittedData);

        const successMsg = id
          ? `${form.value.name} has been updated.`
          : "New Type has been added.";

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
      form,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
