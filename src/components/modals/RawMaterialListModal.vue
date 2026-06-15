<template>
  <div
    class="modal fade"
    id="raw-material-list-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Raw Material List</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-10 px-lg-10">
          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center align-middle w-50px" rowspan="2">No.</th>
                <th class="text-center align-middle" rowspan="2">
                  Raw Material ID
                </th>
                <th class="text-center align-middle" rowspan="2">Lot</th>
                <th class="text-center align-middle" rowspan="2">Material</th>
                <th class="text-center align-middle" rowspan="2">
                  Expired Date
                </th>
                <th class="text-center align-middle" rowspan="2">
                  Available Stock
                </th>
                <th class="text-center" colspan="4">Spec</th>
              </tr>
              <tr class="bg-light-primary">
                <th class="text-center w-100px">Group</th>
                <th class="text-center w-100px">Protein</th>
                <th class="text-center w-100px">Fat</th>
                <th class="text-center w-100px">Total Solid</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(material, index) in materials" :key="index">
                <tr role="button" @click="onSelectMaterial(material)">
                  <td class="text-center">{{ index + 1 }}</td>
                  <td class="text-center">{{ material.raw_material_id }}</td>
                  <td class="text-center">{{ material.lot }}</td>
                  <td class="text-center">{{ material.material }}</td>
                  <td class="text-center">{{ material.expired_date }}</td>
                  <td class="text-center">{{ material.available_stock }}</td>
                  <td class="text-center">{{ material.spec_group }}</td>
                  <td class="text-center">{{ material.spec_protein }}</td>
                  <td class="text-center">{{ material.spec_fat }}</td>
                  <td class="text-center">{{ material.spec_total_solid }}</td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { RawMaterialList } from "@/services/material/type";

export default defineComponent({
  name: "raw-material-list-modal",
  components: {},
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["close-modal", "select-material"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    const materials = ref<RawMaterialList[]>([
      {
        raw_material_id: "RM-241104-001",
        lot: "8819-01",
        material: "Refine Sugar",
        expired_date: "2025-11-30",
        available_stock: 1500,
        spec_group: "A",
        spec_protein: "0",
        spec_fat: "0",
        spec_total_solid: "99.99",
      },
      {
        raw_material_id: "RM-241104-002",
        lot: "55213-02",
        material: "Refine Sugar",
        expired_date: "2025-11-30",
        available_stock: 300,
        spec_group: "A",
        spec_protein: "0",
        spec_fat: "0",
        spec_total_solid: "99.99",
      },
      {
        raw_material_id: "RM-241104-003",
        lot: "991-01",
        material: "Refine Sugar",
        expired_date: "2025-11-30",
        available_stock: 300,
        spec_group: "A",
        spec_protein: "0",
        spec_fat: "0",
        spec_total_solid: "99.99",
      },
      {
        raw_material_id: "RM-241009-011",
        lot: "7738-01",
        material: "SMP",
        expired_date: "2025-10-21",
        available_stock: 500,
        spec_group: "D",
        spec_protein: "33.74",
        spec_fat: "0.47",
        spec_total_solid: "98.27",
      },
      {
        raw_material_id: "RM-241009-012",
        lot: "113-01",
        material: "SMP",
        expired_date: "2025-10-21",
        available_stock: 600,
        spec_group: "C",
        spec_protein: "33.74",
        spec_fat: "0.47",
        spec_total_solid: "99.27",
      },
      {
        raw_material_id: "RM-241009-013",
        lot: "55-01",
        material: "SMP",
        expired_date: "2025-10-21",
        available_stock: 1000,
        spec_group: "B",
        spec_protein: "34.74",
        spec_fat: "0.50",
        spec_total_solid: "98.30",
      },
    ]);

    const onSelectMaterial = (material: RawMaterialList) => {
      emit("select-material", material);
    };

    return {
      materials,
      onSelectMaterial,
      onClose,
    };
  },
});
</script>
