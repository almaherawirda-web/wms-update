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
                >
                  {{ productionStagingArea.name }}
                </a>
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="setting" icon-class="fs-4 me-1" />
                  {{ productionStagingArea.code ?? "-" }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="home-3" icon-class="fs-4 me-1" />
                  {{
                    typeof productionStagingArea.factory === "object"
                      ? productionStagingArea.factory?.name
                      : productionStagingArea.gcs_factory_name ?? "-"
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

  <ProductionStagingAreaData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionStagingArea"
  />

  <PalletPsaMaterial
    v-if="activeTab === 'material'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionStagingArea"
  />

  <ProductionStagingAreaSetting
    v-if="activeTab === 'setting'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionStagingArea"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import ProductionStagingAreaData from "@/components/pages/production-staging-area/ProductionStagingAreaData.vue";
import { useProductionStagingAreaStore } from "@/services/production-staging-area/ProductionStagingArea";
import type { ProductionStagingArea } from "@/services/production-staging-area/type";
import errorHandler from "@/services/ErrorService";
import PalletPsaMaterial from "@/components/pages/pallet/PalletPsaMaterial.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ProductionStagingAreaSetting from "@/components/pages/production-staging-area/ProductionStagingAreaSetting.vue";

export default defineComponent({
  name: "production-staging-area-detail",
  components: {
    ProductionStagingAreaSetting,
    KTIcon,
    PalletPsaMaterial,
    ProductionStagingAreaData,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "psa-detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "psa-material",
        name: "material",
        label: "Material",
      },
      {
        id: 3,
        classId: "psa-setting",
        name: "setting",
        label: "Setting",
      },
    ];

    const productionStagingAreaStore = useProductionStagingAreaStore();
    const productionStagingArea = ref<ProductionStagingArea>({
      code: "",
      name: "",
      factory: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const fetchPsa = () => {
      productionStagingAreaStore
        .detailPsa(id.toString())
        .then((response) => {
          productionStagingArea.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const updatePayloads = () => {
      fetchPsa();
    };

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      fetchPsa();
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
      productionStagingArea,
      updatePayloads,
      onSetActiveTab,
    };
  },
});
</script>
