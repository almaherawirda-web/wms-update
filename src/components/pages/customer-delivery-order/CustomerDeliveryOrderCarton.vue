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
        :data="cartons"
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
        <template v-slot:carton_number="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <span class="text-black fw-bolder">
              {{ data.carton_number }}
            </span>
            <small v-if="data.dispatch_number" class="text-muted"
              >Dispatch: {{ data.dispatch_number ?? "-" }}</small
            >
          </div>
        </template>
        <template v-slot:pallet="{ row: data }">
          <div class="d-flex flex-column">
            <span class="text-black">{{ data.pallet_number }}</span>
            <small class="text-muted">(Layer: {{ data.layer }})</small>
          </div>
        </template>
        <template v-slot:production_time="{ row: data }">
          {{ $dateFormat(data.production_time) }}
          {{ $timeFormat(data.production_time) }}
        </template>
        <template v-slot:expired_date="{ row: data }">
          {{ $dateFormat(data.expired_date) }}
        </template>
        <template v-slot:actions="{ row: data }">
          <span
            v-if="!data.is_staging_area && !data.dispatch_number"
            class="badge badge-light-success"
            >Preparing to Dispatch</span
          >
          <span
            v-if="!data.is_staging_area && data.dispatch_number"
            class="badge badge-light-success"
            >Dispatch Process</span
          >

          <span v-if="data.is_staging_area" class="badge badge-light-info"
            >Staging Area</span
          >
        </template>
      </Datatable>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type {
  CustomerDeliveryOrder,
  CustomerDeliveryOrderCartonProperties,
} from "@/services/customer-delivery-order/type";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";

export default defineComponent({
  name: "customer-delivery-order-carton",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: true,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Carton Number",
        columnLabel: "carton_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Pallet",
        columnLabel: "pallet",
      },
      {
        columnName: "Production Time",
        columnLabel: "production_time",
      },
      {
        columnName: "Expired Date",
        columnLabel: "expired_date",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const cartons = ref<CustomerDeliveryOrderCartonProperties[]>([]);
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

    const fetchCarton = () => {
      if (props.payloads && props.payloads.uuid) {
        customerDeliveryOrderStore
          .fetchOrderCarton(
            {
              q: searchQuery.value,
            },
            options.value,
            props.payloads && props.payloads.uuid ? props.payloads.uuid : ""
          )
          .then((response) => {
            cartons.value = response.data.data.records;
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
      fetchCarton();
    };

    watchEffect(fetchCarton);

    return {
      tableHeader,
      cartons,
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
