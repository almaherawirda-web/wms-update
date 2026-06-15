<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="supplier-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row">
          <div class="col-12 col-lg-6">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Type</label
              >
              <div class="col-lg-9 fv-row">
                <Field name="supplier_type" tabindex="1" v-slot="{ field }">
                  <Multiselect
                    v-model="supplierTypeList.value"
                    :options="supplierTypeList.options"
                    :searchable="true"
                    :canClear="false"
                    placeholder="Select Type"
                    @search-change="searchList"
                    @input="field.onChange"
                    @blur="field.onBlur"
                  ></Multiselect>
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="supplier_type" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Capital</label
              >
              <div class="col-lg-9 fv-row row">
                <div class="col-6">
                  <Field
                    id="supplier-capital-currency-form"
                    tabindex="2"
                    type="text"
                    name="capital_currency"
                    class="form-control"
                    placeholder="Currency (ex: $)"
                    v-model="supplier.capital_currency"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="capital_currency" />
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <Field name="value_max" tabindex="3">
                    <InputNumber
                      v-model="supplier.capital_value"
                      inputId="minmaxfraction"
                      :minFractionDigits="2"
                      :maxFractionDigits="5"
                      fluid
                      inputClass="form-control"
                    />
                  </Field>
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="capital_value" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Worker</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-worker-form"
                  tabindex="4"
                  type="number"
                  name="worker"
                  class="form-control"
                  placeholder="0"
                  v-model="supplier.worker"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="worker" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Lead Time</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-lead-time-form"
                  tabindex="5"
                  type="text"
                  name="lead_time"
                  class="form-control"
                  placeholder="Lead time"
                  v-model="supplier.lead_time"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="lead_time" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Business Scope</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-business-scope-form"
                  tabindex="6"
                  type="text"
                  name="business_scope"
                  class="form-control"
                  placeholder="Busines Scope"
                  v-model="supplier.business_scope"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="business_scope" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-lg-6">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Name</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-name-form"
                  tabindex="7"
                  type="text"
                  name="name"
                  class="form-control"
                  placeholder="Supplier name"
                  v-model="supplier.name"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="name" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Address</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-address-form"
                  tabindex="8"
                  type="text"
                  name="address"
                  class="form-control"
                  placeholder="Address"
                  v-model="supplier.address"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="address" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >City</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-city-form"
                  tabindex="9"
                  type="text"
                  name="city"
                  class="form-control"
                  placeholder="Address"
                  v-model="supplier.city"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="city" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >State</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-city-form"
                  tabindex="10"
                  type="text"
                  name="state"
                  class="form-control"
                  placeholder="State"
                  v-model="supplier.state"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="state" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Postal Code</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-postal-code-form"
                  tabindex="11"
                  type="text"
                  name="postal_code"
                  class="form-control"
                  placeholder="Postal Code"
                  v-model="supplier.postal_code"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="postal_code" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-12 mt-5">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Contact Person</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-contact-person-form"
                  tabindex="12"
                  type="text"
                  name="contact_person"
                  class="form-control"
                  placeholder="Contact Person"
                  v-model="supplier.contact_person"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="contact_person" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Contact Number</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-contact-number-form"
                  tabindex="13"
                  type="text"
                  name="contact_number"
                  class="form-control"
                  placeholder="Contact Number"
                  v-model="supplier.contact_number"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="contact_number" />
                  </div>
                </div>
              </div>
            </div>

            <div class="row">
              <label class="col-lg-3 col-form-label fw-semibold fs-6"
                >Contact Email</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="supplier-contact-number-form"
                  tabindex="14"
                  type="text"
                  name="contact_email"
                  class="form-control"
                  placeholder="Contact Email"
                  v-model="supplier.contact_email"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="contact_email" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="supplier-btn-cancel-form"
          tabindex="16"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="supplier-btn-submit-form"
          tabindex="15"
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
import type { Supplier } from "@/services/supplier/type";
import { useSupplierStore } from "@/services/supplier/SupplierService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import { useSupplierTypeStore } from "@/services/supplier-type/SupplierTypeService";
import DropdownList from "@/utils/DropdownList";
import Multiselect from "@vueform/multiselect";
import InputNumber from "primevue/inputnumber";
import type { DropdownListType } from "@/services/TypeService";

export default defineComponent({
  name: "supplier-form",
  components: { ErrorMessage, Field, VForm, Multiselect, InputNumber },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const supplierStore = useSupplierStore();
    const router = useRouter();
    const supplier = ref<Supplier>({
      supplier_type: "",
      name: "",
      address: "",
      city: "",
      state: "",
      postal_code: "",
      capital_currency: "",
      capital_value: 0.0,
      worker: "",
      lead_time: "",
      business_scope: "",
      contact_number: "",
      contact_person: "",
      contact_email: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    const supplierTypeList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const supplierTypeStore = useSupplierTypeStore();
    const supplierTypeSearch = ref("");
    const optionSupplierTypes = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    // fetch group list
    function fetchSupplierType() {
      supplierTypeStore
        .fetchSupplierType(
          {
            q: supplierTypeSearch.value,
          },
          optionSupplierTypes.value
        )
        .then((response) => {
          supplierTypeList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const searchList = (query) => {
      supplierTypeSearch.value = query;
    };

    // fetch existing data
    if (id) {
      supplierStore
        .detailSupplier(id.toString())
        .then((response) => {
          watchEffect(fetchSupplierType);

          const result = response.data.data;
          supplier.value = result;

          supplierTypeList.value.value = result?.supplier_type?.uuid;
          supplier.value.supplier_type = result?.supplier_type?.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(fetchSupplierType);
    }

    const formValidator = Yup.object().shape({
      supplier_type: Yup.string().when("id", {
        is: (id) => !id && !supplierTypeList.value.value,
        then: (schema) => schema.required().label("Supplier Type"),
        otherwise: (schema) => schema,
      }),
      name: Yup.string().required().label("Supplier Name"),
      address: Yup.string().required().label("Address"),
      contact_person: Yup.string().required().label("Contact Person"),
      contact_number: Yup.string().required().label("Contact Number"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const capValue = (
          Math.round(supplier.value.capital_value * 100) / 100
        ).toFixed(2);

        const submittedData = {
          supplier_type_id: supplierTypeList.value.value,
          name: supplier.value.name,
          address: supplier.value.address,
          city: supplier.value.city,
          state: supplier.value.state,
          postal_code: supplier.value.postal_code,
          capital_currency: supplier.value.capital_currency,
          capital_value: Number(capValue),
          worker: supplier.value.worker,
          lead_time: supplier.value.lead_time,
          business_scope: supplier.value.business_scope,
          contact_number: supplier.value.contact_number,
          contact_person: supplier.value.contact_person,
          contact_email: supplier.value.contact_email,
        };

        const supplierAction = id
          ? supplierStore.updateSupplier(id, submittedData)
          : supplierStore.addSupplier(submittedData);

        const supplierSuccessMsg = id
          ? `${supplier.value.name} has been updated.`
          : "New Supplier has been added.";

        supplierAction
          .then(() => {
            push.success(supplierSuccessMsg);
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
      supplier,
      formValidator,
      submitBtn,
      submitForm,
      supplierTypeList,
      searchList,
    };
  },
});
</script>
