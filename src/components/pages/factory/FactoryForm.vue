<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="factory-form"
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
                >Company</label
              >
              <div class="col-lg-9 fv-row">
                <Field name="company" tabindex="1" v-slot="{ field }">
                  <Multiselect
                    v-model="companyList.value"
                    :options="companyList.options"
                    :searchable="true"
                    :canClear="false"
                    placeholder="Select Company"
                    @search-change="searchList"
                    @input="field.onChange"
                    @blur="field.onBlur"
                  ></Multiselect>
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="company" />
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
                  id="factory-name-form"
                  tabindex="2"
                  type="text"
                  name="name"
                  class="form-control"
                  placeholder="Factory name"
                  v-model="factory.name"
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
                  id="factory-address-form"
                  tabindex="3"
                  type="text"
                  name="address"
                  class="form-control"
                  placeholder="Address"
                  v-model="factory.address"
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
                  id="factory-city-form"
                  tabindex="4"
                  type="text"
                  name="city"
                  class="form-control"
                  placeholder="Address"
                  v-model="factory.city"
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
                  id="factory-state-form"
                  tabindex="5"
                  type="text"
                  name="state"
                  class="form-control"
                  placeholder="State"
                  v-model="factory.state"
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
                  id="factory-postal-code-form"
                  tabindex="6"
                  type="text"
                  name="postal_code"
                  class="form-control"
                  placeholder="Postal Code"
                  v-model="factory.postal_code"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="postal_code" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-12 col-lg-6">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Contact Person</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  id="factory-contact-person-form"
                  tabindex="7"
                  type="text"
                  name="contact_person"
                  class="form-control"
                  placeholder="Contact Person"
                  v-model="factory.contact_person"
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
                  id="factory-contact-number-form"
                  tabindex="8"
                  type="text"
                  name="contact_number"
                  class="form-control"
                  placeholder="Contact Number"
                  v-model="factory.contact_number"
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
                  id="factory-contact-number-form"
                  tabindex="9"
                  type="text"
                  name="contact_email"
                  class="form-control"
                  placeholder="Contact Email"
                  v-model="factory.contact_email"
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
          id="factory-btn-cancel-form"
          tabindex="11"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="factory-btn-submit-form"
          tabindex="10"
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
import type { Factory } from "@/services/factory/type";
import { useFactoryStore } from "@/services/factory/FactoryService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import { useCompanyStore } from "@/services/company/CompanyService";
import Multiselect from "@vueform/multiselect";
import DropdownList from "@/utils/DropdownList";
import type { DropdownListType } from "@/services/TypeService";

export default defineComponent({
  name: "factory-form",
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
    const factoryStore = useFactoryStore();
    const router = useRouter();
    const factory = ref<Factory>({
      company: "",
      name: "",
      address: "",
      city: "",
      state: "",
      postal_code: "",
      contact_number: "",
      contact_person: "",
      contact_email: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;
    const companyList = ref<DropdownListType>({
      value: "",
      options: [],
    });

    const companyStore = useCompanyStore();
    const companySearch = ref("");
    const optionCompanies = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    // fetch company list
    function fetchCompany() {
      companyStore
        .fetchCompany(
          {
            q: companySearch.value,
          },
          optionCompanies.value
        )
        .then((response) => {
          companyList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const searchList = (query) => {
      companySearch.value = query;
    };

    // fetch existing data
    if (id) {
      factoryStore
        .detailFactory(id.toString())
        .then((response) => {
          watchEffect(fetchCompany);

          const result = response.data.data;
          factory.value = result;

          companyList.value.value = result?.company?.uuid;
          factory.value.company = result?.company?.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(fetchCompany);
    }

    const formValidator = Yup.object().shape({
      company: Yup.string().when("id", {
        is: (id) => !id && !companyList.value.value,
        then: (schema) => schema.required().label("Company"),
        otherwise: (schema) => schema,
      }),
      name: Yup.string().required().label("Company Name"),
      address: Yup.string().required().label("Address"),
      contact_person: Yup.string().required().label("Contact Person"),
      contact_number: Yup.string().required().label("Contact Number"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          company_id: companyList.value.value,
          name: factory.value.name,
          address: factory.value.address,
          city: factory.value.city,
          state: factory.value.state,
          postal_code: factory.value.postal_code,
          contact_number: factory.value.contact_number,
          contact_person: factory.value.contact_person,
          contact_email: factory.value.contact_email,
        };

        const factoryAction = id
          ? factoryStore.updateFactory(id, submittedData)
          : factoryStore.addFactory(submittedData);

        const factorySuccessMsg = id
          ? `${factory.value.name} has been updated.`
          : "New Factory has been added.";

        factoryAction
          .then(() => {
            push.success(factorySuccessMsg);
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
      factory,
      formValidator,
      submitBtn,
      submitForm,
      companyList,
      searchList,
    };
  },
});
</script>
