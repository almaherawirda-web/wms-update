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
        :data="materialSpecifications"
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
        <template v-slot:operation="{ row: data }">
          {{ data.operation }}
        </template>
        <template v-slot:operation_symbol="{ row: data }">
          {{ data.operation_symbol }}
        </template>
        <template v-slot:value_min="{ row: data }">
          {{ data.value_min }}
        </template>
        <template v-slot:value_max="{ row: data }">
          {{ data.value_max }}
        </template>
        <template v-slot:unit="{ row: data }">
          {{ data.unit }}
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
        <template v-slot:actions>
          <!--
          <RouterLink
            :to="`/material/specifications/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>

          <RouterLink
            :to="`/material/specifications/${data.uuid}/edit`"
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
          -->
          <span>&nbsp;</span>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useMaterialSpecificationStore } from "@/services/material-specification/MaterialSpecificationService";
import type { MaterialSpecificationProperties } from "@/services/material-specification/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import deleteHandler from "@/services/DeleteService";

export default defineComponent({
  name: "material-specification-list",
  components: {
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
        columnWidth: 200,
      },
      {
        columnName: "Operation",
        columnLabel: "operation",
      },
      {
        columnName: "Symbol",
        columnLabel: "operation_symbol",
      },
      {
        columnName: "Val Min",
        columnLabel: "value_min",
      },
      {
        columnName: "Val Max",
        columnLabel: "value_max",
      },
      {
        columnName: "Unit",
        columnLabel: "unit",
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

    const materialSpecificationStore = useMaterialSpecificationStore();
    const materialSpecifications = ref<MaterialSpecificationProperties[]>([]);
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

    function fetchMaterialSpecification() {
      materialSpecificationStore
        .fetchMaterialSpecification(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          materialSpecifications.value = response.data.data.records;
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
      fetchMaterialSpecification();
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      materialSpecificationStore
        .updateStatusMaterialSpecification(uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onDelete = (
      materialSpecification: MaterialSpecificationProperties
    ) => {
      deleteHandler("Deleting Material Specification").then((result) => {
        if (result.isConfirmed) {
          materialSpecificationStore
            .deleteMaterialSpecification(materialSpecification.uuid)
            .then(() => {
              push.success(`${materialSpecification.name} has been deleted`);
              fetchMaterialSpecification();
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    watchEffect(fetchMaterialSpecification);

    return {
      tableHeader,
      materialSpecifications,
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
