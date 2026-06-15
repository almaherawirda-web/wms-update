<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="temperature-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="temperature-name-form"
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Temperature name"
              v-model="temperature.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <label class="col-lg-4 col-form-label fw-semibold fs-6"
            >Description</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="temperature-description-form"
              tabindex="2"
              type="text"
              name="description"
              class="form-control"
              placeholder="Description"
              v-model="temperature.description"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="description" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="temperature-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="temperature-btn-submit-form"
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
import type { Temperature } from "@/services/temperature/type";
import { useTemperatureStore } from "@/services/temperature/TemperatureService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "temperature-form",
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
    const temperatureStore = useTemperatureStore();
    const router = useRouter();
    const temperature = ref<Temperature>({
      name: "",
      description: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      temperatureStore
        .detailTemperature(id.toString())
        .then((response) => {
          temperature.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Temperature Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: temperature.value.name,
          description: temperature.value.description,
        };

        const temperatureAction = id
          ? temperatureStore.updateTemperature(id, submittedData)
          : temperatureStore.addTemperature(submittedData);

        const temperatureSuccessMsg = id
          ? `${temperature.value.name} has been updated.`
          : "New Temperature has been added.";

        temperatureAction
          .then(() => {
            push.success(temperatureSuccessMsg);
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
      temperature,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
