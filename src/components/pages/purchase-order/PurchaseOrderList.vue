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
            placeholder="Search PO number..."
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
          v-if="appliedFilters.date_created?.length"
          class="badge badge-light-primary"
        >
          <i class="fas fa-calendar fs-9 me-1"></i> Date Created
        </span>
        <span
          v-if="appliedFilters.estimation_arrival_time?.length"
          class="badge badge-light-primary"
        >
          <i class="fas fa-calendar-check fs-9 me-1"></i> Estimated Arrival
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
              >Date Created</label
            >
            <el-date-picker
              type="daterange"
              v-model="filterOptions.date_created"
              style="width: 100%"
            />
          </div>
          <div class="col-12 col-lg-4">
            <label class="form-label fw-semibold fs-7 text-muted mb-1"
              >Estimated Arrival</label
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
        :data="purchaseOrders"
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
        <template v-slot:po_number="{ row: data }">
          <div class="d-flex flex-column ps-4 gap-1">
            <!-- Status -->
            <div class="d-flex">
              <span class="badge" :class="`badge-${data.status_color}`">
                {{ data.status_label }}
              </span>
            </div>

            <!-- PO Number -->
            <span v-if="!data.sub_number" class="text-black">{{
              data.number
            }}</span>
            <div v-else class="d-flex flex-column">
              <small class="text-muted">#{{ data.number }}</small>
              <span v-if="data.sub_number" class="text-black">{{
                data.sub_number
              }}</span>
            </div>

            <!-- Data asset -->
            <div v-if="data.asset">
              <small class="badge badge-secondary fs-9">{{ data.asset }}</small>
            </div>
          </div>
        </template>
        <template v-slot:source="{ row: data }">
          <span class="text-black">{{ data.supplier_source }}</span>
          <small class="d-block text-muted">{{ data.supplier_name }}</small>
        </template>
        <template v-slot:estimated_arrival_time="{ row: data }">
          <div class="d-flex flex-column fs-7">
            <span class="text-muted p-0"
              >Created Date:
              <span class="p-0 text-black">{{
                $dateFormat(data.po_created_date ?? "")
              }}</span>
            </span>
            <span class="text-muted p-0"
              >Estimated:
              <span class="p-0 text-black">{{
                $dateFormat(data.estimated_arrival_time ?? "")
              }}</span>
            </span>
            <span class="text-muted p-0"
              >Actual:
              <span class="p-0 text-black">{{
                $dateFormat(data.actual_arrival_time ?? "")
              }}</span>
            </span>
          </div>
        </template>
        <template v-slot:total_materials="{ row: data }">
          <div
            v-for="(mat, matIndex) in data.purchase_order_materials"
            :key="matIndex"
            class="d-flex align-items-center gap-2 mb-1"
          >
            <span class="badge badge-light-primary">{{ mat.name }}</span>
            <small class="text-muted">{{
              $numberFormat(mat.quantity ?? 0)
            }}</small>
          </div>
        </template>
        <template v-slot:deliveries="{ row: data }">
          <div class="d-flex flex-column">
            <div
              v-for="(material, indexMaterial) in data.purchase_order_materials"
              :key="indexMaterial"
              class="badge border border-dashed d-flex flex-column flex-start gap-2"
            >
              <span>{{ material.name }}</span>
              <template
                v-for="(
                  delivery, indexDelivery
                ) in material.incoming_transactions"
                :key="indexDelivery"
              >
                <RouterLink :to="`/incoming-transactions/${delivery.uuid}`">
                  <div
                    class="badge border border-dashed d-flex gap-2"
                    :class="`bg-light-${delivery.delivery_color} border-${delivery.delivery_color}`"
                  >
                    <span>{{ delivery.delivery_number }}</span
                    >|
                    <span
                      ><i class="fas fa-truck fs-8 text-muted"></i>
                      {{
                        $dateFormat(delivery.estimated_arrival_time ?? "")
                      }}</span
                    >
                    <span
                      ><i class="fas fa-check fs-8 text-muted"></i>
                      {{
                        $dateFormat(delivery.actual_arrival_time ?? "")
                      }}</span
                    >
                  </div>
                </RouterLink>
              </template>

              <template v-if="material.incoming_transactions.length === 0">
                <span
                  class="badge border border-dashed bg-light border-secondary d-flex gap-2"
                >
                  No delivery data.
                </span>
              </template>
            </div>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <div class="dropdown">
            <button
              class="btn btn-sm btn-light dropdown-toggle"
              type="button"
              :id="`dropdown-${data.uuid}`"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="fas fa-ellipsis-v"></i>
            </button>
            <ul
              class="dropdown-menu"
              :aria-labelledby="`dropdown-${data.uuid}`"
            >
              <li>
                <RouterLink
                  :to="`/purchase-orders/${data.uuid}`"
                  class="dropdown-item"
                >
                  <div class="d-flex gap-2 align-items-center px-3">
                    <KTIcon icon-name="folder" icon-class="fs-3" />
                    <span>Detail</span>
                  </div>
                </RouterLink>
              </li>
            </ul>
          </div>
        </template>
      </Datatable>
    </div>

    <div class="card-footer">
      <PurchaseOrderFooter />
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref, watch } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { NewPurchaseOrderProperties } from "@/services/purchase-order/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import PurchaseOrderFooter from "@/components/pages/purchase-order/PurchaseOrderFooter.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import SupplierDropdown from "@/components/pages/supplier/SupplierDropdown.vue";

