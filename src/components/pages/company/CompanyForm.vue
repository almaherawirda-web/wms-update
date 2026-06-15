<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="company-form"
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
                >Group</label
              >
              <div class="col-lg-9 fv-row">
                <Field name="group" tabindex="1" v-slot="{ field }">
                  <Multiselect
                    v-model="groupList.value"
                    :options="groupList.options"
                    :searchable="true"
                    :canClear="false"
                    placeholder="Select Group"
                    @search-change="searchList"
                    @input="field.onChange"
                    @blur="field.onBlur"
                  ></Multiselect>
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="group" />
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
                  id="company-name-form"
                  tabindex="2"
                  type="text"
                  name="name"
                  class="form-control"
                  placeholder="Company name"
                  v-model="company.name"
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
                  id="company-address-form"
                  tabindex="3"
                  type="text"
                  name="address"
                  class="form-control"
                  placeholder="Address"
                  v-model="company.address"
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
                  id="company-city-form"
                  tabindex="4"
                  type="text"
                  name="city"
                  class="form-control"
                  placeholder="City"
                  v-model="company.city"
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
                  id="company-state-form"
                  tabindex="5"
                  type="text"
                  name="state"
                  class="form-control"
                  placeholder="State"
                  v-model="company.state"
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
                  id="company-postal-code-form"
                  tabindex="6"
                  type="text"
                  name="postal_code"
                  class="form-control"
                  placeholder="Postal Code"
                  v-model="company.postal_code"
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
                  id="company-contact-person-form"
                  tabindex="7"
                  type="text"
                  name="contact_person"
                  class="form-control"
                  placeholder="Contact Person"
                  v-model="company.contact_person"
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
                  id="company-contact-number-form"
                  tabindex="8"
                  type="text"
                  name="contact_number"
                  class="form-control"
                  placeholder="Contact Number"
                  v-model="company.contact_number"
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
                  id="company-contact-number-form"
                  tabindex="9"
                  type="text"
                  name="contact_email"
                  class="form-control"
                  placeholder="Contact Email"
                  v-model="company.contact_email"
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
          id="company-btn-cancel-form"
          tabindex="11"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="company-btn-submit-form"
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
import type { Company } from "@/services/company/type";
import { useCompanyStore } from "@/services/company/CompanyService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import { useGroupStore } from "@/services/group/GroupService";
import Multiselect from "@vueform/multiselect";
import DropdownList from "@/utils/DropdownList";
import type { DropdownListType } from "@/services/TypeService";

export default defineComponent({
  name: "company-form",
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
    const companyStore = useCompanyStore();
    const router = useRouter();
    const company = ref<Company>({
      group: "",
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
    const groupList = ref<DropdownListType>({
      value: "",
      options: [],
    });

    const groupStore = useGroupStore();
    const groupSearch = ref("");
    const optionGroups = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    // fetch group list
    function fetchGroup() {
      groupStore
        .fetchGroup(
          {
            q: groupSearch.value,
          },
          optionGroups.value
        )
        .then((response) => {
          groupList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const searchList = (query) => {
      groupSearch.value = query;
    };

    // fetch existing data
    if (id) {
      companyStore
        .detailCompany(id.toString())
        .then((response) => {
          watchEffect(fetchGroup);

          const result = response.data.data;
          company.value = result;

          groupList.value.value = result?.group?.uuid;
          company.value.group = result?.group?.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(fetchGroup);
    }

    const formValidator = Yup.object().shape({
      group: Yup.string().when("id", {
        is: (id) => !id && !groupList.value.value,
        then: (schema) => schema.required().label("Group"),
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
          group_id: groupList.value.value,
          name: company.value.name,
          address: company.value.address,
          city: company.value.city,
          state: company.value.state,
          postal_code: company.value.postal_code,
          contact_number: company.value.contact_number,
          contact_person: company.value.contact_person,
          contact_email: company.value.contact_email,
        };

        const companyAction = id
          ? companyStore.updateCompany(id, submittedData)
          : companyStore.addCompany(submittedData);

        const companySuccessMsg = id
          ? `${company.value.name} has been updated.`
          : "New Company has been added.";

        companyAction
          .then(() => {
            push.success(companySuccessMsg);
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
      company,
      formValidator,
      submitBtn,
      submitForm,
      groupList,
      searchList,
    };
  },
});
</script>
