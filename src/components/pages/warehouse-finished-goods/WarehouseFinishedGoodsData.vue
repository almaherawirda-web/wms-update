<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Production Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">UHT115CCI322W10001</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">SKU</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">UHT115C</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Pallet</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(112)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Carton</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(178000)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Total Pack</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(178000 * 40)
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType } from "vue";

export default defineComponent({
  name: "warehouse-finished-goods-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup() {
    return {};
  },
});
</script>
