<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <!-- -->
    </div>

    <div class="card-body pt-3">
      <div class="row mb-5">
        <div class="col-12 col-md-6"></div>
        <div class="col-12 col-md-6">
          <div class="input-group">
            <input
              type="text"
              class="form-control border-end-0"
              placeholder="Search"
              aria-label="Search"
              aria-describedby="basic-addon2"
            />
            <span class="input-group-text bg-transparent" id="basic-addon2">
              <i class="fas fa-search fs-4"></i>
            </span>
          </div>
        </div>
      </div>

      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary fw-bolder">
            <td class="w-50px">No.</td>
            <td>Production Number</td>
            <td class="text-center">SKU</td>
            <td class="text-center">Total Carton</td>
            <td class="text-center">Total Pack</td>
            <td></td>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in list" :key="index">
            <td class="text-center">{{ index + 1 }}</td>
            <td>{{ item.productionNumber }}</td>
            <td class="w-250px text-center">{{ item.sku }}</td>
            <td class="w-200px text-center">
              {{ $numberFormat(item.totalCarton ?? 0) }}
            </td>
            <td class="w-200px text-center">
              {{ $numberFormat(item.totalPack ?? 0) }}
            </td>
            <td class="w-100px text-center">
              <RouterLink
                :to="`/warehouse/finished-goods/${item.uuid}`"
                class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
              >
                <KTIcon icon-name="folder" icon-class="fs-3" />
              </RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import type { WarehouseFinishedGoods } from "@/services/warehouse-finished-goods/type";

export default defineComponent({
  name: "warehouse-finished-goods-list",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const list = ref<WarehouseFinishedGoods[]>([
      {
        uuid: "b3d5d7fc-e1c7-4c2a-bb3b-4e8fd3c098d6",
        productionNumber: "UHT115CCI322W10001",
        sku: "UHT115C",
        totalCarton: 178000,
        totalPack: 178000 * 40,
      },
      {
        uuid: "f2e3c98e-0e7b-4a3e-a3c1-2d6e8b0f4b20",
        productionNumber: "UHT115CCI322W10002",
        sku: "UHT115C",
        totalCarton: 170500,
        totalPack: 170500 * 40,
      },
      {
        uuid: "a5b0a19e-b55c-43e2-913b-0c56a7cc0bb9",
        productionNumber: "UHT115CCI322W10003",
        sku: "UHT115C",
        totalCarton: 168000,
        totalPack: 168000 * 40,
      },
      {
        uuid: "7e2f3b59-c341-47dc-bad6-3fcfcaa3d13c",
        productionNumber: "UHT115CCI322W10004",
        sku: "UHT115C",
        totalCarton: 174000,
        totalPack: 174000 * 40,
      },
      {
        uuid: "c4aa0125-d9f7-4d30-9cfd-0df68df9acb4",
        productionNumber: "UHT115CCI322W10005",
        sku: "UHT115C",
        totalCarton: 176000,
        totalPack: 176000 * 40,
      },
    ]);

    return {
      list,
    };
  },
});
</script>
