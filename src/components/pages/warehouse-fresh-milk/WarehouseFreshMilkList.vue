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
        :data="freshMilks"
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
        <template v-slot:po_number="{ row: data }">
          <div class="ps-4 d-flex flex-column">
            <div>
              <span class="badge" :class="`badge-light-${data.status_color}`">{{
                data.status_label
              }}</span>
            </div>
            <span class="text-black">{{ data.po_number }}</span>
          </div>
        </template>
        <template v-slot:delivery_number="{ row: data }">
          {{ data.delivery_number }}
        </template>
        <template v-slot:rm_number="{ row: data }">
          {{ data.raw_material_number }}
        </template>
        <template v-slot:warehouse="{ row: data }">
          {{ data.warehouse }}
        </template>
        <template v-slot:qty="{ row: data }">
          {{ $numberFormat(data.quantity) }}
        </template>
        <template v-slot:protein="{ row: data }">
          <span class="text-black">{{ data.protein }}</span>
        </template>
        <template v-slot:fat="{ row: data }">
          <span class="text-black">{{ data.fat }}</span>
        </template>
        <template v-slot:receiving_time="{ row: data }">
          <div class="d-flex flex-column">
            <small
              >Start: {{ $dateFormat(data.receiving_start) }}
              {{ $timeFormat(data.receiving_start) }}</small
            >
            <small
              >End: {{ $dateFormat(data.receiving_end) }}
              {{ $timeFormat(data.receiving_end) }}</small
            >
          </div>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import { useFreshMilkStore } from "@/services/fresh-milk/FreshMilkService";
import type { FreshMilkProperties } from "@/services/fresh-milk/type";

export default defineComponent({
  name: "warehouse-fresh-milk-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "PO Number",
        columnLabel: "po_number",
        columnStyle: "ps-4",
      },
      {
        columnName: "Delivery Number",
        columnLabel: "delivery_number",
      },
      {
        columnName: "RM Number",
        columnLabel: "rm_number",
      },
      {
        columnName: "Warehouse",
        columnLabel: "warehouse",
      },
      {
        columnName: "Qty",
        columnLabel: "qty",
      },
      {
        columnName: "Protein",
        columnLabel: "protein",
      },
      {
        columnName: "Fat",
        columnLabel: "fat",
      },
      {
        columnName: "Receiving Time",
        columnLabel: "receiving_time",
        columnStyle: "text-center",
      },
    ]);

    const freshMilkStore = useFreshMilkStore();
    const freshMilks = ref<FreshMilkProperties[]>([]);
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

    const fetchFreshMilk = () => {
      freshMilkStore
        .fetchFreshMilk(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          freshMilks.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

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
      fetchFreshMilk();
    };

    watchEffect(fetchFreshMilk);

    return {
      tableHeader,
      freshMilks,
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
