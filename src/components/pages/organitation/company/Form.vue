<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm"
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
                    valueProp="value"
                    label="label"
                    trackBy="label"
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
                  v-model="companyList.name"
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
                  v-model="companyList.address"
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
                  v-model="companyList.city"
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
                  v-model="companyList.state"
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
                  v-model="companyList.postal_code"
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
                  v-model="companyList.contact_person"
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
                  v-model="companyList.contact_number"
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
                  v-model="companyList.contact_email"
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
import { defineComponent, ref, watch, watchEffect } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import Multiselect from "@vueform/multiselect";
import DropdownList from "@/utils/DropdownList";
import type { DropdownListType } from "@/services/TypeService";
import { useGroupStore } from "@/services/organitation/organitation";
import type { CompanyForm } from "@/services/organitation/type";

export default defineComponent({
  name: "group-list",
  components: {
    ErrorMessage,
    Field,
    VForm,
    Multiselect,
  },
  props: {
    widgetClasses: {  
      type: String,
      required: false,
      default: "",
    },
    uuid: {
      type: String,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const groupStore = useGroupStore();
    const router = useRouter();
    const companyList = ref<CompanyForm>({
      group_id: "",
      name: "",
      address: "",
      city: "",
      state: "",
      postal_code: "",
      contact_number: "",
      contact_person: "",
      contact_email: "",
    });
  
    const groupList = ref<DropdownListType>({
      value: "",
      options: [],
    });

    const groupSearch = ref("");
    const optionGroups = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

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


  
    // fetch existing data

    watchEffect(() => {
      fetchGroup();
    });

    watch(
      () => props.uuid,
      async (newId) => {
        // reset form dulu
        companyList.value = {
          name: "",
          address: "",
          city: "",
          state: "",
          postal_code: "",
          contact_number: "",
          contact_person: "",
          contact_email: "",
          group_id: "",
        };

        groupList.value.value = "";

        if (!newId) return;

        try {
          const response = await groupStore.detailCompany(newId);
          const result = response.data.data;

          companyList.value = {
            ...result,
            group_id: result.group?.uuid || "",
          };

          groupList.value.value =
            result.group?.uuid || "";
        } catch (error: any) {
          errorHandler(error.response?.data?.message);
        }
      },
      { immediate: true }
    );


    const searchList = (query: string) => {
      groupSearch.value = query;
      fetchGroup();
    };

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Company Name"),
      address: Yup.string().required().label("Address"),
      contact_person: Yup.string().required().label("Contact Person"),
      contact_number: Yup.string().required().label("Contact Number"),
    }); 

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData: CompanyForm = {
          name: companyList.value.name,
          address: companyList.value.address,
          city: companyList.value.city,
          state: companyList.value.state,
          postal_code: companyList.value.postal_code,
          contact_number: companyList.value.contact_number,
          contact_person: companyList.value.contact_person,
          contact_email: companyList.value.contact_email,
          group_id: groupList.value.value!
        };

        const action = props.uuid
        ? groupStore.updateCompany(props.uuid, submittedData)
        : groupStore.addCompany(submittedData);

        const successMsg = props.uuid
        ? `${companyList.value.name} has been updated.`
        : "New Company has been added.";

        action
          .then(() => {
            push.success(successMsg);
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
      companyList,
      formValidator,
      submitBtn,
      onSubmitForm,
      groupList,
      searchList
    };
  },
});
</script>
