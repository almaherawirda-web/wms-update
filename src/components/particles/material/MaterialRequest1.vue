<template>
  <table class="table table-row-dashed">
    <thead>
      <tr class="text-muted">
        <th class="text-center w-50px">No.</th>
        <th>Material</th>
        <th class="text-center">Request</th>
        <th class="text-center">Bag</th>
        <th class="text-center">Pallet</th>
        <th class="w-50px text-center">Group</th>
        <th class="w-50px text-center bg-light-success">Protein</th>
        <th class="w-50px text-center bg-light-warning">Fat</th>
        <th class="w-100px text-center bg-light-primary">Total Solid</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(material, index) in payloads" :key="index">
        <td class="text-center">{{ index + 1 }}</td>
        <td>
          <div class="d-flex gap-1 align-items-center">
            <span class="fw-bolder">{{ material.name ?? "" }}</span>
            <small class="text-muted">
              ({{ material.raw_material_number ?? "" }})
            </small>
          </div>
        </td>
        <td>
          <div class="d-flex align-items-center gap-1 justify-content-center">
            <span class="fw-bold">{{
              $numberFormat(material.quantity ?? 0)
            }}</span>
            <small class="text-muted">kg</small>
          </div>
        </td>
        <td class="text-center">{{ material.total_bag }}</td>
        <td class="text-center fw-bold">{{ material.total_pallet }}</td>
        <td class="text-center">
          {{ onFindProteinLabel(onGetSpecBySlug(material.specs, "protein")) }}
        </td>
        <td class="text-center fw-bolder">
          {{ onGetSpecBySlug(material.specs, "protein") }}
        </td>
        <td class="text-center fw-bolder">
          {{ onGetSpecBySlug(material.specs, "fat") }}
        </td>
        <td class="text-center fw-bolder">
          {{ onGetSpecBySlug(material.specs, "total-solid") }}
        </td>
      </tr>

      <tr v-if="loading">
        <td colspan="9">Loading ...</td>
      </tr>

      <tr v-if="payloads.length < 1 && !loading">
        <td colspan="9">Data not found.</td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { ProductionOrderMaterial } from "@/services/production-order/type";
import type { ProteinPalletSorting } from "@/services/pallet/type";

export default defineComponent({
  name: "particles-material-request-1",
  props: {
    loading: {
      type: Boolean,
      required: false,
      default: false,
    },
    payloads: {
      type: Object as () => ProductionOrderMaterial[],
      required: true,
    },
  },
  setup() {
    const proteinPalletSorting = ref<ProteinPalletSorting[]>([
      { label: "A", min: 32.0, max: 32.49 },
      { label: "B", min: 32.5, max: 32.99 },
      { label: "C", min: 33.0, max: 33.49 },
      { label: "D", min: 33.5, max: 33.99 },
      { label: "E", min: 34.0, max: 34.49 },
      { label: "F", min: 34.5, max: 34.99 },
      { label: "G", min: 35.0, max: 35.49 },
      { label: "H", min: 35.5, max: 35.99 },
      { label: "I", min: 36.0, max: 36.49 },
    ]);

    const onFindProteinLabel = (value) => {
      const result = proteinPalletSorting.value.find(
        (range) =>
          range.min && range.max && value >= range.min && value <= range.max
      );

      return result?.label;
    };

    const onGetSpecBySlug = (specs, slug: string) => {
      const spec = specs.find((spec) => spec.slug === slug);
      return spec ? spec.value : 0;
    };

    return {
      onFindProteinLabel,
      onGetSpecBySlug,
    };
  },
});
</script>
