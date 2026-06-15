<template>
  <table class="table table-bordered">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center">Material</th>
        <th class="text-center w-100px">Full Pallet</th>
        <th class="text-center w-100px">Half Pallet</th>
        <th class="text-center w-100px">Bag</th>
        <th class="text-center w-100px">Kg</th>
      </tr>
    </thead>
    <tbody>
      <template
        v-if="
          typeof stockInformation === 'object' &&
          stockInformation.materials &&
          stockInformation.materials?.length > 0
        "
      >
        <tr v-for="(item, index) in stockInformation.materials" :key="index">
          <td class="py-0">{{ item.material_name }}</td>
          <td class="py-0 text-center">
            {{ $numberFormat(Number(item.material_total_full_pallet ?? 0)) }}
          </td>
          <td class="py-0 text-center">
            {{ $numberFormat(Number(item.material_total_half_pallet ?? 0)) }}
          </td>
          <td class="py-0 text-center">
            {{ $numberFormat(Number(item.material_total_bag ?? 0)) }}
          </td>
          <td class="py-0 text-center">
            {{ $numberFormat(Number(item.material_total_stock ?? 0)) }}
            kg
          </td>
        </tr>
        <tr>
          <td class="text-end">
            <span class="fw-bolder">Total</span>
          </td>
          <td class="text-center">
            <span class="fw-bolder">{{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_material_info === "object"
                ? $numberFormat(
                    Number(
                      stockInformation.total_material_info.full_pallet ?? 0
                    )
                  )
                : 0
            }}</span>
          </td>
          <td class="text-center">
            <span class="fw-bolder">{{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_material_info === "object"
                ? $numberFormat(
                    Number(
                      stockInformation.total_material_info.half_pallet ?? 0
                    )
                  )
                : 0
            }}</span>
          </td>
          <td class="text-center">
            <span class="fw-bolder">{{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_material_info === "object"
                ? $numberFormat(
                    Number(stockInformation.total_material_info.bag ?? 0)
                  )
                : 0
            }}</span>
          </td>
          <td class="text-center">
            <span class="fw-bolder"
              >{{
                typeof stockInformation === "object" &&
                typeof stockInformation.total_material_info === "object"
                  ? $numberFormat(
                      Number(stockInformation.total_material_info.quantity ?? 0)
                    )
                  : 0
              }}
              kg</span
            >
          </td>
        </tr>
      </template>
      <template v-else>
        <tr>
          <td colspan="5">No Data.</td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { WarehouseStockInformation } from "@/services/warehouse/type";

export default defineComponent({
  name: "warehouse-material-information-list",
  props: {
    stockInformation: {
      type: Object as () => WarehouseStockInformation,
      required: true,
    },
  },
});
</script>
