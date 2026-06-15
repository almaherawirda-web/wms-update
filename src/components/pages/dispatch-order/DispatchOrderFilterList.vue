<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6 mb-3 mb-md-0">
        <div class="d-flex">
          <RouterLink
            v-if="isCanAdd"
            :to="`/dispatch-orders/add?delivery=${payloads.uuid}`"
            class="btn btn-primary d-flex align-items-center gap-1"
          >
            <KTIcon icon-name="plus-square" icon-class="fs-3" />
            <span>Add Dispatch</span>
          </RouterLink>
        </div>

        <template v-if="filter === 'weekly'">
          <select
            class="form-select w-auto"
            v-model="selectedWeek"
            @change="onWeekChange"
          >
            <option v-for="week in weekOptions" :key="week" :value="week">
              Week {{ week }}
            </option>
          </select>
        </template>

        <template v-if="filter === 'monthly'">
          <select
            class="form-select w-auto"
            v-model="selectedMonth"
            @change="onMonthChange"
          >
            <option
              v-for="(month, index) in monthOptions"
              :key="index"
              :value="index + 1"
            >
              {{ month }}
            </option>
          </select>
        </template>

        <template v-if="filter === 'daily'">
          <h3 class="pt-3">{{ now }}</h3>
        </template>
      </div>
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
        :data="orders"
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
        <template v-slot:dispatch_number="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <div>
              <span class="badge" :class="`badge-${data.status_color}`">{{
                data.status_label
              }}</span>
            </div>
            <span class="text-black fw-bolder">
              {{ data.dispatch_number }}
            </span>
          </div>
        </template>
        <template v-slot:delivery="{ row: data }">
          <div class="d-flex flex-column">
            <div class="d-flex gap-1">
              <small>Source: </small>
              <small class="text-black fw-bold">{{
                data.source_factory
              }}</small>
            </div>
            <div class="d-flex gap-1">
              <small>Destination: </small>
              <small class="text-black fw-bold">{{
                data.destination_location
              }}</small>
            </div>
          </div>
        </template>
        <template v-slot:delivery_date="{ row: data }">
          {{ $dateFormat(data.delivery_date) }}
        </template>
        <template v-slot:truck_number="{ row: data }">
          {{ data.truck_number }}
        </template>
        <template v-slot:amount="{ row: data }">
          <div class="d-flex gap-1 align-items-center">
            <span class="text-black">{{
              $numberFormat(data.total_amount_item ?? 0)
            }}</span>
            <small>({{ data.request_type }})</small>
          </div>
        </template>
        <template v-slot:sku="{ row: data }">
          <div class="d-flex">
            <div v-for="(item, index) in data.items" :key="index">
              <div
                class="badge bg-light-primary border border-primary d-flex gap-1"
              >
                <span>{{ item.sku_code }}</span>
                <span>:</span>
                <span class="fw-bolder">{{
                  $numberFormat(item.amount ?? 0)
                }}</span>
              </div>
            </div>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/dispatch-orders/${data.uuid}`"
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
import type { Options } from "@/core/types";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import type { DispatchOrderProperties } from "@/services/dispatch-order/type";
import errorHandler from "@/services/ErrorService";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { CustomerDeliveryOrder } from "@/services/customer-delivery-order/type";
import moment from "moment/moment";

export default defineComponent({
  name: "dispatch-order-filter-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    isCanAdd: {
      type: Boolean,
      required: false,
      default: false,
    },
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: false,
      default: () => {},
    },
    requireUuid: {
      type: Boolean,
      required: false,
      default: false,
    },
    filter: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Dispatch Number",
        columnLabel: "dispatch_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Delivery",
        columnLabel: "delivery",
      },
      {
        columnName: "Delivery Date",
        columnLabel: "delivery_date",
      },
      {
        columnName: "Truck Number",
        columnLabel: "truck_number",
      },
      {
        columnName: "Amount",
        columnLabel: "amount",
      },
      {
        columnName: "SKU",
        columnLabel: "sku",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const dispatchOrderStore = useDispatchOrderStore();
    const orders = ref<DispatchOrderProperties[]>([]);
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

    const now = ref<string>(moment().format("dddd, MMMM Do YYYY"));
    const currentWeek = moment().week();
    const selectedWeek = ref<number>(currentWeek);
    const selectedMonth = ref<number>(new Date().getMonth() + 1);
    const weekOptions = Array.from({ length: 52 }, (_, i) => i + 1);
    const monthOptions = ref<Array<string>>([
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]);

    const fetchOrder = () => {
      if (props.requireUuid && !props.payloads?.uuid) {
        return;
      }

      dispatchOrderStore
        .fetchOrder(
          {
            q: searchQuery.value,
            delivery: props.payloads?.uuid || "",
            filter: props.filter,
            week: selectedWeek.value,
            month: selectedMonth.value,
          },
          options.value
        )
        .then((response) => {
          orders.value = response.data.data.records;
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
      fetchOrder();
    };

    const onWeekChange = () => {
      fetchOrder();
    };

    const onMonthChange = () => {
      fetchOrder();
    };

    watchEffect(fetchOrder);

    return {
      tableHeader,
      orders,
      loading,
      options,
      totalData,
      totalPerPage,
      weekOptions,
      selectedWeek,
      monthOptions,
      selectedMonth,
      now,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onWeekChange,
      onMonthChange,
    };
  },
});
</script>
