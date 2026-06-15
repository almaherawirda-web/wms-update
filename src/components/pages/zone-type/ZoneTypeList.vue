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
        :data="zoneTypes"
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
        <template v-slot:code="{ row: data }">
          <span class="text-black ps-4">{{ data.code }}</span>
        </template>
        <template v-slot:name="{ row: data }">
          <span>{{ data.name }}</span>
        </template>
        <template v-slot:description="{ row: data }">
          {{ data.description }}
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
            :to="`zone-types/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>

          <RouterLink
            :to="`zone-types/${data.uuid}/edit`"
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
import { useZoneTypeStore } from "@/services/zone-type/ZoneTypeService";
import type { ZoneTypeProperties } from "@/services/zone-type/type";
import type { Options } from "@/core/types";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import deleteHandler from "@/services/DeleteService";

export default defineComponent({
  name: "zone-type-list",
  components: {
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Code",
        columnLabel: "code",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
      },
      {
        columnName: "Description",
        columnLabel: "description",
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

    const zoneTypeStore = useZoneTypeStore();
    const zoneTypes = ref<ZoneTypeProperties[]>([]);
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

    function fetchZoneType() {
      zoneTypeStore
        .fetchZoneType(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          zoneTypes.value = response.data.data.records;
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
      fetchZoneType();
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      zoneTypeStore
        .updateStatusZoneType(uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onDelete = (zoneType: ZoneTypeProperties) => {
      deleteHandler("Deleting Zone").then((result) => {
        if (result.isConfirmed) {
          zoneTypeStore
            .deleteZoneType(zoneType.uuid)
            .then(() => {
              push.success(`${zoneType.name} has been deleted`);
              fetchZoneType();
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    watchEffect(fetchZoneType);

    return {
      tableHeader,
      zoneTypes,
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
