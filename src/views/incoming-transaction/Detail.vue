<template>
  <div class="card mb-5 mb-xxl-8">
    <div class="card-body pb-0 pt-1">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-3 pt-5">
        <div v-if="!loading" class="flex-grow-1">
          <div
            class="d-flex justify-content-between align-items-start flex-wrap mb-2"
          >
            <div class="d-flex flex-column">
              <div class="d-flex align-items-center mb-2">
                <a
                  href="#"
                  class="text-gray-800 text-hover-primary fs-2 fw-bold me-1"
                  >{{ incomingTransaction.delivery_number }}</a
                >
              </div>
            </div>
          </div>
          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap">
                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  :class="deliveryStatus.bgClass"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="loading"
                      class="fs-2tx me-4"
                      :class="deliveryStatus.iconClass"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span
                        class="fs-4 fw-bold d-block"
                        :class="deliveryStatus.textClass"
                      >
                        {{ deliveryStatus.label }}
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
                          incomingTransaction.incoming_transaction_materials
                            ?.length ?? 0
                        }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="!loading" class="flex-shrink-1 text-end">
          <QrCodeImage :text="String(incomingTransaction.delivery_number)" />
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

  <IncomingTransactionData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="incomingTransaction"
  />

  <IncomingTransactionItem
    v-if="activeTab === 'delivery-item'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="incomingTransaction"
  />
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import type { IncomingTransaction } from "@/services/incoming-transaction/type";
import errorHandler from "@/services/ErrorService";
import IncomingTransactionData from "@/components/pages/incoming-transaction/IncomingTransactionData.vue";
import IncomingTransactionItem from "@/components/pages/incoming-transaction/IncomingTransactionItem.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";

export default defineComponent({
  name: "incoming-transaction-detail",
  components: {
    QrCodeImage,
    IncomingTransactionItem,
    IncomingTransactionData,
    KTIcon,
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
        name: "delivery-item",
        label: "Delivery Item",
      },
    ];

    const incomingTransactionStore = useIncomingTransactionStore();
    const incomingTransaction = ref<IncomingTransaction>({
      delivery_number: "",
      truck_number: "",
      truck_type: "",
      supplier: "",
      receiving_transaction: "",
      status: 1,
    });

    const statusMap: Record<
      number,
      { bgClass: string; textClass: string; iconClass: string; label: string }
    > = {
      1: {
        bgClass: "bg-light-warning",
        textClass: "text-warning",
        iconClass: "text-warning",
        label: "Delivery",
      },
      2: {
        bgClass: "bg-light-success",
        textClass: "text-success",
        iconClass: "text-success",
        label: "Received",
      },
      3: {
        bgClass: "bg-light-danger",
        textClass: "text-danger",
        iconClass: "text-danger",
        label: "Cancelled",
      },
      4: {
        bgClass: "bg-light-primary",
        textClass: "text-primary",
        iconClass: "text-primary",
        label: "Adjusted",
      },
      5: {
        bgClass: "bg-light-danger",
        textClass: "text-danger",
        iconClass: "text-danger",
        label: "Rejected",
      },
    };

    const deliveryStatus = computed(
      () => statusMap[incomingTransaction.value.status ?? 1] ?? statusMap[1]
    );

    const getDetail = () => {
      loading.value = true;

      incomingTransactionStore
        .detailIncomingTransaction(route.params.uuid.toString())
        .then((response) => {
          incomingTransaction.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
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
      (newUuid) => {
        if (newUuid) {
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
      incomingTransaction,
      deliveryStatus,
      onSetActiveTab,
    };
  },
});
</script>
