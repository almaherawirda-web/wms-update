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
                  >{{ finishedGoods.production_number }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="home-3" icon-class="fs-4 me-1" />
                  Factory: {{ finishedGoods.factory }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="gear" icon-class="fs-4 me-1" />
                  SKU: {{ finishedGoods.sku_code }}
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1">
              <div class="d-flex flex-wrap">
                <div
                  class="border bg-light-warning border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <KTIcon
                      icon-name="delivery-2"
                      class="fs-2tx text-warning me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Total Pallet</small>
                      <span class="fs-4 fw-bold d-block">{{
                        $numberFormat(finishedGoods.total_pallet ?? 0)
                      }}</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <KTIcon
                      icon-name="dropbox"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Total Carton</small>
                      <span class="fs-4 fw-bold d-block">{{
                        $numberFormat(finishedGoods.total_carton ?? 0)
                      }}</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-primary border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <KTIcon
                      icon-name="archive"
                      class="fs-2tx text-primary me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Total Pack</small>
                      <span class="fs-4 fw-bold d-block">{{
                        $numberFormat(finishedGoods.total_pack ?? 0)
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="String('UHT115CCI322W10001')" />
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

  <FinishedGoodsData
    v-if="activeTab === 'information-detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="finishedGoods"
  />

  <FinishedGoodsPallet
    v-if="activeTab === 'pallet-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="finishedGoods"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import FinishedGoodsData from "@/components/pages/finished-goods/FinishedGoodsData.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import FinishedGoodsPallet from "@/components/pages/finished-goods/FinishedGoodsPallet.vue";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { FinishedGoods } from "@/services/finished-goods/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "finished-goods-detail",
  components: {
    FinishedGoodsPallet,
    QrCodeImage,
    KTIcon,
    FinishedGoodsData,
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
    ];

    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("information-detail");

    const finishedGoodsStore = useFinishedGoodsStore();
    const finishedGoods = ref<FinishedGoods>({
      production_number: "",
      factory: "",
      sku_code: "",
      total_pallet: 0,
      total_pack: 0,
      total_carton: 0,
    });

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      finishedGoodsStore
        .detailFinishedGoods(id.toString())
        .then((response) => {
          finishedGoods.value = response.data.data;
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
      finishedGoods,
      activeTab,
      tabList,
      onSetActiveTab,
    };
  },
});
</script>
