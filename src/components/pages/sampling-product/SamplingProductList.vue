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
        :data="samplingProducts"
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
        <template v-slot:sampling_number="{ row: data }">
          <span class="text-black ps-4">{{ data.number }}</span>
        </template>
        <template v-slot:sampling_date="{ row: data }">
          {{ $dateFormat(data.created_at) }} {{ $timeFormat(data.created_at) }}
        </template>
        <template v-slot:sampling_by="{ row: data }">
          {{ data.created_by }}
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/sampling-products/${data.uuid}`"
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
import { useSamplingProductStore } from "@/services/sampling-product/SamplingProductService";
import type { FinishedGoodsSamplingProperties } from "@/services/sampling-product/type";

export default defineComponent({
  name: "sampling-product-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Sampling Number",
        columnLabel: "sampling_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Sampling Date",
        columnLabel: "sampling_date",
      },
      {
        columnName: "Sampling By",
        columnLabel: "sampling_by",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const samplingProductStore = useSamplingProductStore();
    const samplingProducts = ref<FinishedGoodsSamplingProperties[]>([]);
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

    const fetchSamplingProduct = () => {
      samplingProductStore
        .fetchSamplingProduct(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          samplingProducts.value = response.data.data.records;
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
      fetchSamplingProduct();
    };

    watchEffect(fetchSamplingProduct);

    return {
      tableHeader,
      samplingProducts,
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
