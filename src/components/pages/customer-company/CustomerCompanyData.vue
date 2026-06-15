<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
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

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="payloads.is_active" class="badge badge-success"
            >Active</span
          >
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong
            >{{ $dateFormat(payloads.created_at) }}
            {{ $timeFormat(payloads.created_at) }}</strong
          ></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong
            >{{ $dateFormat(payloads.updated_at) }}
            {{ $timeFormat(payloads.updated_at) }}</strong
          ></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { CustomerCompany } from "@/services/customer-company/type";

export default defineComponent({
  name: "customer-company-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => CustomerCompany,
      required: true,
    },
  },
});
</script>
