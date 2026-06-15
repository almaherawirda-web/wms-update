<template>
  <div class="row mb-7">
    <div class="col-12 col-md-3 mb-5 mb-md-0">
      <div class="card">
        <div class="card-body px-3 py-3">
          <div class="d-flex flex-column gap-2">
            <template v-for="(item, index) in tabList" :key="index">
              <button
                :id="String(item.id)"
                type="button"
                class="btn"
                :class="[selectedTab === item.name ? 'btn-primary' : '']"
                @click="onSetActiveTab(item.name)"
              >
                <span>{{ item.label }}</span>
              </button>
            </template>
          </div>
        </div>
      </div>
    </div>

    <div class="col-12 col-md-9">
      <!-- Material information -->
      <Material v-if="selectedTab === 'material'" :payloads="payloads" />
      <!-- End -->

      <!-- PSA information -->
      <Information
        v-if="selectedTab === 'psa-information'"
        :payloads="payloads"
      />
      <!-- End -->

      <!-- Request confirmation -->
      <RequestConfirmation
        v-if="selectedTab === 'request-confirmation'"
        :payloads="payloads"
        @update:payloads="onUpdatePayloads"
      />
      <!-- End -->

      <!-- Delivery list -->
      <DeliveryList
        v-if="selectedTab === 'delivery-list'"
        :payloads="payloads"
        @update:payloads="onUpdatePayloads"
      />
      <!-- End -->
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ProductionOrder } from "@/services/production-order/type";
import Material from "@/components/pages/production-order/delivery-order/ProductionOrderDeliveryMaterial.vue";
import Information from "@/components/pages/production-order/delivery-order/ProductionOrderDeliveryInformationLocation.vue";
import RequestConfirmation from "@/components/pages/production-order/delivery-order/ProductionOrderDeliveryRequestConfirmation.vue";
import { useRoute, useRouter } from "vue-router";
import DeliveryList from "@/components/pages/production-order/delivery-order/ProductionOrderDeliveryList.vue";

export default defineComponent({
  name: "production-order-delivery",
  components: {
    DeliveryList,
    RequestConfirmation,
    Information,
    Material,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props, { emit }) {
    const route = useRoute();
    const router = useRouter();

    const tabList = [
      { id: 1, label: "Material", name: "material" },
      { id: 2, label: "PSA Information", name: "psa-information" },
      { id: 3, label: "Request Confirmation", name: "request-confirmation" },
      { id: 4, label: "Delivery List", name: "delivery-list" },
    ];

    const selectedTab = ref<string>("material");

    const onSetActiveTab = (section: string) => {
      if (section !== selectedTab.value) {
        selectedTab.value = section;
        router.push({ query: { ...route.query, section } });
      }
    };

    const onUpdatePayloads = () => {
      emit("update:payloads");
    };

    watch(
      () => route.query.section,
      (newTab) => {
        if (newTab && tabList.some((tab) => tab.name === newTab)) {
          selectedTab.value = newTab as string;
        }
      },
      { immediate: true }
    );

    return {
      selectedTab,
      tabList,
      onSetActiveTab,
      onUpdatePayloads,
    };
  },
});
</script>
