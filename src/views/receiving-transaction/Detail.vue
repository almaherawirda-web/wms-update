<template>
  <div class="card mb-5 mb-xxl-8">
    <div class="card-body pb-0 pt-1">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-3 pt-5">
        <div class="flex-grow-1 w-100">
          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap mb-3">
                <span class="badge badge-light-primary">{{
                  receivingTransaction.status_text
                }}</span>

                <a href="#" class="ms-5" @click="downloadForm">
                  <small><i class="fas fa-download"></i> Download Form</small>
                </a>

                <a href="#" class="ms-5" @click="downloadQr">
                  <small><i class="fas fa-qrcode"></i> Download QR</small>
                </a>
              </div>

              <div class="d-flex flex-wrap">
                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <div>
                      <small class="text-muted d-block">Shipping Number</small>
                      <span class="fs-4 fw-bold d-block">
                        {{
                          typeof receivingTransaction.incoming_transaction ===
                          "object"
                            ? receivingTransaction.incoming_transaction
                                .delivery_number
                            : ""
                        }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <div>
                      <small class="text-muted d-block">PO Number</small>
                      <span class="fs-4 fw-bold d-block">
                        {{
                          typeof receivingTransaction.purchase_order ===
                          "object"
                            ? receivingTransaction.purchase_order.number
                            : ""
                        }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <div>
                      <small class="text-muted d-block">Material ID</small>
                      <span class="fs-4 fw-bold d-block">
                        {{ receivingTransaction.material_number }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="String(receivingTransaction.material_number)" />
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

  <ReceivingTransactionDetail
    v-if="activeTab === 'information-detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="receivingTransaction"
  ></ReceivingTransactionDetail>

  <ReceivingTransactionData
    v-if="activeTab === 'receiving'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="receivingTransaction"
  ></ReceivingTransactionData>

  <ReceivingTransactionSpecification
    v-if="activeTab === 'specification'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="receivingTransaction"
  ></ReceivingTransactionSpecification>

  <ReceivingTransactionPallet
    v-if="activeTab === 'pallet'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="receivingTransaction"
  ></ReceivingTransactionPallet>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getAssetPath } from "@/core/helpers/assets";
import ReceivingTransactionDetail from "@/components/pages/receiving-transaction/ReceivingTransactionDetail.vue";
import errorHandler from "@/services/ErrorService";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import ReceivingTransactionData from "@/components/pages/receiving-transaction/ReceivingTransactionData.vue";
import ReceivingTransactionSpecification from "@/components/pages/receiving-transaction/ReceivingTransactionSpecification.vue";
import ReceivingTransactionPallet from "@/components/pages/receiving-transaction/ReceivingTransactionPallet.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import { push } from "notivue";

export default defineComponent({
  name: "receiving-transaction-detail",
  methods: { getAssetPath },
  components: {
    QrCodeImage,
    ReceivingTransactionPallet,
    ReceivingTransactionSpecification,
    ReceivingTransactionData,
    ReceivingTransactionDetail,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("information-detail");
    const tabList = [
      {
        id: 1,
        classId: "information-detail",
        name: "information-detail",
        label: "Information Detail",
      },
      {
        id: 2,
        classId: "receiving",
        name: "receiving",
        label: "Receiving Data",
      },
      {
        id: 3,
        classId: "specification",
        name: "specification",
        label: "Specification",
      },
      {
        id: 4,
        classId: "pallet",
        name: "pallet",
        label: "Distribution",
      },
    ];

    const receivingTransactionStore = useReceivingTransactionStore();
    const receivingTransaction = ref<ReceivingTransaction>({
      uuid: "",
      material_number: "",
      status: 1,
      purchase_order: "",
      incoming_transaction: "",
      material: "",
    });

    const getDetail = () => {
      receivingTransactionStore
        .detailReceivingTransaction(String(id))
        .then((response) => {
          receivingTransaction.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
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
      () => route.query.tab,
      (newTab) => {
        if (newTab && tabList.some((tab) => tab.name === newTab)) {
          activeTab.value = newTab as string;
        }
      },
      { immediate: true }
    );

    const downloadForm = () => {
      push.info("Coming soon!");
    };

    const downloadQr = () => {
      push.info("Coming soon!");
    };

    return {
      id,
      activeTab,
      tabList,
      receivingTransaction,
      downloadForm,
      downloadQr,
      onSetActiveTab,
    };
  },
});
</script>
