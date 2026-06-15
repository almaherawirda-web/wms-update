<template>
  <div class="card card-bordered">
    <div class="card-body">
      <div class="row">
        <div class="col-12 col-md-6">
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">Material</label>
            <div class="col-12 col-md-8 pt-2">
              <span class="fs-4 fw-bolder">{{ material.name }}</span>
            </div>
          </div>
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">SKU Name</label>
            <div class="col-12 col-md-8 pt-2">
              <span class="fs-4 fw-bolder">{{ material.sku_name }}</span>
            </div>
          </div>
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">SKU Code</label>
            <div class="col-12 col-md-8 pt-2">
              <span class="fs-4 fw-bolder">{{ material.sku_code }}</span>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6">
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">Size of unit</label>
            <div class="col-12 col-md-8 pt-2 d-flex gap-2">
              <span class="fs-4 fw-bolder">
                {{ $numberFormat(material.one_item_weight ?? 0) }}
              </span>
              <span class="fs-4 text-muted">
                {{ material.one_item_type ?? "(Null)" }} /
                {{ material.on_pallet_type ?? "(Null)" }}
              </span>
            </div>
          </div>
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">Full Pallet</label>
            <div class="col-12 col-md-8 pt-2 d-flex gap-2">
              <span class="fs-4 fw-bolder">
                {{ $numberFormat(material.full_pallet_qty ?? 0) }}
              </span>
              <span class="fs-4 text-muted">
                {{ material.on_pallet_type ?? "(Null)" }}
              </span>
            </div>
          </div>
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2">Dimension</label>
            <div class="col-12 col-md-8 pt-2 d-flex gap-2">
              <div class="d-flex gap-3">
                <div class="d-flex align-items-center gap-1">
                  <span class="fs-4 fw-bolder">50 cm</span>
                  <small class="text-muted">(width)</small>
                </div>

                <div class="d-flex align-items-center gap-1">
                  <span class="fs-4 fw-bolder">50 cm</span>
                  <small class="text-muted">(length)</small>
                </div>

                <div class="d-flex align-items-center gap-1">
                  <span class="fs-4 fw-bolder">50 cm</span>
                  <small class="text-muted">(height)</small>
                </div>
              </div>
            </div>
          </div>
          <div class="row mb-3">
            <label class="col-12 col-md-4 fs-4 pt-2 d-flex flex-column">
              Max Height
              <small class="text-muted fs-8">(on pallet)</small>
            </label>
            <div class="col-12 col-md-8 pt-2 d-flex gap-2">
              <span class="fs-4 fw-bolder">{{ $numberFormat(1800) }} cm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { Material } from "@/services/material/type";

export default defineComponent({
  name: "material-information-advanced",
  props: {
    material: {
      type: Object as () => Material,
      required: true,
    },
  },
});
</script>
