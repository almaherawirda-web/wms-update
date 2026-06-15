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
          />
          <span class="input-group-text bg-transparent">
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
        :data="rolePermissions"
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
        <template v-slot:role="{ row: data }">
          <span class="text-black ps-4">{{ data.role }}</span>
        </template>
        <template v-slot:permission="{ row: data }">
          <span class="text-muted">{{ data.permission }}</span>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import errorHandler from "@/services/ErrorService";
import { useRolePermissionStore } from "@/services/role-permission/RolePermissionService";
import type { RolePermissionProperties } from "@/services/role-permission/type";
import type { Options } from "@/core/types";

export default defineComponent({
  name: "role-permission-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const store = useRolePermissionStore();
    const rolePermissions = ref<RolePermissionProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "role_id",
      search: undefined,
    });

    const tableHeader = ref([
      {
        columnName: "Role",
        columnLabel: "role",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Permission",
        columnLabel: "permission",
        sortEnabled: true,
      },
    ]);

    const fetchData = () => {
      store
        .fetchRolePermission({ q: searchQuery.value }, options.value)
        .then((response) => {
          rolePermissions.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onPageChange = (page) => {
      options.value.page = page;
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
      fetchData();
    };

    watchEffect(fetchData);

    return {
      tableHeader,
      rolePermissions,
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
