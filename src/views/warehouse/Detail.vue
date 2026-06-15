<template>
  <div class="card mb-5 mb-xxl-8">
    <div class="card-body pb-0 pt-1">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-3 pt-5">
        <div class="flex-grow-1">
          <div
            class="d-flex justify-content-between align-items-start flex-wrap mb-2"
          >
            <div class="d-flex flex-column">
              <div class="d-flex align-items-center mb-2">
                <a
                  href="#"
                  class="text-gray-800 text-hover-primary fs-2 fw-bold me-1"
                  >{{ warehouse.name }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="setting" icon-class="fs-4 me-1" />
                  {{ warehouse.code }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="home-3" icon-class="fs-4 me-1" />
                  {{
                    typeof warehouse.factory === "object"
                      ? warehouse.factory?.name
                      : ""
                  }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="gear" icon-class="fs-4 me-1" />
                  {{
                    typeof warehouse.type === "object"
                      ? warehouse.type?.name
                      : ""
                  }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="d-flex overflow-auto pt-3">
        <ul
          class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap"
        >
          <li v-for="tab in tabList" v-bind:key="tab.id" class="nav-item">
            <a
              v-if="tab.show"
              :id="`${tab.id}`"
              href="#"
              class="nav-link text-active-primary me-6 pb-5"
              :class="[activeTab === tab.name ? 'active' : '']"
              @click.prevent="onSetActiveTab(tab.name)"
            >
              {{ tab.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <WarehouseData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="warehouse"
    @update:payloads="updatePayloads"
  />

  <WarehouseLayout
    v-if="activeTab === 'layout'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="warehouse"
    @update:payloads="updatePayloads"
  />

  <WarehouseLoadingBay
    v-if="activeTab === 'loading-bay'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="warehouse"
  />

  <WarehouseStagingArea
    v-if="activeTab === 'staging-area'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="warehouse"
  />

  <WarehouseLayoutConfig
    v-if="activeTab === 'new-layout'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="warehouse"
    @update:payloads="updatePayloads"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import WarehouseData from "@/components/pages/warehouse/WarehouseData.vue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type { Warehouse } from "@/services/warehouse/type";
import errorHandler from "@/services/ErrorService";
import WarehouseLayout from "@/components/pages/warehouse/WarehouseLayout.vue";
import WarehouseLoadingBay from "@/components/pages/warehouse/WarehouseLoadingBay.vue";
import WarehouseStagingArea from "@/components/pages/warehouse/WarehouseStagingArea.vue";
import WarehouseLayoutConfig from "@/components/pages/warehouse/layout/WarehouseLayoutConfig.vue";

export default defineComponent({
  name: "warehouse-detail",
  components: {
    WarehouseLayoutConfig,
    WarehouseStagingArea,
    WarehouseLoadingBay,
    WarehouseLayout,
    WarehouseData,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "warehouse-detail",
        name: "detail",
        label: "Detail",
        show: true,
      },
      {
        id: 2,
        classId: "warehouse-layout",
        name: "layout",
        label: "Layout",
        show: false,
      },
      {
        id: 3,
        classId: "warehouse-history",
        name: "history",
        label: "History",
        show: false,
      },
      {
        id: 4,
        classId: "loading-bay",
        name: "loading-bay",
        label: "Loading Bay",
        show: false,
      },
      {
        id: 5,
        classId: "staging-area",
        name: "staging-area",
        label: "Staging Area",
        show: false,
      },
      {
        id: 6,
        classId: "new-layout",
        name: "new-layout",
        label: "Layout (New)",
        show: false,
      },
    ];

    const warehouseStore = useWarehouseStore();
    const warehouse = ref<Warehouse>({
      code: "",
      name: "",
      factory: "",
      type: "",
      grade: "",
      area: "",
      location: "",
      capacity: "",
      capacity_uom: "",
      contact_person: "",
      contact_number: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const fetchWarehouse = () => {
      warehouseStore
        .detailWarehouse(id.toString())
        .then((response) => {
          warehouse.value = response.data.data;

          if (typeof warehouse.value.tools === "object") {
            tabList[1].show = warehouse.value.tools.layout;
            tabList[5].show = warehouse.value.tools.layout;
            tabList[3].show = warehouse.value.tools.finished_goods;
            tabList[4].show = warehouse.value.tools.finished_goods;
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const updatePayloads = () => {
      fetchWarehouse();
    };

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      fetchWarehouse();
    });

    watch(
      () => route.query.tab,
      (newTab) => {
        if (newTab && tabList.some((tab) => tab.name === newTab)) {
          activeTab.value = newTab as string;
        }
      },
      { immediate: true }
    );

    return {
      id,
      activeTab,
      tabList,
      warehouse,
      updatePayloads,
      onSetActiveTab,
    };
  },
});
</script>
