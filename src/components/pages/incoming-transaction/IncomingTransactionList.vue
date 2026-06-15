<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 d-flex flex-column gap-3">
      <!-- Row 1: Search + filter toggle + reset -->
      <div class="d-flex align-items-center gap-2">
        <div class="input-group flex-grow-1">
          <input
            v-model="searchQuery"
            @keyup.enter="onApply"
            type="text"
            class="form-control border-end-0"
            placeholder="Search shipping number..."
          />
          <button class="btn btn-light border border-start-0" @click="onApply">
            <i class="fas fa-search fs-7"></i>
          </button>
        </div>
        <button
          class="btn btn-light border px-4 d-flex align-items-center gap-2"
          :class="{ 'btn-light-primary border-primary': showFilters }"
          @click="showFilters = !showFilters"
        >
          <i class="fas fa-sliders-h fs-7"></i>
          <span>Filters</span>
          <span v-if="activeFilterCount > 0" class="badge badge-primary fs-9">{{
            activeFilterCount
          }}</span>
        </button>
        <button
          v-if="hasActiveFilters"
          class="btn btn-light-danger border border-danger"
          @click="onReset"
        >
          <div class="d-flex align-items-center gap-2">
            <KTIcon icon-name="abstract-11" icon-class="fs-3" />
            <span>Cancel</span>
          </div>
        </button>
      </div>

      <!-- Row 2: Active filter badges (panel closed + filters active) -->
      <div
        v-if="hasActiveFilters && !showFilters"
        class="d-flex align-items-center gap-2 flex-wrap"
      >
        <span class="text-muted fs-7">Active:</span>
        <span v-if="appliedFilters.search" class="badge badge-light-primary">
          <i class="fas fa-search fs-9 me-1"></i> "{{ appliedFilters.search }}"
        </span>
        <span v-if="appliedFilters.supplier" class="badge badge-light-primary">
          <i class="fas fa-building fs-9 me-1"></i> Supplier
        </span>
        <span
          v-if="appliedFilters.shipping_date?.length"
          class="badge badge-light-primary"
        >
          <i class="fas fa-calendar fs-9 me-1"></i> Shipping Date
        </span>
        <span
          v-if="appliedFilters.estimation_arrival_time?.length"
          class="badge badge-light-primary"
        >
          <i class="fas fa-calendar-check fs-9 me-1"></i> Est. Arrival
        </span>
      </div>

      <!-- Row 3: Collapsible filter panel -->
      <div v-if="showFilters" class="border rounded p-4 bg-light mb-7">
        <div class="row g-3 align-items-end">
          <div class="col-12 col-lg-4">
            <label class="form-label fw-semibold fs-7 text-muted mb-1"
              >Supplier</label
            >
            <SupplierDropdown
              :default-value="filterOptions.supplier"
              @set-supplier-value="(val) => (filterOptions.supplier = val)"
            />
          </div>
          <div class="col-12 col-lg-4">
            <label class="form-label fw-semibold fs-7 text-muted mb-1"
              >Shipping Date</label
            >
            <el-date-picker
              type="daterange"
              v-model="filterOptions.shipping_date"
              style="width: 100%"
            />
          </div>
          <div class="col-12 col-lg-4">
            <label class="form-label fw-semibold fs-7 text-muted mb-1"
              >Est. Arrival Time</label
            >
            <el-date-picker
              type="daterange"
              v-model="filterOptions.estimation_arrival_time"
              style="width: 100%"
            />
          </div>
        </div>
        <div class="d-flex justify-content-end mt-4 gap-2">
          <button
            class="btn btn-sm btn-light px-5"
            @click="showFilters = false"
          >
            Close
          </button>
          <button class="btn btn-sm btn-primary px-5" @click="onApply">
            <i class="fas fa-check fs-7 me-1"></i> Apply
          </button>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="incomingTransactions"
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
        <template v-slot:delivery_number="{ row: data }">
          <div class="d-flex flex-column ps-4 gap-1">
            <div>
              <span
                v-if="
                  $isDueDate(data.estimated_arrival_time ?? '') &&
                  data.status !== 2
                "
                class="badge badge-danger"
                >Due Date</span
              >
              <span
                v-else
                class="badge"
                :class="getDeliveryStatus(data.status).badgeClass"
                >{{ getDeliveryStatus(data.status).label }}</span
              >
            </div>
            <span class="text-black">{{ data.delivery_number }}</span>
          </div>
        </template>

        <template v-slot:supplier="{ row: data }">
          <span class="text-black">{{ data.supplier?.name }}</span>
        </template>

        <template v-slot:shipping_date="{ row: data }">
          <span>{{ $dateFormat(data.shipping_date ?? "") }}</span>
        </template>

        <template v-slot:estimated_arrival_time="{ row: data }">
          <div
            class="border border-dashed rounded px-4 py-2 mb-2"
            :class="
              data.status === 2
                ? 'bg-light-success border-success'
                : data.status === 1 &&
                  !$isDueDate(data.estimated_arrival_time ?? '')
                ? 'bg-light-warning border-warning'
                : 'bg-light-danger border-danger'
            "
          >
            <small class="d-block text-black">
              <i class="fas fa-truck fs-8 text-black me-1"></i>
              {{ $dateFormat(data.estimated_arrival_time ?? "") }}
            </small>
            <small class="d-block text-black">
              <i class="fas fa-check fs-8 text-black me-3"></i>
              {{ $dateFormat(data.actual_arrival_time ?? "") }}
            </small>
          </div>
        </template>

        <template v-slot:truck_number="{ row: data }">
          <span>{{ data.truck_number }}</span>
        </template>

        <template v-slot:material="{ row: data }">
          <span class="text-muted">
            Materials:
            <strong class="text-black fw-normal">{{
              generateMaterialList(data.incoming_transaction_materials ?? [])
            }}</strong>
          </span>
          <br />
          <span class="text-muted">
            Qty:
            <strong class="text-black fw-normal">{{
              $numberFormat(data.total_qty ?? 0)
            }}</strong>
          </span>
        </template>

        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/incoming-transactions/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
          <RouterLink
            :to="`/print/preview?incoming=${data.uuid}`"
            target="_blank"
            class="btn btn-icon btn-sm me-1 border border-warning"
          >
            <KTIcon icon-name="printer" icon-class="fs-3 text-warning" />
          </RouterLink>
        </template>
      </Datatable>
    </div>

    <div class="card-footer">
      <IncomingTransactionFooter />
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref, watch } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransactionProperties } from "@/services/incoming-transaction/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import IncomingTransactionFooter from "@/components/pages/incoming-transaction/IncomingTransactionFooter.vue";
import type { IncomingTransactionMaterial } from "@/services/incoming-transaction-material/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import SupplierDropdown from "@/components/pages/supplier/SupplierDropdown.vue";

