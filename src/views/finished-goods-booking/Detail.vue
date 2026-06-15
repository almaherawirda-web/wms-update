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
                  >{{ finishedGoodsBooking.production_number }}</a
                >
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
                      icon-name="category"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Total Location</small>
                      <span class="fs-4 fw-bold d-block">{{
                        $numberFormat(
                          finishedGoodsBooking.locations
                            ? finishedGoodsBooking.locations.length
                            : 0
                        )
                      }}</span>
                    </div>
                  </div>
                </div>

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
                        $numberFormat(
                          finishedGoodsBooking.pallets
                            ? finishedGoodsBooking.pallets.length
                            : 0
                        )
                      }}</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  :class="[
                    finishedGoodsBooking.is_finish
                      ? 'bg-light-success'
                      : 'bg-light-secondary',
                  ]"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="check-square"
                      class="fs-2tx me-4"
                      :class="[
                        finishedGoodsBooking.is_finish ? 'text-success' : '',
                      ]"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span class="fs-4 fw-bold d-block">{{
                        finishedGoodsBooking.is_finish ? "Done" : "On Going"
                      }}</span>
                    </div>
                  </div>
                </div>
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

  <FinishedGoodsBookingData
    v-if="activeTab === 'information-detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="finishedGoodsBooking"
  />

  <FinishedGoodsBookingLocation
    v-if="activeTab === 'location-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="finishedGoodsBooking"
  />
  <FinishedGoodsBookingPallet
    v-if="activeTab === 'pallet-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="finishedGoodsBooking"
    @update:payloads="onUpdatePayloads"
  />
</template>
<script lang="ts">
import { defineComponent, ref, onMounted, watch } from "vue";
import { useFinishedGoodsBookingStore } from "@/services/finished-goods-booking/FinishedGoodsBookingService";
import type { FinishedGoodsBooking } from "@/services/finished-goods-booking/type";
import errorHandler from "@/services/ErrorService";
import FinishedGoodsBookingData from "@/components/pages/finished-goods-booking/FinishedGoodsBookingData.vue";
import { useRoute, useRouter } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import FinishedGoodsBookingLocation from "@/components/pages/finished-goods-booking/FinishedGoodsBookingLocation.vue";
import FinishedGoodsBookingPallet from "@/components/pages/finished-goods-booking/FinishedGoodsBookingPallet.vue";

export default defineComponent({
  name: "finished-goods-booking-detail",
  components: {
    FinishedGoodsBookingPallet,
    FinishedGoodsBookingLocation,
    KTIcon,
    FinishedGoodsBookingData,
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
        classId: "location-list",
        name: "location-list",
        label: "Location",
      },
      {
        id: 3,
        classId: "pallet-list",
        name: "pallet-list",
        label: "Pallet",
      },
    ];

    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("information-detail");
    const finishedGoodsBookingStore = useFinishedGoodsBookingStore();
    const finishedGoodsBooking = ref<FinishedGoodsBooking>({
      uuid: "",
      production_number: "",
      sku_name: "",
      rack_slot_booked: 0,
      date: "",
      is_finish: false,
      locations: [],
      pallets: [],
    });

    const getDetailFinishedGoodsBooking = () => {
      finishedGoodsBookingStore
        .detailFinishedGoodsBooking(id.toString())
        .then((response) => {
          finishedGoodsBooking.value = response.data.data;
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

    const onUpdatePayloads = () => {
      getDetailFinishedGoodsBooking();
    };

    onMounted(() => {
      getDetailFinishedGoodsBooking();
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
      finishedGoodsBooking,
      onSetActiveTab,
      onUpdatePayloads,
    };
  },
});
</script>
