<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Capital</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900"
            >{{ payloads.capital_currency }} {{ payloads.capital_value }}</span
          >
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Worker</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.worker }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Address</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ payloads.address }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">City</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ payloads.city }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">State</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ payloads.state }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Postal Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.postal_code
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Contact Person</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.contact_person
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Lead Time</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.lead_time
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Business Scope</label>
        <div class="col-lg-8">
          <span
            v-for="(value, index) in business"
            :key="index"
            class="badge badge-primary me-1"
            >{{ value }}</span
          >
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong>{{ formattedDate(payloads.created_at) }}</strong></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong>{{ formattedDate(payloads.updated_at) }}</strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type { Supplier } from "@/services/supplier/type";
import moment from "moment";

export default defineComponent({
  name: "supplier-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Supplier,
      required: true,
    },
  },
  setup(props) {
    const business = ref<string[]>([]);

    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    watchEffect(() => {
      const supplier = props.payloads;
      if (supplier.business_scope) {
        business.value = supplier.business_scope.split(",");
      }
    });

    return {
      formattedDate,
      business,
    };
  },
});
</script>
