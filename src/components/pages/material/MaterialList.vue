<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div v-if="!materialCategoryData" class="col-12 col-md-6">
        <div class="d-flex">
          <button
            class="btn btn-light"
            type="button"
            id="filter-dropdown"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i class="fas fa-filter"></i>
            <span class="ms-2 d-inline d-md-none">Filter</span>
          </button>
          <div
            class="dropdown-menu p-5 w-500px"
            aria-labelledby="filter-dropdown"
          >
            <div class="d-flex flex-column">
              <div class="d-flex flex-column mb-5">
                <span>Category:</span>
                <MaterialCategoryDropdown
                  @set-material-category-value="onSetMaterialCategoryValue"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6">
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
        <template v-slot:status="{ row: data }">
          <div
            class="form-check form-switch form-check-custom form-check-solid"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="data.uuid"
              :checked="data.is_active"
              @click="onChangeStatus"
            />
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/materials/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>

          <RouterLink
            :to="`/materials/${data.uuid}/edit`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="pencil" icon-class="fs-3" />
          </RouterLink>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { MaterialProperties } from "@/services/material/type";
import type { Options } from "@/core/types";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import MaterialCategoryDropdown from "@/components/pages/material-category/MaterialCategoryDropdown.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "material-list",
  components: {
    KTIcon,
    MaterialCategoryDropdown,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    materialCategoryData: { type: String, required: false, default: "" },
  },
  setup(props) {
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
        columnName: "Status",
        columnLabel: "status",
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
    const selectedMaterialCategory = ref<string>("");

    const fetchMaterial = () => {
      materialStore
        .fetchMaterial(
          {
            q: searchQuery.value,
            material_category: selectedMaterialCategory.value,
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
      fetchMaterial();
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      materialStore
        .updateStatusMaterial(uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSetMaterialCategoryValue = (val: string) => {
      selectedMaterialCategory.value = val;
    };

    watchEffect(fetchMaterial);

    watch(
      () => props.materialCategoryData,
      (val) => {
        if (val) {
          selectedMaterialCategory.value = val;
        }
      },
      { immediate: true }
    );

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
      onChangeStatus,
      onSetMaterialCategoryValue,
    };
  },
});
</script>
