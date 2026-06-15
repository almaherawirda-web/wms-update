<template>
  <div
    class="modal fade"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between py-5"
        >
          <h2>Material Guide Form</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>
        <div class="modal-body py-lg-10 px-lg-10">
          <table class="table table-striped table-row-dashed">
            <thead>
              <tr class="text-muted">
                <th>Name</th>
                <th>Category</th>
                <th>Type</th>
                <th>UOM</th>
                <th class="w-150px">1 Item Weight</th>
                <th class="w-150px">On Pallet Type (UOM)</th>
                <th class="w-150px">Full Pallet Qty</th>
                <th class="w-150px">1 Item Sub Type (UOM)</th>
                <th class="w-150px">1 Item Sub Qty</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(item, index) in materials" :key="index">
                <tr>
                  <td>{{ item.name }}</td>
                  <td>{{ item.category }}</td>
                  <td>{{ item.type }}</td>
                  <td>{{ item.uom }}</td>
                  <td>{{ item.one_item_weight }} (kg)</td>
                  <td>{{ item.on_pallet_type }}</td>
                  <td>
                    {{ item.full_pallet_qty }} ({{ item.on_pallet_type }})
                  </td>
                  <td>{{ item.one_item_sub_type }}</td>
                  <td>
                    {{ item.one_item_sub_qty }} ({{ item.one_item_sub_type }})
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn border border-1" @click="onClose">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "material-guide-form-modal",
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    const materials = [
      {
        name: "UHT Choco 115ml",
        category: "Finished Goods Material",
        uom: "ltr",
        type: "General",
        on_pallet_type: "ctn",
        full_pallet_qty: 168,
        one_item_weight: 5.2,
        one_item_sub_qty: 40,
        one_item_sub_type: "pack",
      },
      {
        name: "SMP",
        category: "Raw Material",
        uom: "kg",
        type: "General",
        on_pallet_type: "bag",
        full_pallet_qty: 40,
        one_item_weight: 25,
        one_item_sub_qty: 0,
        one_item_sub_type: "-",
      },
      {
        name: "Straw",
        category: "Packaging Material",
        uom: "kg",
        type: "General",
        on_pallet_type: "ctn",
        full_pallet_qty: 20,
        one_item_weight: 8,
        one_item_sub_qty: 20000,
        one_item_sub_type: "pcs",
      },
    ];

    return {
      materials,
      onClose,
    };
  },
});
</script>
