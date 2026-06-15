<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="warehouse-type-form"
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
              id="warehouse-type-entity-form"
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Type name"
              v-model="warehouseType.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <label class="col-lg-3 col-form-label fw-semibold fs-6"
            >Description</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              id="warehouse-type-description-form"
              tabindex="2"
              type="text"
              name="description"
              class="form-control"
              placeholder="Description"
              v-model="warehouseType.description"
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
          id="warehouse-type-btn-cancel-form"
          tabindex="4"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="warehouse-type-btn-submit-form"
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
import type { WarehouseType } from "@/services/warehouse-type/type";
import { useWarehouseTypeStore } from "@/services/warehouse-type/WarehouseTypeService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "warehouse-type-form",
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
    const warehouseTypeStore = useWarehouseTypeStore();
    const router = useRouter();
    const warehouseType = ref<WarehouseType>({
      name: "",
      description: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      warehouseTypeStore
        .detailWarehouseType(id.toString())
        .then((response) => {
          warehouseType.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Type name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: warehouseType.value.name,
          description: warehouseType.value.description,
        };

        const warehouseTypeAction = id
          ? warehouseTypeStore.updateWarehouseType(id, submittedData)
          : warehouseTypeStore.addWarehouseType(submittedData);

        const warehouseTypeSuccessMsg = id
          ? `${warehouseType.value.name} has been updated.`
          : "New Type has been added.";

        warehouseTypeAction
          .then(() => {
            push.success(warehouseTypeSuccessMsg);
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
      warehouseType,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
