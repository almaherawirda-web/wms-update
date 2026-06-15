<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6">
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

    <div v-if="userRole === 'root'" class="card-body pt-3">
      <!-- Big datatables for root -->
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
        <template v-slot:order_number="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <div>
              <span class="badge" :class="`badge-${data.status_color}`">{{
                data.status_label
              }}</span>
            </div>
            <span class="text-black fw-bolder">{{ data.order_number }}</span>
            <small class="text-muted fs-9">
              created at: {{ $dateFormat(data.created_at) }}
            </small>
          </div>
        </template>
        <template v-slot:company="{ row: data }">
          {{ data.company }}
        </template>
        <template v-slot:request_type="{ row: data }">
          <div class="d-flex gap-2 align-items-center">
            <KTIcon
              v-if="data.request_type === 'pallet'"
              icon-name="delivery-2"
              icon-class="fs-3 text-info"
            />
            <KTIcon
              v-if="data.request_type === 'carton'"
              icon-name="cube-2"
              icon-class="fs-3 text-success"
            />

            <span class="text-capitalize text-black">{{
              data.request_type
            }}</span>
          </div>
        </template>
        <template v-slot:qty="{ row: data }">
          <div class="d-flex gap-2">
            <span class="text-muted">Total Item:</span>
            <span class="text-black fw-bold">{{
              $numberFormat(data.quantity_request)
            }}</span>
          </div>
        </template>
        <template v-slot:sku="{ row: data }">
          <div class="d-flex flex-column gap-1">
            <div v-for="(item, index) in data.items" :key="index">
              <div
                class="badge bg-light-primary border border-primary d-flex gap-1"
              >
                <span>{{ item.sku_code }}</span>
                <span>:</span>
                <span class="fw-bolder">{{
                  $numberFormat(item.quantity_request ?? 0)
                }}</span>
              </div>
            </div>
          </div>
        </template>
        <template v-slot:date="{ row: data }">
          <div class="d-flex flex-column">
            <span>{{ $dateFormat(data.time_request) }}</span>
            <span v-if="filter === 'monthly'" class="text-black fw-bold"
              >Week {{ data.week }}</span
            >
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/customer-delivery-orders/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
        </template>
      </Datatable>
      <!-- End -->
    </div>
    <div v-else class="card-body pt-3">
      <!-- Simple datatables for non-root -->
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader2"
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
        <template v-slot:order_number="{ row: data }">
          <div class="ps-4">
            <div class="row">
              <span class="col-4 text-muted fs-7">Order Number :</span>
              <span class="col-8 text-black fw-bolder fs-7">{{
                data.order_number
              }}</span>
            </div>
            <div class="row">
              <span class="col-4 text-muted fs-7">Company :</span>
              <span class="col-8 text-black fw-bolder fs-7">{{
                data.company
              }}</span>
            </div>
            <div class="row">
              <span class="col-4 text-muted fs-7">Request Type :</span>
              <div class="col-8">
                <div class="d-flex gap-2 align-items-center">
                  <KTIcon
                    v-if="data.request_type === 'pallet'"
                    icon-name="delivery-2"
                    icon-class="fs-5 text-info"
                  />
                  <KTIcon
                    v-if="data.request_type === 'carton'"
                    icon-name="cube-2"
                    icon-class="fs-5 text-success"
                  />

                  <span class="text-black fw-bolder fs-7 text-capitalize">{{
                    data.request_type
                  }}</span>
                </div>
              </div>
            </div>
            <div class="row">
              <span class="col-4 text-muted fs-7">Total Item :</span>
              <span class="col-8 text-black fw-bolder fs-7">{{
                $numberFormat(data.quantity_request)
              }}</span>
            </div>
            <div class="row">
              <span class="col-4 text-muted fs-7">Date :</span>
              <span class="col-8 text-black fw-bolder fs-7">{{
                $dateFormat(data.time_request)
              }}</span>
            </div>
            <div v-if="filter === 'monthly'" class="row">
              <span class="col-4 text-muted fs-7">Week :</span>
              <span class="col-8 text-black fw-bolder fs-7"
                >Week {{ data.week }}</span
              >
            </div>
            <div class="row">
              <span class="col-4 text-muted fs-7">Status :</span>
              <span
                class="col-8 fw-bolder fs-7"
                :class="`text-${data.status_color}`"
                >{{ data.status_label }}</span
              >
            </div>
          </div>
        </template>
        <template v-slot:sku="{ row: data }">
          <div class="d-flex flex-column gap-1">
            <div v-for="(item, index) in data.items" :key="index">
              <div
                class="badge bg-light-primary border border-primary d-flex gap-1"
              >
                <span>{{ item.sku_code }}</span>
                <span>:</span>
                <span class="fw-bolder">{{
                  $numberFormat(item.quantity_request ?? 0)
                }}</span>
              </div>
            </div>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/customer-delivery-orders/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
        </template>
      </Datatable>
      <!-- End -->
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import type { CustomerDeliveryOrderProperties } from "@/services/customer-delivery-order/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import moment from "moment";

export default defineComponent({
  name: "customer-delivery-order-filter-list",
  components: {
    KTIcon,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    filter: {
      type: String,
      required: true,
    },
    userRole: { type: String, required: false, default: "" },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Order Number",
        columnLabel: "order_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Company",
        columnLabel: "company",
      },
      {
        columnName: "Request Type",
        columnLabel: "request_type",
      },
      {
        columnName: "Quantity",
        columnLabel: "qty",
      },
      {
        columnName: "SKU",
        columnLabel: "sku",
      },
      {
        columnName: "Date",
        columnLabel: "date",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);
    const tableHeader2 = ref([
      {
        columnName: "Order Number",
        columnLabel: "order_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "SKU",
        columnLabel: "sku",
        columnStyle: "w-200px",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const orders = ref<CustomerDeliveryOrderProperties[]>([]);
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
      customerDeliveryOrderStore
        .fetchOrder(
          {
            q: searchQuery.value,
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
      tableHeader2,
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
