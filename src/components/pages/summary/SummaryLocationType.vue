<template>
  <div class="card">
    <div class="card-body">
      <table class="table table-row-dashed">
        <thead>
          <tr class="text-center">
            <th class="w-50 text-start text-muted">Location</th>
            <th class="bg-light-primary">Full Pallet</th>
            <th class="bg-light-primary">Half Pallet</th>
            <th class="bg-light-primary">Qty (kg)</th>
            <th class="bg-light-success">Occupied</th>
            <th class="bg-light-success">Available</th>
            <th class="bg-light-success">Total</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in data" :key="index">
            <tr>
              <td class="fw-bold">{{ item.name }}</td>
              <td class="text-center">
                {{ $numberFormat(item.full_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.half_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.qty ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.occupied ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.available ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.total ?? 0) }}
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr class="text-muted">
            <th class="fw-bolder text-black text-end">Total</th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.full_pallet ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.half_pallet ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.qty ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.occupied ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.available ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalData.total ?? 0) }}
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent } from "vue";

export default defineComponent({
  name: "summary-location-type",
  setup() {
    const data = [
      {
        id: 1,
        name: "Rack",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 1236,
        total: 1236,
      },
      {
        id: 2,
        name: "Over Racking High",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 33,
        total: 33,
      },
      {
        id: 3,
        name: "Dispatch Pallet Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 22,
        total: 22,
      },
      {
        id: 4,
        name: "Receiving Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 28,
        total: 28,
      },
      {
        id: 5,
        name: "Chiller Area 10'",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 122,
        total: 122,
      },
      {
        id: 6,
        name: "Chiller Area 7'",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 66,
        total: 66,
      },
      {
        id: 7,
        name: "Freezer Area -18'",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 30,
        total: 30,
      },
      {
        id: 8,
        name: "Packing Material",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 207,
        total: 207,
      },
      {
        id: 9,
        name: "FG Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 237,
        total: 237,
      },
      {
        id: 10,
        name: "1 Week PSA",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 240,
        total: 240,
      },
      {
        id: 11,
        name: "Others",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 249,
        total: 249,
      },
      {
        id: 13,
        name: "Floor",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
        occupied: 0,
        available: 300,
        total: 300,
      },
    ];
    const totalData = computed(() => {
      return data.reduce(
        (acc, item) => {
          acc.full_pallet += item.full_pallet ?? 0;
          acc.half_pallet += item.half_pallet ?? 0;
          acc.qty += item.qty ?? 0;
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        {
          full_pallet: 0,
          half_pallet: 0,
          qty: 0,
          occupied: 0,
          available: 0,
          total: 0,
        }
      );
    });

    return {
      data,
      totalData,
    };
  },
});
</script>
