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
                  >{{ productionOrder.order_number }}</a
                >
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="String(productionOrder.order_number)" />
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

  <OrderData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionOrder"
  />

  <Delivery
    v-if="activeTab === 'delivery-order'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionOrder"
    @update:payloads="updatePayloads"
  />

  <TippingArea
    v-if="activeTab === 'tipping-area'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionOrder"
  />

  <FillingPacking
    v-if="activeTab === 'filling-packing'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="productionOrder"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import type { ProductionOrder } from "@/services/production-order/type";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import OrderData from "@/components/pages/production-order/ProductionOrderData.vue";
import Delivery from "@/components/pages/production-order/ProductionOrderDelivery.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import TippingArea from "@/components/pages/production-order/ProductionOrderTippingArea.vue";
import FillingPacking from "@/components/pages/production-order/ProductionOrderFillingPacking.vue";

export default defineComponent({
  name: "production-order-detail",
  components: {
    QrCodeImage,
    FillingPacking,
    TippingArea,
    Delivery,
    OrderData,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "po-detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "delivery-order",
        name: "delivery-order",
        label: "Delivery Order",
      },
      {
        id: 3,
        classId: "tipping-area",
        name: "tipping-area",
        label: "Tipping Area",
      },
      {
        id: 4,
        classId: "filling-packing",
        name: "filling-packing",
        label: "Filling & Packing",
      },
    ];

    const productionOrderStore = useProductionOrderStore();
    const productionOrder = ref<ProductionOrder>({
      uuid: "",
      order_number: "",
      year: 0,
      month: 0,
      week: 0,
      priority: 0,
      batch: 0,
      factory: "",
      materials: [],
      created_at: "",
      updated_at: "",
      material_order: "",
    });

    const fetchProductionOrder = () => {
      productionOrderStore
        .detailProductionOrder(id.toString())
        .then((response) => {
          productionOrder.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const updatePayloads = () => {
      fetchProductionOrder();
    };

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      fetchProductionOrder();
    });

    watch(
      () => route.query.tab,
      (newTab) => {
        if (newTab && tabList.some((tab) => tab.name === newTab)) {
          activeTab.value = newTab as string;

          if (newTab !== "delivery-order") {
            const newQuery = { ...route.query };
            delete newQuery.section;

            router.replace({ query: newQuery });
          }
        }
      },
      { immediate: true }
    );

    return {
      id,
      activeTab,
      tabList,
      productionOrder,
      updatePayloads,
      onSetActiveTab,
    };
  },
});
</script>
