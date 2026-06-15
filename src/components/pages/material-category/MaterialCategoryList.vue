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
        :data="materialCategories"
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
          <div
            class="rounded-circle"
            :style="{
              backgroundColor: data.color ?? '#99A1B7',
              width: '20px',
              height: '20px',
            }"
          ></div>
        </template>
        <template v-slot:code="{ row: data }">
          <span class="text-black ps-4">{{ data.code }}</span>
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
        <template v-slot:order="{ row: data }">
          <div class="d-flex gap-1 justify-content-end">
            <button
              v-if="data.display_order > 1"
              class="btn btn-icon bg-light-success btn-active-color-success btn-sm"
              @click="onMoveUp(data)"
            >
              <KTIcon icon-name="up" icon-class="fs-3" />
            </button>

            <button
              v-if="data.display_order !== totalData"
              class="btn btn-icon bg-light-danger btn-active-color-danger btn-sm"
              @click="onMoveDown(data)"
            >
              <KTIcon icon-name="down" icon-class="fs-3" />
            </button>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <div class="d-flex gap-1 justify-content-end">
            <RouterLink
              :to="`/material/categories/${data.uuid}`"
              class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
            >
              <KTIcon icon-name="folder" icon-class="fs-3" />
            </RouterLink>

            <RouterLink
              :to="`/material/categories/${data.uuid}/edit`"
              class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
            >
              <KTIcon icon-name="pencil" icon-class="fs-3" />
            </RouterLink>
          </div>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useMaterialCategoryStore } from "@/services/material-category/MaterialCategoryService";
import type { MaterialCategoryProperties } from "@/services/material-category/type";
import type { Options } from "@/core/types";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "material-category-list",
  components: {
    KTIcon,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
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
        columnName: "Code",
        columnLabel: "code",
        sortEnabled: true,
      },
      {
        columnName: "Status",
        columnLabel: "status",
      },
      {
        columnName: "Order",
        columnLabel: "order",
        columnStyle: "text-end",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const materialCategoryStore = useMaterialCategoryStore();
    const materialCategories = ref<MaterialCategoryProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "display_order",
      search: undefined,
    });

    function fetchMaterialCategory() {
      materialCategoryStore
        .fetchMaterialCategory(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          materialCategories.value = response.data.data.records;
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
      fetchMaterialCategory();
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      materialCategoryStore
        .updateStatusMaterialCategory(uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onMoveUp = (event: any) => {
      doMove(event.uuid, "up");
    };

    const onMoveDown = (event: any) => {
      doMove(event.uuid, "down");
    };

    const doMove = (uuid: string, move: string) => {
      materialCategoryStore
        .moveMaterialCategory(uuid, move)
        .then((response) => {
          push.success(response.data?.message);
          fetchMaterialCategory();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watchEffect(fetchMaterialCategory);

    return {
      tableHeader,
      materialCategories,
      loading,
      options,
      totalData,
      totalPerPage,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onChangeStatus,
      onMoveUp,
      onMoveDown,
    };
  },
});
</script>
