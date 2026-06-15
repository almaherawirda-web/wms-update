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
                  >{{ pallet.name ?? "-" }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="home-3" icon-class="fs-4 me-1" />
                  Warehouse:
                  {{
                    typeof pallet.warehouse === "object" &&
                    pallet.warehouse?.name
                      ? pallet.warehouse.name
                      : "-"
                  }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="gear" icon-class="fs-4 me-1" />
                  Location: {{ pallet.location ?? "-" }}
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap">
                <div
                  class="border bg-light-primary border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <KTIcon
                      icon-name="dropbox"
                      class="fs-2tx text-primary me-4"
                    ></KTIcon>
                    <div
                      v-if="
                        typeof pallet.material === 'object' &&
                        pallet.material?.name
                      "
                    >
                      <small class="text-muted d-block">{{
                        pallet.raw_material_number ?? ""
                      }}</small>
                      <span class="fs-4 fw-bold d-block">{{
                        typeof pallet.material === "object" &&
                        pallet.material?.name
                          ? pallet.material.name
                          : "-"
                      }}</span>
                      <span class="fs-6"
                        >{{ $numberFormat(Number(pallet.quantity ?? 0)) }}
                        {{
                          typeof pallet.material === "object" &&
                          pallet.material?.one_item_type
                            ? pallet.material.one_item_type
                            : "-"
                        }}</span
                      >
                    </div>
                    <div v-else>
                      <span class="text-muted">(No item)</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-success border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="check-square"
                      class="fs-2tx text-success me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span class="fs-4 fw-bold d-block">{{
                        typeof pallet.receiving === "object"
                          ? pallet.receiving?.is_on_stock
                            ? "On Stock"
                            : "-"
                          : "-"
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage v-if="pallet.name" :text="String(pallet.name)" />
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
  <PalletData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="pallet"
  ></PalletData>
  <PalletDetailTransaction
    v-if="activeTab === 'transaction'"
    widget-classes="mb-5 mb-xl-8"
  ></PalletDetailTransaction>
  <PalletDetailHistory
    v-if="activeTab === 'history'"
    widget-classes="mb-5 mb-xl-8"
  ></PalletDetailHistory>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import PalletData from "@/components/pages/pallet/PalletData.vue";
import { useRoute, useRouter } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { getAssetPath } from "@/core/helpers/assets";
import errorHandler from "@/services/ErrorService";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { Pallet } from "@/services/pallet/type";
import PalletDetailTransaction from "@/components/pages/pallet/PalletDetailTransaction.vue";
import PalletDetailHistory from "@/components/pages/pallet/PalletDetailHistory.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";

export default defineComponent({
  name: "pallet-detail",
  methods: { getAssetPath },
  components: {
    QrCodeImage,
    PalletDetailHistory,
    PalletDetailTransaction,
    KTIcon,
    PalletData,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("detail");

    const tabList = [
      {
        id: 1,
        classId: "pallet-detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "pallet-material",
        name: "transaction",
        label: "Transaction",
      },
      {
        id: 3,
        classId: "pallet-history",
        name: "history",
        label: "History",
      },
    ];

    const palletStore = usePalletStore();
    const pallet = ref<Pallet>({});

    const getDetail = () => {
      palletStore
        .detailPallet(id.toString())
        .then((response) => {
          pallet.value = response.data.data;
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

    return {
      id,
      pallet,
      activeTab,
      tabList,
      onSetActiveTab,
    };
  },
});
</script>
