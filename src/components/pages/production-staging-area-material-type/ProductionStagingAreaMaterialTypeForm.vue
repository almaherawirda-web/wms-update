<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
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
import { usePsaMaterialTypeStore } from "@/services/production-staging-area-material-type/ProductionStagingAreaMaterialType";
import type { PsaMaterialTypeForm } from "@/services/production-staging-area-material-type/type";

export default defineComponent({
  name: "production-staging-area-material-type-form",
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
    const psaMaterialTypeStore = usePsaMaterialTypeStore();
    const router = useRouter();
    const form = ref<PsaMaterialTypeForm>({
      name: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      psaMaterialTypeStore
        .detailPsaMaterialType(String(id))
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Material Type Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: form.value.name,
        };

        const action = id
          ? psaMaterialTypeStore.updatePsaMaterialType(
              String(id),
              submittedData
            )
          : psaMaterialTypeStore.addPsaMaterialType(submittedData);

        const msg = id
          ? `${form.value.name} has been updated.`
          : "New PSA Material Type has been added.";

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

    return {
      router,
      form,
      formValidator,
      submitBtn,
      onSubmitForm,
    };
  },
});
</script>
