<template>
  <div
    class="modal fade"
    id="purchase-order-select-material-modal"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-fullscreen">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Material Select</h2>
        </div>

        <div class="modal-body py-10 px-lg-17">
          <div class="input-group mb-5">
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

          <Datatable
            table-style="table-hover"
            header-style="bg-light border-0"
            :header="tableHeader"
            :data="materials"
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
            <template v-slot:type="{ row: data }">
              {{ data.type }}
            </template>
            <template v-slot:category="{ row: data }">
              {{ data.material_category?.name }}
            </template>
            <template v-slot:sku_code="{ row: data }">
              {{ data.sku_code }}
            </template>
            <template v-slot:sku_name="{ row: data }">
              {{ data.sku_name }}
            </template>
            <template v-slot:total_stock> 0 </template>
            <template v-slot:actions="{ row: data }">
              <button
                @click="selectMaterial(data)"
                class="btn btn-primary btn-sm"
                data-bs-dismiss="modal"
              >
                Select
              </button>
            </template>
          </Datatable>
        </div>

        <div class="modal-footer">
          <button
            type="button"
            id="purchase-order-history-modal-close"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { MaterialProperties } from "@/services/material/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "purchase-order-select-material-modal",
  components: { Datatable },
  setup(props, { emit }) {
    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Type",
        columnLabel: "type",
      },
      {
        columnName: "Category",
        columnLabel: "category",
      },
      {
        columnName: "SKU Code",
        columnLabel: "sku_code",
        sortEnabled: true,
      },
      {
        columnName: "SKU Name",
        columnLabel: "sku_name",
      },
      {
        columnName: "Total Stock",
        columnLabel: "total_stock",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const materialStore = useMaterialStore();
    const materials = ref<MaterialProperties[]>([]);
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

    function fetchMaterial() {
      materialStore
        .fetchMaterial(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          materials.value = response.data.data.records;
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
      fetchMaterial();
    };

    watchEffect(fetchMaterial);

    const selectMaterial = (data) => {
      const material = { ...data, quantity: 1 }; // Set default quantity to 1
      emit("material-selected", material);
    };

    return {
      tableHeader,
      materials,
      loading,
      options,
      totalData,
      totalPerPage,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      selectMaterial,
    };
  },
});
</script>
