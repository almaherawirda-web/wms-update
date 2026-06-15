<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted"
          >Order Number</label
        >
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.number }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Factory</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900"> Factory Cicurug 3 </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">SKU</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900">
            UHT Strawberry 115 ml
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Recipe</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900"> UHT-115S-01 </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted"
          >Total Batch</label
        >
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900"> 8 </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Created At</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900"> 10-11-2025 </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ProductionNumber } from "@/services/production-number/type";

export default defineComponent({
  name: "production-number-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionNumber,
      required: true,
    },
  },
});
</script>
