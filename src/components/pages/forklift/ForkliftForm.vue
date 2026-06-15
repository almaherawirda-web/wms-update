<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="forklift-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Forklift Type</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="forklift_type" tabindex="1" v-slot="{ field }">
              <Multiselect
                v-model="forkliftTypeList.value"
                :options="forkliftTypeList.options"
                :searchable="true"
                :canClear="false"
                placeholder="Select Forklift Type"
                @search-change="onSearchForkliftType"
                @input="field.onChange"
                @blur="field.onBlur"
              ></Multiselect>
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="forklift_type" />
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
              placeholder="Forklift name"
              v-model="forklift.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6"
            >Operator</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="operator"
              class="form-control"
              placeholder="Operator"
              v-model="forklift.operator"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="operator" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Shift</label>
          <div class="col-lg-9 fv-row">
            <Field
              type="number"
              name="shift"
              class="form-control"
              placeholder="Shift Hour"
              v-model="forklift.shift"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="shift" />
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
import { defineComponent, onMounted, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { Forklift } from "@/services/forklift/type";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import { useForkliftTypeStore } from "@/services/forklift-type/ForkliftTypeService";
import Multiselect from "@vueform/multiselect";
import DropdownList from "@/utils/DropdownList";

export default defineComponent({
  name: "forklift-form",
  components: { ErrorMessage, Field, VForm, Multiselect },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const forkliftStore = useForkliftStore();
    const router = useRouter();
    const forklift = ref<Forklift>({
      name: "",
      operator: "",
      shift: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    const forkliftTypeStore = useForkliftTypeStore();
    const forkliftTypeQuery = ref<string>("");
    const forkliftTypeList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const forkliftTypeOptions = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    const fetchForkliftType = () => {
      forkliftTypeStore
        .fetchForkliftType(
          {
            q: forkliftTypeQuery.value,
          },
          forkliftTypeOptions.value
        )
        .then((response) => {
          forkliftTypeList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSearchForkliftType = (query) => {
      forkliftTypeQuery.value = query;
    };

    // fetch existing data
    if (id) {
      forkliftStore
        .detailForklift(id.toString())
        .then((response) => {
          forklift.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      forklift_type: Yup.string().when("id", {
        is: (id) => !id && !forkliftTypeList.value.value,
        then: (schema) => schema.required().label("Forklift Type"),
        otherwise: (schema) => schema,
      }),
      name: Yup.string().required().label("Forklift Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          forklift_type: forkliftTypeList.value.value,
          name: forklift.value.name,
          operator: forklift.value.operator,
          shift: forklift.value.shift,
        };

        const forkliftAction = id
          ? forkliftStore.updateForklift(id, submittedData)
          : forkliftStore.addForklift(submittedData);

        const forkliftSuccessMsg = id
          ? `${forklift.value.name} has been updated.`
          : "New Forklift has been added.";

        forkliftAction
          .then(() => {
            push.success(forkliftSuccessMsg);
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

    onMounted(() => {
      fetchForkliftType();
    });

    return {
      router,
      forklift,
      formValidator,
      submitBtn,
      submitForm,
      forkliftTypeList,
      onSearchForkliftType,
    };
  },
});
</script>
