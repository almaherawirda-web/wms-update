<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <table class="table table-row-dashed">
        <thead>
          <tr class="text-gray-500">
            <th class="w-200px">Material</th>
            <th class="text-center">Total Transfer</th>
            <th class="text-center">Total Receive</th>
            <th class="text-center">Total Hold</th>
            <th class="text-center">Total Left</th>
            <th class="text-center">Total Usage</th>
            <th class="text-center">Total Usage (kg)</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in materials" :key="index">
            <tr>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <span class="fw-bold">{{ item.material_name ?? "-" }}</span>
                  <small class="text-muted"
                    >({{ item.material_unit_label ?? "-" }})</small
                  >
                </div>
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_transfer_quantity ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_receive_quantity ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_hold_quantity ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_left_quantity ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_usage_quantity ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total_usage_quantity_kg ?? 0) }}
              </td>
            </tr>
          </template>

          <tr v-if="loading">
            <td>Loading ...</td>
          </tr>

          <tr v-if="!loading && materials.length < 1">
            <td colspan="7">Material not found</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import { useMaterialUsageStore } from "@/services/material-usage/MaterialUsageService";
import type { TippingMaterialUsage } from "@/services/material-usage/type";
import type { ProductionOrder } from "@/services/production-order/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "production-order-tipping-area",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props) {
    const materialUsageStore = useMaterialUsageStore();
    const materials = ref<TippingMaterialUsage[]>([]);
    const loading = ref<boolean>(true);

    const getMaterialUsage = () => {
      loading.value = true;

      materialUsageStore
        .getTippingMaterialUsage(String(props.payloads.order_number))
        .then((response) => {
          materials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watch(
      () => props.payloads.order_number,
      (val) => {
        if (val) {
          getMaterialUsage();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      materials,
    };
  },
});
</script>
