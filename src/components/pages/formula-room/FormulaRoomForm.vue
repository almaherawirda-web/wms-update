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
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Factory
          </label>
          <div class="col-lg-9 fv-row">
            <GcsFactoryDropdown
              :default-value="String(form.factory)"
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
              v-if="form.factory"
              :default-value="form.production_area"
              :factory="String(form.factory)"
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
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Code
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="code"
              class="form-control"
              placeholder="Formula Room Code"
              v-model="form.code"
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
              type="text"
              name="name"
              class="form-control"
              placeholder="Formula Room Name"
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
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Max Pallet Capacity
          </label>
          <div class="col-lg-2 fv-row">
            <Field
              type="number"
              name="max_pallet_capacity"
              class="form-control"
              placeholder="0"
              v-model="form.max_pallet_capacity"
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
import GcsFactoryDropdown from "@/components/pages/integration/gcs/GcsFactoryDropdown.vue";
import GcsProductionAreaDropdown from "@/components/pages/integration/gcs/GcsProductionAreaDropdown.vue";
import { useFormulaRoomStore } from "@/services/formula-room/FormulaRoom";
import type { FormulaRoomForm } from "@/services/formula-room/type";

export default defineComponent({
  name: "formula-room-form",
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
    const formulaRoomStore = useFormulaRoomStore();
    const router = useRouter();
    const form = ref<FormulaRoomForm>({
      code: "",
      name: "",
      factory: "",
      production_area: "",
      max_pallet_capacity: 0,
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      formulaRoomStore
        .detailFormulaRoom(id.toString())
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      code: Yup.string().required().label("Formula Room Code"),
      name: Yup.string().required().label("Formula Room Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          code: form.value.code,
          name: form.value.name,
          max_pallet_capacity: form.value.max_pallet_capacity,
          factory: form.value.factory,
          production_area: form.value.production_area,
        };

        const action = id
          ? formulaRoomStore.updateFormulaRoom(id, submittedData)
          : formulaRoomStore.addFormulaRoom(submittedData);

        const msg = id
          ? `${form.value.name} has been updated.`
          : "New Formula Room has been added.";

        action
          .then(() => {
            push.success(msg);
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
      form.value.factory = value;
    };

    const onSetGcsProductionAreaValue = (value: string) => {
      form.value.production_area = value;
    };

    return {
      router,
      form,
      formValidator,
      submitBtn,
      submitForm,
      onSetGcsFactoryValue,
      onSetGcsProductionAreaValue,
    };
  },
});
</script>
