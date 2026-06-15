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
        :data="warehouses"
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
        <template v-slot:warehouse_number="{ row: data }">
          <span class="text-black ps-4">{{ data.warehouse_number }}</span>
        </template>
        <template v-slot:warehouse_id="{ row: data }">
          {{ data.warehouse_id }}
        </template>
        <template v-slot:factory="{ row: data }">
          {{ data.factory }}
        </template>
        <template v-slot:qty="{ row: data }">
          {{ $numberFormat(data.total_quantity ?? 0) }} kg
        </template>
        <template v-slot:spec="{ row: data }">
          <div class="d-flex flex-column">
            <div class="d-flex gap-2">
              <span>Fat:</span>
              <span class="fw-bold text-black">{{ data.total_fat }}</span>
            </div>
            <div class="d-flex gap-2">
              <span>Protein :</span>
              <span class="fw-bold text-black">{{ data.total_protein }}</span>
            </div>
          </div>
        </template>
        <template v-slot:expired_date="{ row: data }">
          {{ $dateFormat(data.expired_date) }}
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`report-fresh-milks/${data.warehouse_number}`"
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
import errorHandler from "@/services/ErrorService";
import { useWarehouseReportStore } from "@/services/warehouse-report/WarehouseReportService";
import type { WarehouseReportFreshMilkProperties } from "@/services/warehouse-report/type";

export default defineComponent({
  name: "warehouse-report-fresh-milk-list",
  components: {
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Warehouse Number",
        columnLabel: "warehouse_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Warehouse ID",
        columnLabel: "warehouse_id",
      },
      {
        columnName: "Factory",
        columnLabel: "factory",
      },
      {
        columnName: "Qty",
        columnLabel: "qty",
      },
      {
        columnName: "Spec",
        columnLabel: "spec",
      },
      {
        columnName: "Expired Date",
        columnLabel: "expired_date",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const warehouseReportStore = useWarehouseReportStore();
    const warehouses = ref<WarehouseReportFreshMilkProperties[]>([]);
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
      warehouseReportStore
        .fetchFreshMilk(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          warehouses.value = response.data.data.records;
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
      warehouses,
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
