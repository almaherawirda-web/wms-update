<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <div class="row mb-10">
        <div class="col-12">
          <FactoryDropdown @set-factory-value="onSetFactoryValue" />
        </div>
      </div>

      <template v-if="loading">
        <span>Loading...</span>
      </template>
      <template v-else>
        <div v-if="warehouses.length > 0" class="row">
          <!-- Tab list -->
          <div class="col-12 d-flex gap-2 mb-5">
            <template v-for="(warehouse, index) in warehouses" :key="index">
              <button
                class="btn d-flex align-items-center gap-2"
                :class="[
                  selectedTab === `tab-${index}`
                    ? 'btn-light-primary'
                    : 'btn-light',
                ]"
                @click="selectedTab = `tab-${index}`"
              >
                <KTIcon
                  v-if="warehouse.is_use_pallet"
                  icon-name="home-1"
                  class="fs-3"
                />
                <KTIcon v-else icon-name="milk" class="fs-3" />
                <span class="fs-5">{{ warehouse.name }}</span>
              </button>
            </template>
          </div>

          <!-- Tab content -->
          <div class="col-12">
            <template v-for="(warehouse, index) in warehouses" :key="index">
              <div v-if="selectedTab === `tab-${index}`">
                <WarehouseStagingArea
                  :payloads="warehouse"
                  :only-component="true"
                />
              </div>
            </template>
          </div>
        </div>
        <div v-else>
          <span>No warehouse data found.</span>
        </div>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";
import errorHandler from "@/services/ErrorService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { WarehouseSimpleList } from "@/services/warehouse/type";
import type { Options } from "@/core/types";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import WarehouseStagingArea from "@/components/pages/warehouse/WarehouseStagingArea.vue";

export default defineComponent({
  name: "finished-goods-staging-area-list",
  components: { WarehouseStagingArea, KTIcon, FactoryDropdown },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const loading = ref<boolean>(false);
    const warehouseStore = useWarehouseStore();
    const warehouses = ref<WarehouseSimpleList[]>([]);
    const options = ref<Options>({
      page: 1,
      length: 100,
      sort: "asc",
      sortColumn: "id",
      search: undefined,
    });
    const selectedTab = ref<string>("tab-0");
    const selectedFactory = ref<string>("");

    const fetchWarehouse = () => {
      loading.value = true;
      warehouses.value = [];

      warehouseStore
        .fetchWarehouse(
          {
            q: "",
            monitoring: true,
            warehouse_type: "finished_goods",
            factory: selectedFactory.value,
          },
          options.value
        )
        .then((response) => {
          warehouses.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onSetFactoryValue = (val) => {
      selectedFactory.value = val;
    };

    watchEffect(fetchWarehouse);

    return {
      loading,
      warehouses,
      selectedTab,
      onSetFactoryValue,
    };
  },
});
</script>
