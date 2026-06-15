<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6">
        <select
          class="form-select"
          v-model="selectedWarehouseUuid"
          @change="onWarehouseChange"
        >
          <option value="">-- Select Warehouse --</option>
          <option v-for="wh in warehouses" :key="wh.uuid" :value="wh.uuid">
            {{ wh.name }}
          </option>
        </select>
      </div>
      <div class="col-12 col-lg-6">
        <div class="input-group">
          <input
            @keyup.enter="onSearch"
            type="text"
            class="form-control border-end-0"
            placeholder="Search"
            :disabled="!selectedWarehouseUuid"
          />
          <span class="input-group-text bg-transparent">
            <i class="fas fa-search fs-4"></i>
          </span>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <div
        v-if="!selectedWarehouseUuid"
        class="text-center text-muted py-10 fs-6"
      >
        Please select a warehouse to view special locations.
      </div>

      <Datatable
        v-else
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="specialLocations"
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
        <template v-slot:name="{ row: data }">
          <span class="text-black ps-4">{{ data.name }}</span>
        </template>
        <template v-slot:color="{ row: data }">
          <span
            v-if="data.color"
            class="d-inline-block rounded"
            style="width: 20px; height: 20px; vertical-align: middle"
            :style="{ backgroundColor: data.color }"
          ></span>
          <span class="ms-2 text-muted fs-7">{{ data.color ?? "-" }}</span>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/warehouse/special-locations/${data.uuid}/edit?warehouse=${selectedWarehouseUuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="pencil" icon-class="fs-3" />
          </RouterLink>
          <button
            class="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
            @click="onDelete(data.uuid)"
          >
            <KTIcon icon-name="trash" icon-class="fs-3" />
          </button>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useSpecialLocationStore } from "@/services/special-location/SpecialLocationService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { SpecialLocation } from "@/services/special-location/type";
import type { Warehouse } from "@/services/warehouse/type";
import type { Options } from "@/core/types";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "special-location-list",
  components: { Datatable, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const specialLocationStore = useSpecialLocationStore();
    const warehouseStore = useWarehouseStore();

    const warehouses = ref<Warehouse[]>([]);
    const selectedWarehouseUuid = ref("");
    const specialLocations = ref<SpecialLocation[]>([]);
    const loading = ref(false);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
    });

    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Color",
        columnLabel: "color",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    warehouseStore
      .fetchWarehouse(
        { q: "" },
        { page: 1, length: 100, sort: "asc", sortColumn: "id" }
      )
      .then((res) => {
        warehouses.value = res.data?.data?.records ?? [];
      })
      .catch((error) => errorHandler(error.response?.data?.message));

    function fetchSpecialLocations() {
      if (!selectedWarehouseUuid.value) return;
      loading.value = true;
      specialLocationStore
        .fetchSpecialLocation(
          selectedWarehouseUuid.value,
          { q: searchQuery.value },
          options.value
        )
        .then((res) => {
          specialLocations.value = res.data?.data?.records ?? [];
          totalData.value = res.data?.data?.metadata?.total_count ?? 0;
          totalPerPage.value = res.data?.data?.metadata?.page_count ?? 0;
        })
        .catch((error) => errorHandler(error.response?.data?.message))
        .finally(() => (loading.value = false));
    }

    const onWarehouseChange = () => {
      options.value.page = 1;
      fetchSpecialLocations();
    };

    const onSearch = (event) => {
      searchQuery.value = event.target.value;
      options.value.page = 1;
      fetchSpecialLocations();
    };

    const onPageChange = (page) => {
      options.value.page = page;
      fetchSpecialLocations();
    };

    const onItemPerPageChange = (length) => {
      options.value.length = length;
      fetchSpecialLocations();
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
      fetchSpecialLocations();
    };

    const onDelete = (uuid: string) => {
      if (!confirm("Are you sure you want to delete this special location?"))
        return;
      specialLocationStore
        .deleteSpecialLocation(selectedWarehouseUuid.value, uuid)
        .then((res) => {
          push.success(res.data?.message ?? "Deleted successfully.");
          fetchSpecialLocations();
        })
        .catch((error) => errorHandler(error.response?.data?.message));
    };

    return {
      warehouses,
      selectedWarehouseUuid,
      specialLocations,
      loading,
      options,
      totalData,
      totalPerPage,
      tableHeader,
      onWarehouseChange,
      onSearch,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onDelete,
    };
  },
});
</script>
