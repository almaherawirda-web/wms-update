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
                  {{ productionNumber.number }}
                </a>
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="home-3" icon-class="fs-4 me-1" />
                  <span>Factory Cicurug 3</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="String(productionNumber.number)" />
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

  <ProductionNumberData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionNumber"
  />

  <ProductionNumberMaterialUsage
    v-if="activeTab === 'material-usage'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionNumber"
  />

  <ProductionNumberFreshMilk
    v-if="activeTab === 'fresh-milk'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionNumber"
  />

  <ProductionNumberTransfer
    v-if="activeTab === 'transfer-information'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionNumber"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import { useRoute, useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useProductionNumberStore } from "@/services/production-number/ProductionNumberService";
import type { ProductionNumber } from "@/services/production-number/type";
import ProductionNumberData from "@/components/pages/production-number/ProductionNumberData.vue";
import ProductionNumberMaterialUsage from "@/components/pages/production-number/ProductionNumberMaterialUsage.vue";
import ProductionNumberFreshMilk from "@/components/pages/production-number/ProductionNumberFreshMilk.vue";
import ProductionNumberTransfer from "@/components/pages/production-number/ProductionNumberTransfer.vue";

export default defineComponent({
  name: "production-number-detail",
  components: {
    ProductionNumberTransfer,
    ProductionNumberFreshMilk,
    ProductionNumberMaterialUsage,
    ProductionNumberData,
    QrCodeImage,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "material-usage",
        name: "material-usage",
        label: "Material Usage",
      },
      {
        id: 3,
        classId: "fresh-milk",
        name: "fresh-milk",
        label: "Fresh Milk",
      },
      {
        id: 4,
        classId: "transfer-information",
        name: "transfer-information",
        label: "Transfer Information",
      },
    ];

    const productionNumberStore = useProductionNumberStore();
    const productionNumber = ref<ProductionNumber>({
      uuid: "",
      number: "",
    });

    const fetchProduction = () => {
      productionNumberStore
        .detailProductionNumber(id.toString())
        .then((response) => {
          productionNumber.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const updatePayloads = () => {
      fetchProduction();
    };

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      fetchProduction();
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
      productionNumber,
      updatePayloads,
      onSetActiveTab,
    };
  },
});
</script>
