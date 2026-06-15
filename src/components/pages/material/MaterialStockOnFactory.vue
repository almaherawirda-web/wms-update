<template>
  <table class="table table-bordered">
    <thead>
      <tr class="bg-light-primary text-center">
        <th class="w-50px">#</th>
        <th>Factory</th>
        <th>Stock</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="(stock, index) in stocks" :key="index">
        <tr>
          <td class="text-center">{{ index + 1 }}</td>
          <td>{{ stock.factory }}</td>
          <td class="text-end">
            {{ $numberFormat(stock.material_qty ?? 0) }}
            <small class="text-muted">{{ stock.material_uom }}</small>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { MaterialStockFactory } from "@/services/material/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "material-stock-on-factory",
  components: {},
  props: {
    materialUuid: {
      type: String,
      required: false,
      default: "",
    },
    stockType: {
      type: String,
      required: true,
      default: "pallet",
    },
  },
  setup(props) {
    const materialStore = useMaterialStore();
    const stocks = ref<MaterialStockFactory[]>([]);

    const getStock = () => {
      if (props.stockType) {
        materialStore
          .getMaterialStockOnFactory(props.materialUuid ?? "")
          .then((response) => {
            stocks.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    onMounted(() => {
      if (props.materialUuid) {
        getStock();
      }
    });

    watch(
      () => props.materialUuid,
      () => {
        getStock();
      }
    );

    return {
      stocks,
    };
  },
});
</script>
