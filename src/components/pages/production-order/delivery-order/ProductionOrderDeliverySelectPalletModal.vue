<template>
  <PalletSelect :is-open="isOpen" @close="onClose">
    <div class="mt-5">
      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th @click="toggleSort('pallet_number')" class="cursor-pointer">
              Pallet
              <span v-if="sortKey === 'pallet_number'">
                {{ sortOrder === "asc" ? "▲" : "▼" }}
              </span>
            </th>
            <th>Lot</th>
            <th>Quantity</th>
            <th>Bag</th>
            <th @click="toggleSort('is_half_pallet')" class="cursor-pointer">
              Half Pallet?
            </th>
            <th @click="toggleSort('expired_at')" class="cursor-pointer">
              Expired Date
            </th>
            <th @click="toggleSort('protein')" class="cursor-pointer">
              Protein
            </th>
            <th>Fat</th>
            <th>Total Solid</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="item in filteredAndSorted"
            :key="item.pallet_number"
            :class="rowClasses(String(item.pallet_number ?? ''))"
            @click="selectPallet(item)"
          >
            <td>
              <div class="d-flex flex-column">
                <span class="fw-bolder">{{ item.pallet_number }}</span>
                <small>{{ $locationFormat(item.location) }}</small>
              </div>
            </td>
            <td>{{ item.lot }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ item.bag }}</td>
            <td>{{ item.is_half_pallet ? "Yes" : "No" }}</td>
            <td>{{ item.expired_at }}</td>
            <td>{{ item.protein }}</td>
            <td>{{ item.fat }}</td>
            <td>{{ item.total_solid }}</td>
            <td :class="`bg-${item.color}`">&nbsp;</td>
          </tr>
        </tbody>
      </table>
    </div>
  </PalletSelect>
</template>

<script lang="ts">
import { defineComponent, computed, ref } from "vue";
import PalletSelect from "@/components/pages/pallet/PalletSelect.vue";
import type {
  MaterialPalletList,
  ProteinPalletSorting,
} from "@/services/pallet/type";

export default defineComponent({
  name: "production-order-delivery-select-pallet-modal",
  components: { PalletSelect },
  props: {
    isOpen: { type: Boolean, required: true },
    pallets: { type: Array as () => MaterialPalletList[], required: true },
    selectedProteinRange: { type: Object as () => ProteinPalletSorting },
    selectedRows: { type: Array as () => string[], required: true },
  },

  emits: ["close", "select"],

  setup(props, { emit }) {
    const sortKey = ref<string | null>(null);
    const sortOrder = ref<"asc" | "desc">("asc");

    const toggleSort = (key: string) => {
      if (sortKey.value === key) {
        sortOrder.value = sortOrder.value === "asc" ? "desc" : "asc";
      } else {
        sortKey.value = key;
        sortOrder.value = "asc";
      }
    };

    const filteredAndSorted = computed(() => {
      let data = [...props.pallets];

      if (props.selectedProteinRange?.label) {
        data = data.filter(
          (i) =>
            Number(i.protein ?? 0) >= (props.selectedProteinRange?.min ?? 0) &&
            Number(i.protein ?? 0) <= (props.selectedProteinRange?.max ?? 0)
        );
      }

      if (!sortKey.value) return data;

      return data.sort((a: any, b: any) => {
        const A = a[sortKey.value!];
        const B = b[sortKey.value!];
        if (A == null) return 1;
        if (B == null) return -1;

        return sortOrder.value === "asc" ? (A > B ? 1 : -1) : A < B ? 1 : -1;
      });
    });

    const selectPallet = (item: MaterialPalletList) => {
      emit("select", item);
    };

    const rowClasses = (palletNumber: string) => {
      return props.selectedRows.includes(palletNumber)
        ? "bg-light-info text-white"
        : "";
    };

    const onClose = () => emit("close");

    return {
      sortKey,
      sortOrder,
      toggleSort,
      filteredAndSorted,
      selectPallet,
      rowClasses,
      onClose,
    };
  },
});
</script>
