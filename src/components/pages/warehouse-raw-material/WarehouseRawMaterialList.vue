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
        :data="rawMaterials"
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
          <span class="text-black ps-4">{{ data.po_number }}</span>
        </template>
        <template v-slot:delivery_number="{ row: data }">
          {{ data.delivery_number }}
        </template>
        <template v-slot:rm_number="{ row: data }">
          {{ data.material_number }}
        </template>
        <template v-slot:material="{ row: data }">
          {{ data.name }}
        </template>
        <template v-slot:qty="{ row: data }">
          <div class="text-end">
            {{ $numberFormat(data.quantity) }} {{ data.uom }}
          </div>
        </template>
        <template v-slot:status="{ row: data }">
          <span>
            <i
              :class="`text-${data.status_color}`"
              class="fas fa-circle fs-7 me-2"
            ></i>
            {{ data.status_label }}
          </span>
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
import { useRawMaterialStore } from "@/services/raw-material/RawMaterialService";
import type { RawMaterialProperties } from "@/services/raw-material/type";

export default defineComponent({
  name: "warehouse-raw-material-list",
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
        columnName: "Material",
        columnLabel: "material",
      },
      {
        columnName: "Qty",
        columnLabel: "qty",
        columnStyle: "text-center",
      },
      {
        columnName: "",
        columnLabel: "status",
      },
    ]);

    const rawMaterialStore = useRawMaterialStore();
    const rawMaterials = ref<RawMaterialProperties[]>([]);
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

    const fetchRawMaterial = () => {
      rawMaterialStore
        .fetchRawMaterial(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          rawMaterials.value = response.data.data.records;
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
      fetchRawMaterial();
    };

    watchEffect(fetchRawMaterial);

    return {
      tableHeader,
      rawMaterials,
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
