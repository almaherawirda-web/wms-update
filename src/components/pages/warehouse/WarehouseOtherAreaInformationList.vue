<template>
  <table class="table table-bordered">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center">Location</th>
        <th class="text-center w-100px">Full Pallet</th>
        <th class="text-center w-100px">Half Pallet</th>
        <th class="text-center w-100px">Bag</th>
        <th class="text-center w-100px">Kg</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="py-0">Floor</td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.floor === "object" &&
            typeof stockInformation.others.floor.full_pallet
              ? $numberFormat(
                  Number(stockInformation.others.floor.full_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.floor === "object" &&
            typeof stockInformation.others.floor.half_pallet
              ? $numberFormat(
                  Number(stockInformation.others.floor.half_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.floor === "object" &&
            typeof stockInformation.others.floor.bag
              ? $numberFormat(Number(stockInformation.others.floor.bag ?? 0))
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.floor === "object" &&
            typeof stockInformation.others.floor.stock
              ? $numberFormat(Number(stockInformation.others.floor.stock ?? 0))
              : 0
          }}
        </td>
      </tr>
      <tr>
        <td class="py-0">Formula Room</td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.formula_room === "object" &&
            typeof stockInformation.others.formula_room.full_pallet
              ? $numberFormat(
                  Number(stockInformation.others.formula_room.full_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.formula_room === "object" &&
            typeof stockInformation.others.formula_room.half_pallet
              ? $numberFormat(
                  Number(stockInformation.others.formula_room.half_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.formula_room === "object" &&
            typeof stockInformation.others.formula_room.bag
              ? $numberFormat(
                  Number(stockInformation.others.formula_room.bag ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.formula_room === "object" &&
            typeof stockInformation.others.formula_room.stock
              ? $numberFormat(
                  Number(stockInformation.others.formula_room.stock ?? 0)
                )
              : 0
          }}
        </td>
      </tr>
      <tr>
        <td class="py-0">Chiller</td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.chiller === "object" &&
            typeof stockInformation.others.chiller.full_pallet
              ? $numberFormat(
                  Number(stockInformation.others.chiller.full_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.chiller === "object" &&
            typeof stockInformation.others.chiller.half_pallet
              ? $numberFormat(
                  Number(stockInformation.others.chiller.half_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.chiller === "object" &&
            typeof stockInformation.others.chiller.bag
              ? $numberFormat(Number(stockInformation.others.chiller.bag ?? 0))
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.chiller === "object" &&
            typeof stockInformation.others.chiller.stock
              ? $numberFormat(
                  Number(stockInformation.others.chiller.stock ?? 0)
                )
              : 0
          }}
        </td>
      </tr>
      <tr>
        <td class="py-0">Freezer</td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.freezer === "object" &&
            typeof stockInformation.others.freezer.full_pallet
              ? $numberFormat(
                  Number(stockInformation.others.freezer.full_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.freezer === "object" &&
            typeof stockInformation.others.freezer.half_pallet
              ? $numberFormat(
                  Number(stockInformation.others.freezer.half_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.freezer === "object" &&
            typeof stockInformation.others.freezer.bag
              ? $numberFormat(Number(stockInformation.others.freezer.bag ?? 0))
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.freezer === "object" &&
            typeof stockInformation.others.freezer.stock
              ? $numberFormat(
                  Number(stockInformation.others.freezer.stock ?? 0)
                )
              : 0
          }}
        </td>
      </tr>
      <tr>
        <td class="py-0">Other</td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.other === "object" &&
            typeof stockInformation.others.other.full_pallet
              ? $numberFormat(
                  Number(stockInformation.others.other.full_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.other === "object" &&
            typeof stockInformation.others.other.half_pallet
              ? $numberFormat(
                  Number(stockInformation.others.other.half_pallet ?? 0)
                )
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.other === "object" &&
            typeof stockInformation.others.other.bag
              ? $numberFormat(Number(stockInformation.others.other.bag ?? 0))
              : 0
          }}
        </td>
        <td class="py-0 text-center">
          {{
            typeof stockInformation === "object" &&
            typeof stockInformation.others === "object" &&
            typeof stockInformation.others.other === "object" &&
            typeof stockInformation.others.other.stock
              ? $numberFormat(Number(stockInformation.others.other.stock ?? 0))
              : 0
          }}
        </td>
      </tr>

      <tr>
        <td class="text-end">
          <span class="fw-bolder">Total</span>
        </td>
        <td class="text-center">
          <span class="fw-bolder">{{
            typeof stockInformation === "object" &&
            typeof stockInformation.total_other_info === "object"
              ? $numberFormat(
                  Number(stockInformation.total_other_info.full_pallet ?? 0)
                )
              : 0
          }}</span>
        </td>
        <td class="text-center">
          <span class="fw-bolder">{{
            typeof stockInformation === "object" &&
            typeof stockInformation.total_other_info === "object"
              ? $numberFormat(
                  Number(stockInformation.total_other_info.half_pallet ?? 0)
                )
              : 0
          }}</span>
        </td>
        <td class="text-center">
          <span class="fw-bolder">{{
            typeof stockInformation === "object" &&
            typeof stockInformation.total_other_info === "object"
              ? $numberFormat(
                  Number(stockInformation.total_other_info.bag ?? 0)
                )
              : 0
          }}</span>
        </td>
        <td class="text-center">
          <span class="fw-bolder">{{
            typeof stockInformation === "object" &&
            typeof stockInformation.total_other_info === "object"
              ? $numberFormat(
                  Number(stockInformation.total_other_info.quantity ?? 0)
                )
              : 0
          }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { WarehouseStockInformation } from "@/services/warehouse/type";

export default defineComponent({
  name: "warehouse-other-area-information-list",
  props: {
    stockInformation: {
      type: Object as () => WarehouseStockInformation,
      required: true,
    },
  },
});
</script>
