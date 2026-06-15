<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="company-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmit()"
    >
      <div class="card-body p-9">
        <div class="row">
          <div class="col-12 mb-5">
            <div class="row">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6">
                App Name
              </label>
              <div class="col-lg-9 fv-row">
                <Field
                  type="text"
                  name="app_name"
                  class="form-control"
                  placeholder="App name"
                  v-model="form.app_name"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="app_name" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-12">
            <div class="row">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6">
                App Description
              </label>
              <div class="col-lg-9 fv-row">
                <Field
                  type="text"
                  name="app_description"
                  class="form-control"
                  placeholder="App description"
                  v-model="form.app_description"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="app_description" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button type="submit" ref="submitBtn" class="btn btn-primary">
          <span class="indicator-label"> Update </span>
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
import { defineComponent, onMounted, ref } from "vue";
import { useWebSettingStore } from "@/services/web-setting/WebSettingService";
import type { WebSettingForm } from "@/services/web-setting/type";
import errorHandler from "@/services/ErrorService";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { push } from "notivue";

export default defineComponent({
  name: "web-setting-form-general",
  components: { ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const webSettingStore = useWebSettingStore();
    const loading = ref<boolean>(false);
    const form = ref<WebSettingForm>({
      app_name: "",
      app_description: "",
      app_logo: "",
      app_favicon: "",
    });
    const submitBtn = ref<HTMLElement | null>(null);

    const formValidator = Yup.object().shape({
      app_name: Yup.string().required().label("App Name"),
      app_description: Yup.string().required().label("App Description"),
    });

    const getDetail = () => {
      webSettingStore
        .detailGeneral()
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSubmit = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        webSettingStore
          .updateSetting(form.value)
          .then(() => {
            push.success("Data has been updated.");
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
          });
      }
    };

    onMounted(() => {
      getDetail();
    });

    return {
      loading,
      form,
      formValidator,
      submitBtn,
      onSubmit,
    };
  },
});
</script>
