<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-body p-9">
      <div class="row">
        <div class="col-12 d-flex flex-wrap gap-2 mb-5">
          <div class="dropdown">
            <button
              class="btn dropdown-toggle"
              data-bs-toggle="dropdown"
              :class="[
                selectedTab === `tab-summary`
                  ? 'btn-light-primary'
                  : 'btn-light',
              ]"
            >
              Summary
            </button>
            <ul class="dropdown-menu">
              <li>
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="onSelectSummary('location')"
                  >Location</a
                >
              </li>
              <li>
                <a
                  class="dropdown-item"
                  href="#"
                  @click.prevent="onSelectSummary('category')"
                  >Category</a
                >
              </li>
            </ul>
          </div>

          <template v-if="isLoadingWarehouses">
            <span class="btn btn-light disabled">
              <span class="spinner-border spinner-border-sm me-2"></span>
              Loading...
            </span>
          </template>

          <template v-for="item in warehouses" :key="item.uuid">
            <button
              class="btn d-flex align-items-center gap-2"
              :class="[
                selectedTab === `tab-${item.uuid}`
                  ? 'btn-light-primary'
                  : 'btn-light',
              ]"
              @click="selectedTab = `tab-${item.uuid}`"
            >
              <KTIcon icon-name="home-1" class="fs-3" />
              <span class="fs-5">{{ item.name }}</span>
            </button>
          </template>
        </div>

        <div class="col-12">
          <div v-if="selectedTab === 'tab-summary'">
            <SummaryLocationType v-if="selectedSummary === 'location'" />
            <SummaryMaterialCategory v-if="selectedSummary === 'category'" />
          </div>

          <template v-for="item in warehouses" :key="item.uuid">
            <WarehouseLayoutView
              v-if="selectedTab === `tab-${item.uuid}`"
              :warehouse="item"
            />
          </template>

          <div
            v-if="
              !isLoadingWarehouses &&
              warehouses.length === 0 &&
              selectedTab !== 'tab-summary'
            "
            class="text-center text-muted py-5"
          >
            No warehouses available.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import WarehouseLayoutView from "@/components/pages/warehouse/summary/WarehouseLayoutView.vue";
import SummaryLocationType from "@/components/pages/summary/SummaryLocationType.vue";
import SummaryMaterialCategory from "@/components/pages/summary/SummaryMaterialCategory.vue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { Warehouse } from "@/services/warehouse/type";

export default defineComponent({
  name: "warehouse-summary",
  components: {
    SummaryMaterialCategory,
    SummaryLocationType,
    WarehouseLayoutView,
    KTIcon,
  },
  setup() {
    const warehouseStore = useWarehouseStore();

    const warehouses = ref<Warehouse[]>([]);
    const isLoadingWarehouses = ref(false);
    const selectedTab = ref<string>("tab-summary");
    const selectedSummary = ref<string>("location");

    const onSelectSummary = (summary: string) => {
      selectedTab.value = "tab-summary";
      selectedSummary.value = summary;
    };

    const loadWarehouses = async () => {
      isLoadingWarehouses.value = true;
      try {
        const res = await warehouseStore.fetchWarehouse(
          { q: "" },
          { page: 1, length: 100, sort: "asc", sortColumn: "id" }
        );
        warehouses.value = res.data?.data.records ?? [];
      } catch {
        warehouses.value = [];
      } finally {
        isLoadingWarehouses.value = false;
      }
    };

    onMounted(loadWarehouses);

    return {
      warehouses,
      isLoadingWarehouses,
      selectedTab,
      selectedSummary,
      onSelectSummary,
    };
  },
});
</script>
