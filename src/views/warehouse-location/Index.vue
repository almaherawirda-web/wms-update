<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-body p-9">
      <div class="row mb-10">
        <div class="col-12">
          <FactoryDropdown @set-factory-value="onSetFactoryValue" />
        </div>
      </div>

      <template v-if="loading">
        <span>Rendering the layout...</span>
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
              <div v-if="selectedTab === `tab-${index}`" class="card mb-5">
                <div class="card-header border-0 pt-5">
                  <h3 class="card-title align-items-start">
                    <span>
                      <KTIcon icon-name="home-2" icon-class="fs-1 me-4" />
                    </span>
                    <span class="d-flex flex-column">
                      <span class="card-label fw-bold fs-3 mb-1">
                        {{ warehouse.name }}
                        <span class="text-muted"
                          >({{
                            warehouse.is_use_pallet ? "Pallet" : "Non-Pallet"
                          }})</span
                        >
                      </span>
                      <span class="text-muted mt-1 fw-semibold fs-7">{{
                        warehouse.factory_name ? warehouse.factory_name : "-"
                      }}</span>
                    </span>
                  </h3>
                </div>
                <div class="card-body">
                  <WarehouseLocationRack
                    v-if="warehouse.is_use_pallet"
                    :payloads="warehouse"
                  />
                  <WarehouseLocationTank v-else :payloads="warehouse" />
                </div>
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
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { WarehouseSimpleList } from "@/services/warehouse/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { getAssetPath } from "@/core/helpers/assets";
import WarehouseLocationRack from "@/components/pages/warehouse-location/WarehouseLocationRack.vue";
import WarehouseLocationTank from "@/components/pages/warehouse-location/WarehouseLocationTank.vue";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";

export default defineComponent({
  name: "warehouse-location-index",
  methods: { getAssetPath },
  components: {
    FactoryDropdown,
    WarehouseLocationTank,
    WarehouseLocationRack,
    KTIcon,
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
            warehouse_type: "general",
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
