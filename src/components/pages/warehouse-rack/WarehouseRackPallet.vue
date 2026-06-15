<template>
  <div class="card card-dashed">
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Pallet</span>
        <span class="text-muted mt-1 fw-semibold fs-7"
          >Materials stored in pallet</span
        >
      </h3>
    </div>

    <div class="card-body py-3">
      <div class="table-responsive">
        <table class="table align-middle gs-0 gy-4">
          <thead>
            <tr class="fw-bold text-muted bg-light">
              <th class="min-w-50px rounded-start ps-4"></th>
              <th class="min-w-300px">Name</th>
              <th class="min-w-125px">Position</th>
              <th class="min-w-125px">Status</th>
              <th class="min-w-200px">Material</th>
              <th class="min-w-150px text-center rounded-end">Expired Date</th>
            </tr>
          </thead>

          <tbody>
            <template v-for="(item, index) in list" :key="index">
              <tr>
                <td class="text-center">
                  <RouterLink
                    :to="`/pallets/${item.id}`"
                    class="btn-active-color-primary btn-sm px-4 me-2"
                  >
                    <KTIcon icon-name="search-list" class="fs-3"></KTIcon>
                  </RouterLink>
                </td>
                <td>
                  <a
                    href="#"
                    class="text-gray-900 fw-bold text-hover-primary mb-1 fs-6"
                    >{{ item.name }}</a
                  >
                  <span class="text-muted fw-semibold text-muted d-block fs-7"
                    >ID: {{ item.id }}</span
                  >
                </td>
                <td>{{ item.position }}</td>
                <td>{{ item.status }}</td>
                <td>{{ item.material }}</td>
                <td class="text-center">{{ item.expired_date }}</td>
              </tr>
            </template>
          </tbody>
          <!--end::Table body-->
        </table>
        <!--end::Table-->
      </div>
      <!--end::Table container-->
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { getAssetPath } from "@/core/helpers/assets";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "warehouse-rack-pallet",
  components: { KTIcon },
  setup() {
    const list = [
      {
        id: "a5b1f3d2-4f7c-43f1-bb69-35c1e403b5e1",
        name: "001",
        position: "Rack 1",
        material: "Full Cream Milk Powder",
        qty: "50 Bag",
        expired_date: "2025-01-10 10:00:00",
        status: 1,
      },
      {
        id: "c4f023de-8b3e-4937-9e9f-2f467c2b6e57",
        name: "002",
        position: "Rack 2",
        material: "Skim Milk Powder",
        qty: "30 Bag",
        expired_date: "2025-02-15 12:30:00",
        status: 1,
      },
      {
        id: "fdc1f2d8-8c0d-4a59-bbae-c9208b014eba",
        name: "003",
        position: "Rack 3",
        material: "Sweetened Condensed Milk",
        qty: "40 Bag",
        expired_date: "2025-03-20 15:45:00",
        status: 1,
      },
      {
        id: "5d2eb673-e8a1-4c12-bb0d-f0126c283ed8",
        name: "004",
        position: "Rack 4",
        material: "Evaporated Milk",
        qty: "20 Bag",
        expired_date: "2025-04-25 08:15:00",
        status: 1,
      },
      {
        id: "3a3ecf7d-3f78-488f-8967-fd2c2b9b30a7",
        name: "005",
        position: "Rack 5",
        material: "Whole Milk Powder",
        qty: "35 Bag",
        expired_date: "2025-05-10 11:00:00",
        status: 1,
      },
      {
        id: "7f81d8d7-9535-46c2-b3f0-7147b4c1e89a",
        name: "006",
        position: "Rack 6",
        material: "Butter Milk Powder",
        qty: "45 Bag",
        expired_date: "2025-06-15 14:30:00",
        status: 1,
      },
      {
        id: "3c2ed0f1-9a3e-44c1-b3d9-9f09e37f42d4",
        name: "007",
        position: "Rack 7",
        material: "Liquid Dairy Milk",
        qty: "25 Bag",
        expired_date: "2025-07-20 09:00:00",
        status: 1,
      },
      {
        id: "9e1f07a8-24b4-48af-b0b3-e0b5982a2ccf",
        name: "008",
        position: "Rack 8",
        material: "Cream Milk Powder",
        qty: "60 Bag",
        expired_date: "2025-08-25 16:45:00",
        status: 1,
      },
      {
        id: "7b8a3f1d-e1e4-4be7-a4d7-1cf2727c8d75",
        name: "009",
        position: "Rack 9",
        material: "Flavored Milk Powder",
        qty: "50 Bag",
        expired_date: "2025-09-30 18:30:00",
        status: 1,
      },
      {
        id: "eac1bf5d-d354-4f7a-b7a7-66d2e5d1e7e1",
        name: "010",
        position: "Rack 10",
        material: "Non-Fat Dry Milk",
        qty: "55 Bag",
        expired_date: "2025-10-05 20:00:00",
        status: 1,
      },
    ];

    return {
      list,
      getAssetPath,
    };
  },
});
</script>