export default defineComponent({
  name: "purchase-order-list",
  components: {
    SupplierDropdown,
    KTIcon,
    PurchaseOrderFooter,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "PO Number",
        columnLabel: "po_number",
        sortEnabled: true,
        columnStyle: "ps-4 w-200px",
      },
      { columnName: "Source", columnLabel: "source", columnStyle: "w-200px" },
      { columnName: "PO Arrival Time", columnLabel: "estimated_arrival_time" },
      {
        columnName: "Material",
        columnLabel: "total_materials",
        columnStyle: "w-150px",
      },
      {
        columnName: "Deliveries",
        columnLabel: "deliveries",
        columnStyle: "w-250px",
      },
      { columnName: "", columnLabel: "actions" },
    ]);

    const purchaseOrderStore = usePurchaseOrderStore();
    const purchaseOrders = ref<NewPurchaseOrderProperties[]>([]);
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

    const filterOptions = ref({
      supplier: "",
      date_created: [] as Date[],
      estimation_arrival_time: [] as Date[],
    });

    const appliedFilters = ref({
      supplier: "",
      date_created: [] as Date[],
      estimation_arrival_time: [] as Date[],
      search: "",
    });

    const showFilters = ref(false);

    const activeFilterCount = computed(
      () =>
        [
          appliedFilters.value.supplier,
          appliedFilters.value.date_created?.length,
          appliedFilters.value.estimation_arrival_time?.length,
          appliedFilters.value.search,
        ].filter(Boolean).length
    );

    const hasActiveFilters = computed(() => activeFilterCount.value > 0);

    const fetchPurchaseOrder = () => {
      loading.value = true;
      purchaseOrderStore
        .fetchPurchaseOrder(
          {
            q: appliedFilters.value.search,
            supplier: appliedFilters.value.supplier,
            date_created: appliedFilters.value.date_created,
            estimation_arrival_time:
              appliedFilters.value.estimation_arrival_time,
          },
          options.value
        )
        .then((response) => {
          purchaseOrders.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onApply = () => {
      appliedFilters.value = {
        supplier: filterOptions.value.supplier,
        date_created: filterOptions.value.date_created,
        estimation_arrival_time: filterOptions.value.estimation_arrival_time,
        search: searchQuery.value,
      };
      options.value.page = 1;
      fetchPurchaseOrder();
    };

    const onReset = () => {
      filterOptions.value = {
        supplier: "",
        date_created: [],
        estimation_arrival_time: [],
      };
      searchQuery.value = "";
      appliedFilters.value = {
        supplier: "",
        date_created: [],
        estimation_arrival_time: [],
        search: "",
      };
      options.value.page = 1;
      fetchPurchaseOrder();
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

    watch(options, fetchPurchaseOrder, { deep: true });
    onMounted(fetchPurchaseOrder);

    return {
      tableHeader,
      purchaseOrders,
      loading,
      options,
      totalData,
      totalPerPage,
      searchQuery,
      filterOptions,
      appliedFilters,
      showFilters,
      hasActiveFilters,
      activeFilterCount,
      onApply,
      onReset,
      onPageChange,
      onItemPerPageChange,
      onSort,
    };
  },
});
</script>
