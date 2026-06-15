<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"> Production Area </label>
        <div class="col-lg-8">
          {{ payloads.gcs_production_area_name ?? "-" }}
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"> Factory </label>
        <div class="col-lg-8">
          {{ payloads.gcs_factory_name ?? "-" }}
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Max Pallet Capacity</label
        >
        <div class="col-lg-8">
          {{ payloads.max_pallet_capacity }}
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
import type { ProductionStagingArea } from "@/services/production-staging-area/type";

export default defineComponent({
  name: "production-staging-area-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionStagingArea,
      required: true,
    },
  },
  setup() {
    return {};
  },
});
</script>
