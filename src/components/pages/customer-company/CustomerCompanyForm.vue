<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <div class="row">
          <div class="col-12 col-lg-6">
            <div class="row mb-6">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6"
                >Name</label
              >
              <div class="col-lg-9 fv-row">
                <Field
                  type="text"
                  name="name"
                  class="form-control"
                  placeholder="Customer name"
                  v-model="customer.name"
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
                  type="text"
                  name="address"
                  class="form-control"
                  placeholder="Address"
                  v-model="customer.address"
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
                  type="text"
                  name="city"
                  class="form-control"
                  placeholder="City"
                  v-model="customer.city"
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
                  type="text"
                  name="state"
                  class="form-control"
                  placeholder="State"
                  v-model="customer.state"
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
                  type="text"
                  name="postal_code"
                  class="form-control"
                  placeholder="Postal Code"
                  v-model="customer.postal_code"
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
                  type="text"
                  name="contact_person"
                  class="form-control"
                  placeholder="Contact Person"
                  v-model="customer.contact_person"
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
                  type="text"
                  name="contact_number"
                  class="form-control"
                  placeholder="Contact Number"
                  v-model="customer.contact_number"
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
                  type="text"
                  name="contact_email"
                  class="form-control"
                  placeholder="Contact Email"
                  v-model="customer.contact_email"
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
import { useCustomerCompanyStore } from "@/services/customer-company/CustomerCompanyService";
import type { CustomerCompanyForm } from "@/services/customer-company/type";

export default defineComponent({
  name: "customer-company-form",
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
    const customerCompanyStore = useCustomerCompanyStore();
    const router = useRouter();
    const customer = ref<CustomerCompanyForm>({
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

    // fetch existing data
    if (id) {
      customerCompanyStore
        .detailCustomer(id.toString())
        .then((response) => {
          customer.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Customer Name"),
      address: Yup.string().required().label("Address"),
      contact_person: Yup.string().required().label("Contact Person"),
      contact_number: Yup.string().required().label("Contact Number"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          name: customer.value.name,
          address: customer.value.address,
          city: customer.value.city,
          state: customer.value.state,
          postal_code: customer.value.postal_code,
          contact_number: customer.value.contact_number,
          contact_person: customer.value.contact_person,
          contact_email: customer.value.contact_email,
        };

        const action = id
          ? customerCompanyStore.updateCustomer(id, submittedData)
          : customerCompanyStore.addCustomer(submittedData);

        const successMsg = id
          ? `${customer.value.name} has been updated.`
          : "New Customer has been added.";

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
      customer,
      formValidator,
      submitBtn,
      onSubmitForm,
    };
  },
});
</script>
