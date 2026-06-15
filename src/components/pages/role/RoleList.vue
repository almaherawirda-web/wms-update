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
        :data="roles"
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
            :to="`/access/roles/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
          <RouterLink
            :to="`/access/roles/${data.uuid}/edit`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="pencil" icon-class="fs-3" />
          </RouterLink>
          <a
            href="#"
            class="btn btn-icon btn-danger btn-sm"
            @click="onDelete(data)"
          >
            <KTIcon icon-name="trash" icon-class="fs-3" />
          </a>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import deleteHandler from "@/services/DeleteService";
import { useRoleStore } from "@/services/role/RoleService";
import type { RoleProperties } from "@/services/role/type";
import type { Options } from "@/core/types";

export default defineComponent({
  name: "role-list",
  components: { Datatable, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const roleStore = useRoleStore();
    const roles = ref<RoleProperties[]>([]);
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

    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      { columnName: "Status", columnLabel: "status" },
      { columnName: "", columnLabel: "actions" },
    ]);

    const fetchRole = () => {
      roleStore
        .fetchRole({ q: searchQuery.value }, options.value)
        .then((response) => {
          roles.value = response.data.data.records;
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
      fetchRole();
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;
      roleStore
        .updateStatusRole(uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onDelete = (role: RoleProperties) => {
      deleteHandler("Deleting Role").then((result) => {
        if (result.isConfirmed) {
          roleStore
            .deleteRole(role.uuid)
            .then(() => {
              push.success(`${role.name} has been deleted.`);
              fetchRole();
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    watchEffect(fetchRole);

    return {
      tableHeader,
      roles,
      loading,
      options,
      totalData,
      totalPerPage,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onChangeStatus,
      onDelete,
    };
  },
});
</script>