export default defineComponent({
  name: "incoming-transaction-list",
  components: {
    SupplierDropdown,
    KTIcon,
    IncomingTransactionFooter,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Shipping Number",
        columnLabel: "delivery_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      { columnName: "Supplier", columnLabel: "supplier", sortEnabled: true },
      {
        columnName: "Shipping Date",
        columnLabel: "shipping_date",
        sortEnabled: true,
      },
      {
        columnName: "Arrival Time",
        columnLabel: "estimated_arrival_time",
        sortEnabled: true,
      },
      {
        columnName: "Truck ID",
        columnLabel: "truck_number",
        sortEnabled: true,
      },
      { columnName: "Material", columnLabel: "material" },
      { columnName: "", columnLabel: "actions" },
    ]);

    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransactions = ref<IncomingTransactionProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const showFilters = ref(false);
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });

    const filterOptions = ref({
      supplier: "",
      shipping_date: [] as Date[],
      estimation_arrival_time: [] as Date[],
    });

    const appliedFilters = ref({
      supplier: "",
      shipping_date: [] as Date[],
      estimation_arrival_time: [] as Date[],
      search: "",
    });

    const activeFilterCount = computed(
      () =>
        [
          appliedFilters.value.supplier,
          appliedFilters.value.shipping_date?.length,
          appliedFilters.value.estimation_arrival_time?.length,
          appliedFilters.value.search,
        ].filter(Boolean).length
    );

    const hasActiveFilters = computed(() => activeFilterCount.value > 0);

    const deliveryStatusMap: Record<
      number,
      { badgeClass: string; label: string }
    > = {
      1: { badgeClass: "badge-warning", label: "Delivery" },
      2: { badgeClass: "badge-success", label: "Received" },
      3: { badgeClass: "badge-danger", label: "Canceled" },
      4: { badgeClass: "badge-secondary", label: "Adjusted" },
    };

    const getDeliveryStatus = (status: number | string | undefined) =>
      deliveryStatusMap[Number(status) ?? 0] ?? {
        badgeClass: "badge-light",
        label: "-",
      };

    const fetchIncomingTransaction = () => {
      loading.value = true;
      incomingTransactionStore
        .fetchIncomingTransaction(
          {
            q: appliedFilters.value.search,
            supplier: appliedFilters.value.supplier,
            shipping_date: appliedFilters.value.shipping_date,
            estimation_arrival_time:
              appliedFilters.value.estimation_arrival_time,
          },
          options.value
        )
        .then((response) => {
          incomingTransactions.value = response.data.data.records;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onApply = () => {
      appliedFilters.value = {
        supplier: filterOptions.value.supplier,
        shipping_date: filterOptions.value.shipping_date,
        estimation_arrival_time: filterOptions.value.estimation_arrival_time,
        search: searchQuery.value,
      };
      options.value.page = 1;
      fetchIncomingTransaction();
    };

    const onReset = () => {
      filterOptions.value = {
        supplier: "",
        shipping_date: [],
        estimation_arrival_time: [],
      };
      searchQuery.value = "";
      appliedFilters.value = {
        supplier: "",
        shipping_date: [],
        estimation_arrival_time: [],
        search: "",
      };
      options.value.page = 1;
      fetchIncomingTransaction();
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

    const generateMaterialList = (data: IncomingTransactionMaterial[]) =>
      data
        .map((item) => {
          if (typeof item.purchase_order_material !== "object") return "";
          const material = item.purchase_order_material.material;
          return material && typeof material === "object" && "name" in material
            ? material.name
            : "";
        })
        .filter(Boolean)
        .join(", ");

    watch(options, fetchIncomingTransaction, { deep: true });
    onMounted(fetchIncomingTransaction);

    return {
      tableHeader,
      incomingTransactions,
      loading,
      options,
      totalData,
      totalPerPage,
      searchQuery,
      showFilters,
      filterOptions,
      appliedFilters,
      hasActiveFilters,
      activeFilterCount,
      getDeliveryStatus,
      onApply,
      onReset,
      onPageChange,
      onItemPerPageChange,
      onSort,
      generateMaterialList,
    };
  },
});
</script>
