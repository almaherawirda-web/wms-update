<template>
  <table class="table table-bordered">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center">Bank</th>
        <th class="text-center w-100px">Occupied</th>
        <th class="text-center w-100px">Available</th>
        <th class="text-center w-100px">Loc.</th>
      </tr>
    </thead>
    <tbody>
      <template
        v-if="
          typeof stockInformation === 'object' &&
          stockInformation.racks &&
          stockInformation.racks?.length > 0
        "
      >
        <tr v-for="(item, index) in stockInformation.racks" :key="index">
          <td class="py-0 text-center">
            {{ item.rack_name }}
          </td>
          <td class="py-0 text-center">
            {{ item.rack_occupied }}
          </td>
          <td class="py-0 text-center">
            {{ item.rack_available }}
          </td>
          <td class="py-0 text-center">
            {{ item.rack_total }}
          </td>
        </tr>
        <tr>
          <td class="text-end">
            <span class="fw-bolder">Total</span>
          </td>
          <td class="text-center">
            {{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_rack_info === "object"
                ? $numberFormat(
                    Number(stockInformation.total_rack_info.occupied ?? 0)
                  )
                : 0
            }}
          </td>
          <td class="text-center">
            {{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_rack_info === "object"
                ? $numberFormat(
                    Number(stockInformation.total_rack_info.available ?? 0)
                  )
                : 0
            }}
          </td>
          <td class="text-center">
            {{
              typeof stockInformation === "object" &&
              typeof stockInformation.total_rack_info === "object"
                ? $numberFormat(
                    Number(stockInformation.total_rack_info.total ?? 0)
                  )
                : 0
            }}
          </td>
        </tr>
      </template>
      <template v-else>
        <tr>
          <td colspan="4">No Data.</td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { WarehouseStockInformation } from "@/services/warehouse/type";

export default defineComponent({
  name: "warehouse-rack-information-list",
  props: {
    stockInformation: {
      type: Object as () => WarehouseStockInformation,
      required: true,
    },
  },
});
</script>
