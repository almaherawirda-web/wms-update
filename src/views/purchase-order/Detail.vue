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
                <!-- Sub PO -->
                <span
                  v-if="purchaseOrder.sub_number"
                  class="fs-2 fw-bold me-1 d-flex flex-column"
                >
                  <small class="text-muted fs-6"
                    >#{{ purchaseOrder.number }}</small
                  >
                  <span>{{ purchaseOrder.sub_number }}</span>
                </span>

                <!-- Without sub -->
                <span v-else class="fs-2 fw-bold me-1 d-flex gap-2">
                  <span>{{ purchaseOrder.number }}</span>
                </span>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap">
                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  :class="poStatus.bgClass"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="loading"
                      class="fs-2tx me-4"
                      :class="poStatus.iconClass"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span
                        class="fs-4 fw-bold d-block"
                        :class="poStatus.textClass"
                      >
                        {{ poStatus.label }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="dropbox"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block"
                        >Total Item Request</small
                      >
                      <span class="fs-4 fw-bold d-block">
                        {{
                          purchaseOrder.purchase_order_materials
                            ? purchaseOrder.purchase_order_materials.length
                            : 0
                        }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="String(purchaseOrder.number)" />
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

  <Loading v-if="loading" />

  <template v-else>
    <PurchaseOrderData
      v-if="activeTab === 'detail'"
      widget-classes="mb-5 mb-xl-8"
      :payloads="purchaseOrder"
      :others-purchasing="othersPurchasing"
    />

    <PurchaseOrderDelivery
      v-if="activeTab === 'delivery'"
      widget-classes="mb-5 mb-xl-8"
      :payloads="purchaseOrder"
      @update:payloads="updatePayloads"
    />
  </template>
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref, watch } from "vue";
import PurchaseOrderData from "@/components/pages/purchase-order/PurchaseOrderData.vue";
import { useRoute, useRouter } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import PurchaseOrderDelivery from "@/components/pages/purchase-order/PurchaseOrderDelivery.vue";
import errorHandler from "@/services/ErrorService";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { PurchaseOrder } from "@/services/purchase-order/type";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import Loading from "@/components/loading/content/Loading1.vue";

export default defineComponent({
  name: "purchase-order-detail",
  components: {
    Loading,
    PurchaseOrderDelivery,
    KTIcon,
    PurchaseOrderData,
    QrCodeImage,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const loading = ref<boolean>(false);

    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        name: "delivery",
        label: "Delivery",
      },
    ];

    const purchaseOrderStore = usePurchaseOrderStore();
    const purchaseOrder = ref<PurchaseOrder>({
      supplier: "",
      supplier_source: "",
      company_asset: "",
      number: "",
      sub_number: "",
      purchased_by: "",
      purchase_order_materials: [],
      is_approved: false,
      status: 1,
    });
    const othersPurchasing = ref<PurchaseOrder[]>([]);

    const statusMap: Record<
      number,
      { bgClass: string; textClass: string; iconClass: string; label: string }
    > = {
      1: {
        bgClass: "bg-light-primary",
        textClass: "text-primary",
        iconClass: "text-primary",
        label: "On Progress",
      },
      2: {
        bgClass: "bg-light-success",
        textClass: "text-success",
        iconClass: "text-success",
        label: "Done",
      },
      3: {
        bgClass: "bg-light-danger",
        textClass: "text-danger",
        iconClass: "text-danger",
        label: "Cancelled",
      },
    };

    const poStatus = computed(
      () => statusMap[purchaseOrder.value.status ?? 1] ?? statusMap[1]
    );

    const getDetail = () => {
      loading.value = true;

      purchaseOrderStore
        .detailPurchaseOrder(route.params.uuid.toString())
        .then((response) => {
          purchaseOrder.value = response.data.data;

          if (response.data.data.others_purchasing) {
            othersPurchasing.value = response.data.data.others_purchasing;
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const updatePayloads = () => {
      getDetail();
    };

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      getDetail();
    });

    watch(
      () => route.params.uuid,
      (newUuid, oldUuid) => {
        if (newUuid && newUuid !== oldUuid) {
          activeTab.value = "detail";
          getDetail();
        }
      }
    );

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
      loading,
      activeTab,
      tabList,
      purchaseOrder,
      othersPurchasing,
      poStatus,
      updatePayloads,
      onSetActiveTab,
    };
  },
});
</script>
