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
        :data="pallets"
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
        <template v-slot:pallet_number="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <span class="text-black fw-bolder">
              {{ data.pallet_number }}
            </span>
            <span class="text-muted fs-7"> ID: {{ data.pallet_id }} </span>
          </div>
        </template>
        <template v-slot:location="{ row: data }">
          {{ data.location }}
        </template>
        <template v-slot:line="{ row: data }">
          {{ data.line }}
        </template>
        <template v-slot:dispatched_by="{ row: data }">
          {{ data.dispatched_by ?? "-" }}
        </template>
        <template v-slot:dispatched_at="{ row: data }">
          {{ $dateFormat(data.dispatched_at) }}
          {{ $timeFormat(data.dispatched_at) }}
        </template>
      </Datatable>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type {
  DispatchOrder,
  DispatchOrderPalletProperties,
} from "@/services/dispatch-order/type";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";

export default defineComponent({
  name: "dispatch-order-pallet",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Pallet Number",
        columnLabel: "pallet_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Location",
        columnLabel: "location",
      },
      {
        columnName: "Line",
        columnLabel: "line",
      },
      {
        columnName: "Dispatched By",
        columnLabel: "dispatched_by",
      },
      {
        columnName: "Dispatched At",
        columnLabel: "dispatched_at",
        columnStyle: "pe-4",
      },
    ]);

    const dispatchOrderStore = useDispatchOrderStore();
    const pallets = ref<DispatchOrderPalletProperties[]>([]);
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

    const fetchPallet = () => {
      if (props.payloads && props.payloads.uuid) {
        dispatchOrderStore
          .fetchOrderPallet(
            {
              q: searchQuery.value,
            },
            options.value,
            props.payloads && props.payloads.uuid ? props.payloads.uuid : ""
          )
          .then((response) => {
            pallets.value = response.data.data.records;
            loading.value = false;
            totalData.value = response.data.data.metadata.total_count;
            totalPerPage.value = response.data.data.metadata.page_count;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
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
      fetchPallet();
    };

    watchEffect(fetchPallet);

    return {
      tableHeader,
      pallets,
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
