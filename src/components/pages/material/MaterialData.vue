<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.type ? payloads.type : "-"
          }}</span>
        </div>
      </div>

      <template
        v-if="payloads.warehouse_prefix_name && payloads.type === liquidType"
      >
        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted"
            >Warehouse Prefix Name</label
          >
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.warehouse_prefix_name
                ? payloads.warehouse_prefix_name
                : "-"
            }}</span>
          </div>
        </div>
      </template>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">SKU Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.sku_name ? payloads.sku_name : "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">SKU Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.sku_code ? payloads.sku_code : "-"
          }}</span>
        </div>
      </div>

      <template v-if="payloads.type !== liquidType">
        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">
            On Pallet Type
          </label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ payloads.on_pallet_type_label ?? "-" }}
            </span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">
            Full Pallet Qty
          </label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ $numberFormat(payloads.full_pallet_qty ?? 0) }}
            </span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">
            One Item Weight
          </label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ $numberFormat(payloads.one_item_weight ?? 0) }}
            </span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted"> One Item Type </label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ payloads.one_item_type ?? "-" }}
            </span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Cold Storage</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.is_need_chiller ? "Yes" : "No"
            }}</span>
          </div>
        </div>
      </template>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Weighbridge Check?</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.is_need_weighbridge ? "Yes" : "No"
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
import type { Material } from "@/services/material/type";

export default defineComponent({
  name: "material-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Material,
      required: true,
    },
  },
  setup() {
    const liquidType = "Liquid";

    return {
      liquidType,
    };
  },
});
</script>
