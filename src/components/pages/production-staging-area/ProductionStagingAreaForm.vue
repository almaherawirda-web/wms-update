<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="psa-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Factory
          </label>
          <div class="col-lg-9 fv-row">
            <GcsFactoryDropdown
              :default-value="String(productionStagingArea.factory)"
              @set-gcs-factory-value="onSetGcsFactoryValue"
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Production Area
          </label>
          <div class="col-lg-9 fv-row">
            <GcsProductionAreaDropdown
              v-if="productionStagingArea.factory"
              :default-value="productionStagingArea.production_area"
              :factory="String(productionStagingArea.factory)"
              @set-gcs-production-area-value="onSetGcsProductionAreaValue"
            />
            <input
              v-else
              type="text"
              class="form-control"
              placeholder="Select Factory First"
              disabled
            />
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Code</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="code"
              class="form-control"
              placeholder="PSA code"
              v-model="productionStagingArea.code"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="code" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="name"
              class="form-control"
              placeholder="PSA name"
              v-model="productionStagingArea.name"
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
            >Max Pallet Capacity</label
          >
          <div class="col-lg-2 fv-row">
            <Field
              type="number"
              name="max_pallet_capacity"
              class="form-control"
              placeholder="0"
              v-model="productionStagingArea.max_pallet_capacity"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="max_pallet_capacity" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="psa-btn-cancel-form"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="psa-btn-submit-form"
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
import type { ProductionStagingArea } from "@/services/production-staging-area/type";
import { useProductionStagingAreaStore } from "@/services/production-staging-area/ProductionStagingArea";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import GcsFactoryDropdown from "@/components/pages/integration/gcs/GcsFactoryDropdown.vue";
import GcsProductionAreaDropdown from "@/components/pages/integration/gcs/GcsProductionAreaDropdown.vue";

export default defineComponent({
  name: "production-staging-area-form",
  components: {
    GcsProductionAreaDropdown,
    GcsFactoryDropdown,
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
    const productionStagingAreaStore = useProductionStagingAreaStore();
    const router = useRouter();
    const productionStagingArea = ref<ProductionStagingArea>({
      code: "",
      name: "",
      factory: "",
      production_area: "",
      max_pallet_capacity: 0,
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      productionStagingAreaStore
        .detailPsa(id.toString())
        .then((response) => {
          productionStagingArea.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      code: Yup.string().required().label("PSA Code"),
      name: Yup.string().required().label("PSA Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          code: productionStagingArea.value.code,
          name: productionStagingArea.value.name,
          max_pallet_capacity: productionStagingArea.value.max_pallet_capacity,
          factory: productionStagingArea.value.factory,
          production_area: productionStagingArea.value.production_area,
        };

        const productionStagingAreaAction = id
          ? productionStagingAreaStore.updatePsa(id, submittedData)
          : productionStagingAreaStore.addPsa(submittedData);

        const productionStagingAreaSuccessMsg = id
          ? `${productionStagingArea.value.name} has been updated.`
          : "New PSA has been added.";

        productionStagingAreaAction
          .then(() => {
            push.success(productionStagingAreaSuccessMsg);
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

    const onSetGcsFactoryValue = (value: string) => {
      productionStagingArea.value.factory = value;
    };

    const onSetGcsProductionAreaValue = (value: string) => {
      productionStagingArea.value.production_area = value;
    };

    return {
      router,
      productionStagingArea,
      formValidator,
      submitBtn,
      submitForm,
      onSetGcsFactoryValue,
      onSetGcsProductionAreaValue,
    };
  },
});
</script>
