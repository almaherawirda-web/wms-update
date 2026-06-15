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
                  {{ dispatchOrder.dispatch_number ?? "-" }}
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap">
                <div
                  class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <KTIcon
                      icon-name="dropbox"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Total Request</small>
                      <span class="fs-4 fw-bold d-block">{{
                        $numberFormat(dispatchOrder.total_amount_item ?? 0)
                      }}</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  :class="`bg-light-${dispatchOrder.status_color}`"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="check-square"
                      class="fs-2tx me-4"
                      :class="`text-${dispatchOrder.status_color}`"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span class="fs-4 fw-bold d-block">{{
                        dispatchOrder.status_label ?? "-"
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="dispatchOrder.dispatch_number ?? ''" />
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

  <DispatchOrderData
    v-if="activeTab === 'information-detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="dispatchOrder"
  />

  <DispatchOrderPallet
    v-if="activeTab === 'pallet-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="dispatchOrder"
  />

  <DispatchOrderCarton
    v-if="activeTab === 'carton-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="dispatchOrder"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import errorHandler from "@/services/ErrorService";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import type { DispatchOrder } from "@/services/dispatch-order/type";
import DispatchOrderData from "@/components/pages/dispatch-order/DispatchOrderData.vue";
import DispatchOrderCarton from "@/components/pages/dispatch-order/DispatchOrderCarton.vue";
import DispatchOrderPallet from "@/components/pages/dispatch-order/DispatchOrderPallet.vue";

export default defineComponent({
  name: "dispatch-order-detail",
  components: {
    DispatchOrderPallet,
    DispatchOrderCarton,
    DispatchOrderData,
    QrCodeImage,
    KTIcon,
  },
  setup() {
    const tabList = [
      {
        id: 1,
        classId: "information-detail",
        name: "information-detail",
        label: "Information Detail",
      },
      {
        id: 2,
        classId: "pallet-list",
        name: "pallet-list",
        label: "Pallet List",
      },
      {
        id: 3,
        classId: "carton-list",
        name: "carton-list",
        label: "Carton List",
      },
    ];

    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("information-detail");
    const dispatchOrderStore = useDispatchOrderStore();
    const dispatchOrder = ref<DispatchOrder>({
      uuid: "",
      dispatch_number: "",
      truck_number: "",
      delivery_date: "",
      source_factory: "",
      destination_location: "",
      request_type: "",
      status_color: "",
      status_label: "",
      total_amount_item: 0,
    });

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    const getDetail = () => {
      dispatchOrderStore
        .detailOrder(id.toString())
        .then((response) => {
          dispatchOrder.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();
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
      tabList,
      activeTab,
      dispatchOrder,
      onSetActiveTab,
    };
  },
});
</script>
