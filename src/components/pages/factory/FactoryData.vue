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
import { defineComponent } from "vue";
import moment from "moment";
import type { Factory } from "@/services/factory/type";

export default defineComponent({
  name: "factory-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Factory,
      required: true,
    },
  },
  setup() {
    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    return {
      formattedDate,
    };
  },
});
</script>
