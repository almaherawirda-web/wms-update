<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="supplier-type-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              id="supplier-type-name-form"
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Type name"
              v-model="supplierType.name"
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
          id="supplier-type-btn-cancel-form"
          tabindex="3"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="supplier-type-btn-submit-form"
          tabindex="2"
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
import type { SupplierType } from "@/services/supplier-type/type";
import { useSupplierTypeStore } from "@/services/supplier-type/SupplierTypeService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "supplier-type-form",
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
    const supplierTypeStore = useSupplierTypeStore();
    const router = useRouter();
    const supplierType = ref<SupplierType>({
      name: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      supplierTypeStore
        .detailSupplierType(id.toString())
        .then((response) => {
          supplierType.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Type Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: supplierType.value.name,
        };

        const supplierTypeAction = id
          ? supplierTypeStore.updateSupplierType(id, submittedData)
          : supplierTypeStore.addSupplierType(submittedData);

        const supplierTypeSuccessMsg = id
          ? `${supplierType.value.name} has been updated.`
          : "New Type has been added.";

        supplierTypeAction
          .then(() => {
            push.success(supplierTypeSuccessMsg);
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
      supplierType,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
