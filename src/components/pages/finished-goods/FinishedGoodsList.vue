<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6"></div>
      <div class="col-12 col-lg-6">
        <div class="input-group">
          <input
            @keyup.enter="onSearch"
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

    <div class="card-body pt-3">
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="finishedGoods"
        :loading="loading"
        :items-per-page="options.length"
        :sort-order="options.sort"
        :sort-label="options.sortColumn"
        :current-page="options.page"
        :total="totalData"
        :total-per-page="totalPerPage"
        @page-change="onPageChange"
        @on-items-per-page-change="onItemPerPageChange"
        @on-sort="onSort"
      >
        <template v-slot:production_number="{ row: data }">
          <span class="text-black ps-4">{{ data.production_number }}</span>
        </template>
        <template v-slot:factory="{ row: data }">
          {{ data.factory }}
        </template>
        <template v-slot:sku_code="{ row: data }">
          {{ data.sku_code }}
        </template>
        <template v-slot:qty="{ row: data }">
          <div class="flex text-end">
            <span class="text-black pe-1">{{
              $numberFormat(data.total_pallet ?? 0)
            }}</span>
            <small>pallet</small>
          </div>
          <div class="flex text-end">
            <span class="text-black pe-1">{{
              $numberFormat(data.total_carton ?? 0)
            }}</span>
            <small>ctn</small>
          </div>
          <div class="flex text-end">
            <span class="text-black pe-1">{{
              $numberFormat(data.total_pack ?? 0)
            }}</span>
            <small>pack</small>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/finished-goods/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { FinishedGoodsProperties } from "@/services/finished-goods/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "finished-goods-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Production Number",
        columnLabel: "production_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Factory",
        columnLabel: "factory",
      },
      {
        columnName: "SKU Code",
        columnLabel: "sku_code",
      },
      {
        columnName: "Quantity",
        columnLabel: "qty",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const finishedGoodsStore = useFinishedGoodsStore();
    const finishedGoods = ref<FinishedGoodsProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });

    function fetchFinishedGoods() {
      finishedGoodsStore
        .fetchFinishedGoods(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          finishedGoods.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const onPageChange = (pageNumber) => {
      options.value.page = pageNumber;
    };

    const onItemPerPageChange = (total) => {
      options.value.length = total;
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    const onSearch = (event) => {
      searchQuery.value = event.target.value;
      fetchFinishedGoods();
    };

    watchEffect(fetchFinishedGoods);

    return {
      tableHeader,
      finishedGoods,
      loading,
      options,
      totalData,
      totalPerPage,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
    };
  },
});
</script>
