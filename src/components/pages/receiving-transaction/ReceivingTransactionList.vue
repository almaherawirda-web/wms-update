<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-md-1 mb-3 mb-md-0">
        <div class="d-flex flex-column">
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
                <span>Material:</span>
                <MaterialDropdown @set-material-value="onSetMaterialValue" />
              </div>

              <div class="d-flex flex-column">
                <span>Receiving Status:</span>
                <select class="form-control" v-model="receivingStatus">
                  <option value="1">All</option>
                  <option value="2">On Going</option>
                  <option value="3">Receiving Done</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-3 mb-3 mb-md-0">
        <FactoryDropdown @set-factory-value="onSetFactoryValue" />
      </div>
      <div class="col-12 col-md-8 mb-3 mb-md-0">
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
      <div class="col-12 mt-5">
        <div class="d-flex gap-2">
          <div
            class="border bg-light-primary border-primary border-dashed rounded min-w-125px py-3 px-4"
          >
            <div class="d-flex align-items-center h-100">
              <KTIcon
                icon-name="watch"
                class="fs-2tx text-primary me-4"
              ></KTIcon>
              <div>
                <small class="text-muted d-block pe-3">On Going</small>
                <span class="fs-4 fw-bold d-block">{{
                  totalOnGoing ?? 0
                }}</span>
              </div>
            </div>
          </div>

          <div
            class="border bg-light-success border-success border-dashed rounded min-w-125px py-3 px-4"
          >
            <div class="d-flex align-items-center h-100">
              <KTIcon
                icon-name="check-square"
                class="fs-2tx text-success me-4"
              ></KTIcon>
              <div>
                <small class="text-muted d-block pe-3">Done</small>
                <span class="fs-4 fw-bold d-block">{{ totalDone ?? 0 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="receivingTransactions"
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
        <template v-slot:shipping="{ row: data }">
          <div class="ps-4 d-flex flex-column">
            <div>
              <span class="badge" :class="`badge-${data.status_color}`">
                {{ data.status_text }}
              </span>
            </div>
            <span class="text-black fw-bolder">{{ data.shipping_number }}</span>
            <small class="text-muted fs-8">PO: {{ data.po_number }}</small>
          </div>
        </template>
        <template v-slot:material="{ row: data }">
          <span class="text-black">
            {{ data.material_name }}
          </span>
          <small class="text-muted d-block">{{ data.material_number }}</small>
        </template>
        <template v-slot:factory="{ row: data }">
          <span class="text-muted">
            {{ data.factory_name }}
          </span>
        </template>
        <template v-slot:date="{ row: data }">
          <small class="text-muted"
            >Delivery:
            <b class="text-black">{{
              $dateFormat(data.shipping_date ?? "")
            }}</b>
          </small>
          <small class="text-muted d-block"
            >Arrived:
            <b class="text-black">{{ $dateFormat(data.arrival_time ?? "") }}</b>
          </small>
        </template>
        <template v-slot:truck_id="{ row: data }">
          <span>
            {{ data.truck_number }}
          </span>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/receiving-transactions/${data.uuid}`"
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
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import type { NewReceivingTransactionProperties } from "@/services/receiving-transaction/type";
import errorHandler from "@/services/ErrorService";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";
import MaterialDropdown from "@/components/pages/material/MaterialDropdown.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "receiving-transaction-list",
  components: { KTIcon, MaterialDropdown, FactoryDropdown, Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Shipping",
        columnLabel: "shipping",
        sortEnabled: false,
        columnStyle: "ps-4",
      },
      {
        columnName: "Material",
        columnLabel: "material",
        sortEnabled: false,
      },
      {
        columnName: "Factory",
        columnLabel: "factory",
        sortEnabled: false,
      },
      {
        columnName: "Date",
        columnLabel: "date",
        sortEnabled: false,
      },
      {
        columnName: "Truck ID",
        columnLabel: "truck_id",
        sortEnabled: false,
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const receivingTransactionStore = useReceivingTransactionStore();
    const receivingTransactions = ref<NewReceivingTransactionProperties[]>([]);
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

    const selectedFactory = ref<string>("");
    const selectedMaterial = ref<string>("");
    const totalOnGoing = ref<number>(0);
    const totalDone = ref<number>(0);
    const receivingStatus = ref<number | string>(1);

    const fetchReceivingTransaction = () => {
      receivingTransactionStore
        .fetchReceivingTransaction(
          {
            q: searchQuery.value,
            factory: selectedFactory.value,
            material: selectedMaterial.value,
            status: receivingStatus.value,
          },
          options.value
        )
        .then((response) => {
          receivingTransactions.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;

          totalOnGoing.value = response.data.data.utils.total_on_going ?? 0;
          totalDone.value = response.data.data.utils.total_done ?? 0;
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
    };

    const onSetFactoryValue = (val) => {
      selectedFactory.value = val;
    };

    const onSetMaterialValue = (val) => {
      selectedMaterial.value = val;
    };

    watchEffect(fetchReceivingTransaction);

    return {
      tableHeader,
      receivingTransactions,
      loading,
      options,
      totalData,
      totalPerPage,
      totalOnGoing,
      totalDone,
      receivingStatus,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onSetFactoryValue,
      onSetMaterialValue,
    };
  },
});
</script>
