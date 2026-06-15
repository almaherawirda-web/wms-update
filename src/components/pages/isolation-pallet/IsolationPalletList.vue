<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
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
        :data="pallets"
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
        <template v-slot:pallet_number="{ row: data }">
          <div class="d-block ps-4">
            <span class="badge" :class="`badge-${data.status_color}`">{{
              data.status_label
            }}</span>
          </div>
          <span class="text-black ps-4">{{ data.pallet_number }}</span>
        </template>
        <template v-slot:location="{ row: data }">
          {{ data.location ?? "-" }}
        </template>
        <template v-slot:coordinate="{ row: data }">
          {{ data.coordinate ?? "-" }}
        </template>
        <template v-slot:time_in="{ row: data }">
          <span v-if="$dateFormat(data.time_in) === '01-01-1997'"> - </span>
          <span v-else>
            {{
              data.time_in
                ? `${$dateFormat(data.time_in)} ${$timeFormat(data.time_in)}`
                : "-"
            }}
          </span>
        </template>
        <template v-slot:line="{ row: data }">
          {{ data.line }}
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/isolation-pallets/${data.uuid}`"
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
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { FinishedGoodsPalletProperties } from "@/services/finished-goods/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";

export default defineComponent({
  name: "isolation-pallet-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Pallet Number",
        columnLabel: "pallet_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Location",
        columnLabel: "location",
      },
      {
        columnName: "Coordinate",
        columnLabel: "coordinate",
      },
      {
        columnName: "Time In",
        columnLabel: "time_in",
      },
      {
        columnName: "Line",
        columnLabel: "line",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const finishedGoodsStore = useFinishedGoodsStore();
    const pallets = ref<FinishedGoodsPalletProperties[]>([]);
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

    const fetchPallet = () => {
      finishedGoodsStore
        .fetchIsolationPallet(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          pallets.value = response.data.data.records;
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
      fetchPallet();
    };

    watchEffect(fetchPallet);

    return {
      tableHeader,
      pallets,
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
