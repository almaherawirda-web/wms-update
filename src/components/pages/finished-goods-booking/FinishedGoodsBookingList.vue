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
        :data="finishedGoodsBookings"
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
        <template v-slot:production_number="{ row: data }">
          <span class="text-black ps-4">{{ data.production_number }}</span>
        </template>
        <template v-slot:sku_name="{ row: data }">
          <span>{{ data.sku_name ?? "-" }}</span>
        </template>
        <template v-slot:rack_slot_booked="{ row: data }">
          {{ $numberFormat(data.rack_slot_booked ?? 0) }}
        </template>
        <template v-slot:date="{ row: data }">
          {{ $dateFormat(data.date) }} {{ $timeFormat(data.date) }}
        </template>
        <template v-slot:is_finish="{ row: data }">
          <small
            class="badge"
            :class="[data.is_finish ? 'badge-success' : 'badge-secondary']"
            >{{ data.is_finish ? "Finish" : "On Going" }}</small
          >
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/finished-goods/booking/${data.uuid}`"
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
import errorHandler from "@/services/ErrorService";
import { useFinishedGoodsBookingStore } from "@/services/finished-goods-booking/FinishedGoodsBookingService";
import type { FinishedGoodsBookingProperties } from "@/services/finished-goods-booking/type";

export default defineComponent({
  name: "finished-goods-booking-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Production Number",
        columnLabel: "production_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "SKU Name",
        columnLabel: "sku_name",
      },
      {
        columnName: "Rack Booked",
        columnLabel: "rack_slot_booked",
      },
      {
        columnName: "Date",
        columnLabel: "date",
      },
      {
        columnName: "Status",
        columnLabel: "is_finish",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const finishedGoodsBookingStore = useFinishedGoodsBookingStore();
    const finishedGoodsBookings = ref<FinishedGoodsBookingProperties[]>([]);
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

    function fetchFinishedGoodsBooking() {
      finishedGoodsBookingStore
        .fetchFinishedGoodsBooking(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          finishedGoodsBookings.value = response.data.data.records;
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
      fetchFinishedGoodsBooking();
    };

    watchEffect(fetchFinishedGoodsBooking);

    return {
      tableHeader,
      finishedGoodsBookings,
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
