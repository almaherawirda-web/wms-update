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
                  {{ customerDeliveryOrder.order_number ?? "-" }}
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
                        $numberFormat(
                          customerDeliveryOrder.quantity_request ?? 0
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
                      icon-name="message-text-2"
                      class="fs-2tx text-warning me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Type</small>
                      <span class="fs-4 fw-bold d-block text-capitalize">{{
                        customerDeliveryOrder.request_type
                      }}</span>
                    </div>
                  </div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  :class="`bg-light-${customerDeliveryOrder.status_color}`"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="check-square"
                      class="fs-2tx me-4"
                      :class="`text-${customerDeliveryOrder.status_color}`"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block">Status</small>
                      <span class="fs-4 fw-bold d-block">{{
                        customerDeliveryOrder.status_label ?? "-"
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-shrink-1 text-end">
          <QrCodeImage :text="customerDeliveryOrder.order_number" />
        </div>
      </div>
      <div class="d-flex overflow-auto pt-3">
        <ul
          class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap"
        >
          <template v-for="tab in tabList" v-bind:key="tab.id">
            <li v-if="tab.show" class="nav-item">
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
          </template>
        </ul>
      </div>
    </div>
  </div>

  <CustomerDeliveryOrderData
    v-if="activeTab === 'information-detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="customerDeliveryOrder"
    :user-role="userRole"
    :user-office="userOffice"
  />

  <CustomerDeliveryOrderCarton
    v-if="activeTab === 'carton-list'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="customerDeliveryOrder"
  />

  <DispatchOrderList
    v-if="activeTab === 'dispatch-list'"
    widget-classes="mb-5 mb-xl-8"
    :is-can-add="true"
    :payloads="customerDeliveryOrder"
    :require-uuid="true"
    :user-role="userRole"
    :user-office="userOffice"
  />
</template>
<script lang="ts">
import { defineComponent, ref, onMounted, watch } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";
import { useRoute, useRouter } from "vue-router";
import CustomerDeliveryOrderData from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderData.vue";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import type { CustomerDeliveryOrder } from "@/services/customer-delivery-order/type";
import errorHandler from "@/services/ErrorService";
import DispatchOrderList from "@/components/pages/dispatch-order/DispatchOrderList.vue";
import CustomerDeliveryOrderCarton from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderCarton.vue";
import { useAuthStore } from "@/stores/auth";
import type { UserInformation } from "@/services/user-information/type";

export default defineComponent({
  name: "customer-delivery-order-detail",
  components: {
    CustomerDeliveryOrderCarton,
    DispatchOrderList,
    CustomerDeliveryOrderData,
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
        show: true,
      },
      {
        id: 2,
        classId: "dispatch-list",
        name: "dispatch-list",
        label: "Dispatch List",
        show: true,
      },
      // {
      //   id: 3,
      //   classId: "carton-list",
      //   name: "carton-list",
      //   label: "Carton List",
      // },
    ];

    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref("information-detail");
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const customerDeliveryOrder = ref<CustomerDeliveryOrder>({
      uuid: "",
      order_number: "",
      company: "",
      sku: "",
      qty_ctn: 0,
      qty_pack: 0,
      location: "",
      time_request: "",
      due_date: "",
      status_color: "",
      status_label: "",
      request_type: "",
      quantity_request: 0,
    });
    const userRole = ref<string>("root");
    const userOffice = ref<string>("");

    const authStore = useAuthStore();
    const userInformation = ref<UserInformation | null>(null);
    const storedUser = authStore.getUserInformation();

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    const getDetail = () => {
      customerDeliveryOrderStore
        .detailOrder(id.toString())
        .then((response) => {
          customerDeliveryOrder.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();

      if (storedUser) {
        userInformation.value = JSON.parse(storedUser);
        if (userInformation.value) {
          userRole.value = userInformation.value.role ?? "";
          userOffice.value = userInformation.value.office ?? "";

          if (userRole.value === "sales") {
            tabList[1].show = false;
          } else {
            if (!userOffice.value) {
              tabList[1].show = false;
            }
          }
        }
      }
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
      tabList,
      activeTab,
      customerDeliveryOrder,
      userRole,
      userOffice,
      onSetActiveTab,
    };
  },
});
</script>
