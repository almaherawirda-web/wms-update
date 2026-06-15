<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="zone-type-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Code</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="zone-type-code-form"
              tabindex="1"
              type="text"
              name="code"
              class="form-control"
              placeholder="Code"
              v-model="zoneType.code"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="code" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="zone-type-name-form"
              tabindex="2"
              type="text"
              name="name"
              class="form-control"
              placeholder="Zone name"
              v-model="zoneType.name"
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
              id="zone-type-description-form"
              tabindex="3"
              type="text"
              name="description"
              class="form-control"
              placeholder="Description"
              v-model="zoneType.description"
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
          id="zone-type-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="zone-type-btn-submit-form"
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
import type { ZoneType } from "@/services/zone-type/type";
import { useZoneTypeStore } from "@/services/zone-type/ZoneTypeService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "zone-type-form",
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
    const zoneTypeStore = useZoneTypeStore();
    const router = useRouter();
    const zoneType = ref<ZoneType>({
      code: "",
      name: "",
      description: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      zoneTypeStore
        .detailZoneType(id.toString())
        .then((response) => {
          zoneType.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      code: Yup.string().required().label("Code"),
      name: Yup.string().required().label("Zone Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          code: zoneType.value.code,
          name: zoneType.value.name,
          description: zoneType.value.description,
        };

        const zoneTypeAction = id
          ? zoneTypeStore.updateZoneType(id, submittedData)
          : zoneTypeStore.addZoneType(submittedData);

        const zoneTypeSuccessMsg = id
          ? `${zoneType.value.name} has been updated.`
          : "New Zone has been added.";

        zoneTypeAction
          .then(() => {
            push.success(zoneTypeSuccessMsg);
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
      zoneType,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
