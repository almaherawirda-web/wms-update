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
                  >{{ material.name }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="gear" icon-class="fs-4 me-1" />
                  {{
                    typeof material.material_category === "object"
                      ? material.material_category?.name
                      : ""
                  }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="cube-2" icon-class="fs-4 me-1" />
                  {{
                    typeof material.uom === "object"
                      ? material.uom?.abbreviation
                      : ""
                  }}
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1 pe-8">
              <div class="d-flex flex-wrap">
                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <div class="fs-2 fw-bold">0</div>
                  </div>

                  <div class="fw-semibold fs-6 text-gray-500">Total items</div>
                </div>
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

  <MaterialData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="material"
  />
  <MaterialSpecificationDetailList
    v-if="activeTab === 'specification'"
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></MaterialSpecificationDetailList>
  <MaterialDistribution
    v-if="activeTab === 'distribution'"
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></MaterialDistribution>
  <MaterialHistory
    v-if="activeTab === 'history'"
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  ></MaterialHistory>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import MaterialData from "@/components/pages/material/MaterialData.vue";
import errorHandler from "@/services/ErrorService";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { Material } from "@/services/material/type";
import MaterialSpecificationDetailList from "@/components/pages/material/MaterialSpecificationDetailList.vue";
import MaterialDistribution from "@/components/pages/material/MaterialDistribution.vue";
import MaterialHistory from "@/components/pages/material/MaterialHistory.vue";

export default defineComponent({
  name: "material-detail",
  components: {
    MaterialHistory,
    MaterialDistribution,
    MaterialSpecificationDetailList,
    MaterialData,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref<string>("detail");
    const tabList = [
      {
        id: 1,
        classId: "material-detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "material-specification",
        name: "specification",
        label: "Specification",
      },
      {
        id: 3,
        classId: "material-distribution",
        name: "distribution",
        label: "Distribution",
      },
      {
        id: 4,
        classId: "material-history",
        name: "history",
        label: "History",
      },
    ];

    const materialStore = useMaterialStore();
    const material = ref<Material>({
      name: "",
      sku_code: "",
      sku_name: "",
      type: "",
      bag_conversion_weight: "",
      is_need_chiller: false,
      material_category: "",
      uom: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      materialStore
        .detailMaterial(id.toString())
        .then((response) => {
          material.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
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
      route,
      id,
      material,
      activeTab,
      tabList,
      onSetActiveTab,
    };
  },
});
</script>
