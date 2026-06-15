<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Production Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.production_number
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Factory</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ payloads.factory }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">SKU Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.sku_code
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Pallet</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(payloads.total_pallet ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Carton</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(payloads.total_carton ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Pack</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(payloads.total_pack ?? 0)
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { FinishedGoods } from "@/services/finished-goods/type";

export default defineComponent({
  name: "finished-goods-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => FinishedGoods,
      required: true,
    },
  },
  setup() {
    return {};
  },
});
</script>
