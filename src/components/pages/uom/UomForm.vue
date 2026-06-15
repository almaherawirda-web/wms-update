<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="uom-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Entity</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="uom-entity-form"
              tabindex="1"
              type="text"
              name="entity"
              class="form-control"
              placeholder="Entity name"
              v-model="uom.entity"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="entity" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Base Unit Name</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="uom-base-unit-name-form"
              tabindex="2"
              type="text"
              name="base_unit_name"
              class="form-control"
              placeholder="Base unit name"
              v-model="uom.base_unit_name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="base_unit_name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Abbreviation</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="uom-abbreviation-form"
              tabindex="3"
              type="text"
              name="abbreviation"
              class="form-control"
              placeholder="Abbreviation name"
              v-model="uom.abbreviation"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="abbreviation" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="uom-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="uom-btn-submit-form"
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
import type { Uom } from "@/services/uom/type";
import { useUomStore } from "@/services/uom/UomService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "uom-form",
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
    const uomStore = useUomStore();
    const router = useRouter();
    const uom = ref<Uom>({
      entity: "",
      base_unit_name: "",
      abbreviation: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      uomStore
        .detailUom(id.toString())
        .then((response) => {
          uom.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      entity: Yup.string().required().label("Entity"),
      base_unit_name: Yup.string().required().label("Base Unit Name"),
      abbreviation: Yup.string().required().label("Abbreviation"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          entity: uom.value.entity,
          base_unit_name: uom.value.base_unit_name,
          abbreviation: uom.value.abbreviation,
        };

        const uomAction = id
          ? uomStore.updateUom(id, submittedData)
          : uomStore.addUom(submittedData);

        const uomSuccessMsg = id
          ? `${uom.value.entity} has been updated.`
          : "New Unit of Measurement has been added.";

        uomAction
          .then(() => {
            push.success(uomSuccessMsg);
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
      uom,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
