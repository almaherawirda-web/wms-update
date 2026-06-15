<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Production Number</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="production_number"
              class="form-control"
              placeholder="Production number"
              v-model="finishedGoodsBooking.production_number"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="production_number" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >SKU Name</label
          >
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="sku_name"
              class="form-control"
              placeholder="SKU name"
              v-model="finishedGoodsBooking.sku_name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="sku_name" />
              </div>
            </div>
          </div>
        </div>

        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6"
            >Rack Location Booking</label
          >
          <div class="col-lg-3 fv-row">
            <input
              type="number"
              name="rack_slot_booked"
              class="form-control"
              placeholder="Qty"
              v-maska="'###'"
              v-model="finishedGoodsBooking.rack_slot_booked"
            />
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button
          type="button"
          class="btn btn-light btn-active-light-primary me-2"
          :disabled="loading"
          @click="router.go(-1)"
        >
          Cancel
        </button>

        <button
          type="submit"
          ref="submitBtn"
          class="btn btn-primary"
          :disabled="loading"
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
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useFinishedGoodsBookingStore } from "@/services/finished-goods-booking/FinishedGoodsBookingService";
import type { FinishedGoodsBookingForm } from "@/services/finished-goods-booking/type";

export default defineComponent({
  name: "finished-goods-booking-form",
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
    const finishedGoodsBookingStore = useFinishedGoodsBookingStore();
    const router = useRouter();

    const loading = ref<boolean>(false);
    const finishedGoodsBooking = ref<FinishedGoodsBookingForm>({
      production_number: "",
      sku_name: "",
      rack_slot_booked: 0,
    });

    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    const formValidator = Yup.object().shape({
      production_number: Yup.string().required().label("Production Number"),
      sku_name: Yup.string().required().label("SKU Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        loading.value = true;
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          production_number: finishedGoodsBooking.value.production_number,
          sku_name: finishedGoodsBooking.value.sku_name,
          rack_slot_booked: finishedGoodsBooking.value.rack_slot_booked,
        };

        const formSuccessMsg = id
          ? `${finishedGoodsBooking.value.production_number} has been updated.`
          : "New Booking has been added.";

        finishedGoodsBookingStore
          .addFinishedGoodsBooking(submittedData)
          .then(() => {
            push.success(formSuccessMsg);
            router.go(-1);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
            submitBtn.value?.removeAttribute("data-kt-indicator");
          });
      }
    };

    return {
      router,
      loading,
      finishedGoodsBooking,
      formValidator,
      submitBtn,
      submitForm,
    };
  },
});
</script>
