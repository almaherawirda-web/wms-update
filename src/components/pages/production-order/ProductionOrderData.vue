<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Factory</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{
              typeof payloads.material_order === "object"
                ? payloads.material_order.factory_name
                : "-"
            }}
            ({{
              typeof payloads.material_order === "object"
                ? payloads.material_order.factory_code
                : "-"
            }})
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Year</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.year }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Month</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.month }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Week</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.week }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Priority</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.priority }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Batch</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.batch }}
          </span>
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
import type { ProductionOrder } from "@/services/production-order/type";

export default defineComponent({
  name: "production-order-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
});
</script>
