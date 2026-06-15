<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="pallet-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6"
            >Category</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="category" tabindex="1" v-slot="{ field }">
              <Multiselect
                v-model="palletCategoryList.value"
                :options="palletCategoryList.options"
                :searchable="true"
                :canClear="false"
                placeholder="Select Category"
                @search-change="searchPalletCategoryList"
                @input="field.onChange"
                @blur="field.onBlur"
              ></Multiselect>
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="category" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Condition</label
          >
          <div class="col-lg-9 fv-row">
            <Field name="is_good_condition" tabindex="3">
              <div class="form-check form-check-custom form-check-solid pt-3">
                <div class="me-5">
                  <input
                    v-model="pallet.is_good_condition"
                    class="form-check-input"
                    type="radio"
                    :value="true"
                    id="yesRadio"
                  />
                  <label class="form-check-label" for="yesRadio"> Yes </label>
                </div>

                <div>
                  <input
                    v-model="pallet.is_good_condition"
                    class="form-check-input"
                    type="radio"
                    :value="false"
                    id="noRadio"
                  />
                  <label class="form-check-label" for="noRadio"> No </label>
                </div>
              </div>
            </Field>
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="is_good_condition" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Color</label>
          <div class="col-lg-9 fv-row">
            <Field
              id="pallet-color-form"
              tabindex="4"
              type="text"
              name="color"
              class="form-control"
              placeholder="Color"
              v-model="pallet.color"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="color" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Width</label>
          <div class="col-12 col-lg-3 fv-row">
            <Field
              id="pallet-width-form"
              tabindex="5"
              type="number"
              name="width"
              class="form-control"
              placeholder="0"
              v-model="pallet.width"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="width" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Length</label>
          <div class="col-12 col-lg-3 fv-row">
            <Field
              id="pallet-length-form"
              tabindex="6"
              type="number"
              name="length"
              class="form-control"
              placeholder="0"
              v-model="pallet.length"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="length" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label fw-semibold fs-6">Notes</label>
          <div class="col-lg-9 fv-row">
            <Field
              id="pallet-notes-form"
              tabindex="7"
              type="text"
              name="notes"
              class="form-control"
              placeholder="Notes"
              v-model="pallet.notes"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="notes" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="pallet-btn-cancel-form"
          tabindex="9"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="pallet-btn-submit-form"
          tabindex="8"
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
import { defineComponent, type PropType, ref, watchEffect } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { Pallet } from "@/services/pallet/type";
import { usePalletStore } from "@/services/pallet/PalletService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import { usePalletCategoryStore } from "@/services/pallet-category/PalletCategoryService";

export default defineComponent({
  name: "pallet-form",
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
    const palletStore = usePalletStore();
    const router = useRouter();
    const pallet = ref<Pallet>({
      pallet_category: "",
      color: "",
      is_good_condition: true,
      width: "",
      length: "",
      notes: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch category
    const palletCategoryList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const palletCategoryStore = usePalletCategoryStore();
    const palletCategorySearch = ref("");
    const optionPalletCategories = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    const fetchPalletCategory = () => {
      palletCategoryStore
        .fetchPalletCategory(
          {
            q: palletCategorySearch.value,
          },
          optionPalletCategories.value
        )
        .then((response) => {
          palletCategoryList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };
    const searchPalletCategoryList = (query) => {
      palletCategorySearch.value = query;
    };

    // fetch existing data
    if (id) {
      palletStore
        .detailPallet(id.toString())
        .then((response) => {
          watchEffect(fetchPalletCategory);

          const result = response.data.data;
          pallet.value = result;

          palletCategoryList.value.value = result?.pallet_category?.uuid;
          pallet.value.pallet_category = result?.pallet_category?.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(fetchPalletCategory);
    }

    const formValidator = Yup.object().shape({
      category: Yup.string().when("id", {
        is: (id) => !id && !palletCategoryList.value.value,
        then: (schema) => schema.required().label("Category"),
        otherwise: (schema) => schema,
      }),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          pallet_category_id: palletCategoryList.value.value,
          color: pallet.value.color,
          is_good_condition: pallet.value.is_good_condition,
          width: pallet.value.width,
          length: pallet.value.length,
          notes: pallet.value.notes,
        };

        const palletAction = id
          ? palletStore.updatePallet(id, submittedData)
          : palletStore.addPallet(submittedData);

        const palletSuccessMsg = id
          ? `Pallet has been updated.`
          : "New Pallet has been added.";

        palletAction
          .then(() => {
            push.success(palletSuccessMsg);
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
      pallet,
      formValidator,
      submitBtn,
      submitForm,
      palletCategoryList,
      searchPalletCategoryList,
    };
  },
});
</script>
