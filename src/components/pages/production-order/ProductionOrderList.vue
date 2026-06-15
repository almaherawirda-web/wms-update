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
        :data="productionOrders"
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
        <template v-slot:order_number="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <span class="text-black fw-bolder">{{ data.order_number }}</span>
            <small class="d-block">{{ data.factory }}</small>
            <small class="d-block">PSA: {{ data.psa ?? "-" }}</small>
          </div>
        </template>
        <template v-slot:materials="{ row: data }">
          <div class="d-flex flex-column">
            <div
              v-for="(item, index) in data.materials"
              :key="index"
              class="d-flex"
            >
              <span
                class="badge badge-light-primary d-flex align-items-center gap-2 px-3 py-2"
              >
                <span class="fw-bold">
                  {{ item.name }}: {{ $numberFormat(item.quantity) }}
                </span>
                <span>|</span>
                <template v-for="(spec, index2) in item.specs" :key="index2">
                  <span class="text-muted">{{ spec.name }}:</span>
                  <span>{{ spec.value }};</span>
                </template>
              </span>
            </div>
          </div>
        </template>
        <template v-slot:info="{ row: data }">
          <div class="row">
            <div class="col-6">
              <div class="d-flex gap-3">
                <small class="text-muted">Year:</small>
                <small class="text-black">{{ data.year }}</small>
              </div>
              <div class="d-flex gap-3">
                <small class="text-muted">Month:</small>
                <small class="text-black">{{ data.month }}</small>
              </div>
              <div class="d-flex gap-3">
                <small class="text-muted">Week:</small>
                <small class="text-black">{{ data.week }}</small>
              </div>
            </div>
            <div class="col-6">
              <div class="d-flex gap-3">
                <small class="text-muted">Batch:</small>
                <small class="text-black">{{ data.batch }}</small>
              </div>
              <div class="d-flex gap-3">
                <small class="text-muted">priority:</small>
                <small class="text-black">{{ data.priority }}</small>
              </div>
            </div>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5"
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
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import type { ProductionOrderProperties } from "@/services/production-order/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "production-order-list",
  components: {
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Order Number",
        columnLabel: "order_number",
        sortEnabled: true,
        columnStyle: "ps-4",
        columnWidth: 200,
      },
      {
        columnName: "Material",
        columnLabel: "materials",
        columnWidth: 250,
      },
      {
        columnName: "Production",
        columnLabel: "info",
        columnWidth: 250,
      },
      {
        columnName: "",
        columnLabel: "actions",
        columnWidth: 50,
      },
    ]);

    const productionOrderStore = useProductionOrderStore();
    const productionOrders = ref<ProductionOrderProperties[]>([]);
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

    const fetchProductionOrder = () => {
      productionOrderStore
        .fetchProductionOrder(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          productionOrders.value = response.data.data.records;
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
      options.value.page = 1;
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    const onSearch = (event) => {
      searchQuery.value = event.target.value;
      fetchProductionOrder();
    };

    watchEffect(fetchProductionOrder);

    return {
      tableHeader,
      productionOrders,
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
