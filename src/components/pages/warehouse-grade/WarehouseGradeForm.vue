<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="warehouse-grade-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              id="warehouse-grade-name-form"
              tabindex="1"
              type="text"
              name="name"
              class="form-control"
              placeholder="Grade name"
              v-model="warehouseGrade.name"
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
          id="warehouse-grade-btn-cancel-form"
          tabindex="3"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="warehouse-grade-btn-submit-form"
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
import type { WarehouseGrade } from "@/services/warehouse-grade/type";
import { useWarehouseGradeStore } from "@/services/warehouse-grade/WarehouseGradeService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "warehouse-grade-form",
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
    const warehouseGradeStore = useWarehouseGradeStore();
    const router = useRouter();
    const warehouseGrade = ref<WarehouseGrade>({
      name: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch existing data
    if (id) {
      warehouseGradeStore
        .detailWarehouseGrade(id.toString())
        .then((response) => {
          warehouseGrade.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Grade Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: warehouseGrade.value.name,
        };

        const warehouseGradeAction = id
          ? warehouseGradeStore.updateWarehouseGrade(id, submittedData)
          : warehouseGradeStore.addWarehouseGrade(submittedData);

        const warehouseGradeSuccessMsg = id
          ? `${warehouseGrade.value.name} has been updated.`
          : "New Grade has been added.";

        warehouseGradeAction
          .then(() => {
            push.success(warehouseGradeSuccessMsg);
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
      warehouseGrade,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
