<template>
  <div class="g-5 g-xl-10 mb-5 mb-xl-10">
    <div class="card">
      <div class="card-body">
        <div class="mb-10">
          <h3 class="mb-5">
            <KTIcon icon-name="tablet-text-down" icon-class="fs-3 me-1" />
            Incoming Delivery Order
          </h3>

          <template v-if="psaDeliveryList && psaDeliveryList.length > 0">
            <template v-for="(item, index) in psaDeliveryList" :key="index">
              <template v-for="(item2, index2) in item.items" :key="index2">
                <div
                  v-if="
                    !item2.is_delivered && item2.delivery_order_status === 2
                  "
                  class="py-3 px-5 border border-primary py-5 rounded mb-3"
                >
                  <div class="row">
                    <div class="col-10 d-flex">
                      <KTIcon
                        icon-name="delivery-2"
                        icon-class="fs-2 me-3 text-primary"
                      />
                      <div class="d-flex flex-column">
                        <span>{{ item2.pallet_number }}</span>
                        <small class="text-muted"
                          >Material ID: {{ item2.raw_material_number }}</small
                        >
                      </div>
                    </div>
                    <div class="col-2 text-end">
                      <RouterLink
                        :to="`delivery-order/receive?pallet=${item2.pallet_number}`"
                      >
                        <button type="button" class="btn btn-primary">
                          Receive
                        </button>
                      </RouterLink>
                    </div>
                  </div>
                </div>
              </template>
            </template>
          </template>
        </div>
        <div class="mb-7">
          <h3 class="mb-5">
            <KTIcon icon-name="tablet-text-down" icon-class="fs-3 me-1" />
            Delivery Order List
          </h3>

          <template v-if="psaDeliveryList && psaDeliveryList.length > 0">
            <template v-for="(item, index) in psaDeliveryList" :key="index">
              <table class="table table-bordered">
                <thead>
                  <tr class="bg-light-primary">
                    <th>Delivery Number</th>
                    <th>Production Number</th>
                    <th>PSA</th>
                    <th>Factory</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{{ item.delivery_order_number ?? "" }}</td>
                    <td>{{ item.production_order_number ?? "" }}</td>
                    <td>{{ item.psa ?? "" }}</td>
                    <td>{{ item.factory ?? "" }}</td>
                    <td>{{ item.is_complete ? "Done" : "On Progress" }}</td>
                  </tr>
                  <tr>
                    <td colspan="5">
                      <table class="table table-bordered mb-0">
                        <thead>
                          <tr>
                            <th>Pallet Number</th>
                            <th>Raw Material ID</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody v-if="item.items">
                          <template
                            v-for="(item2, index2) in item.items"
                            :key="index2"
                          >
                            <tr
                              v-if="
                                !item2.is_delivered &&
                                item2.delivery_order_status !== 2
                              "
                            >
                              <td>{{ item2.pallet_number }}</td>
                              <td>{{ item2.raw_material_number }}</td>
                              <td>
                                {{
                                  item2.is_delivered
                                    ? "Delivered"
                                    : "On Progress"
                                }}
                              </td>
                            </tr>
                          </template>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </template>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { useDeliveryOrderStore } from "@/services/delivery-order/DeliveryOrderService";
import type { PsaDeliveryOrderList } from "@/services/delivery-order/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "psa-operation-delivery-order-list",
  components: {},
  setup() {
    const deliveryOrderStore = useDeliveryOrderStore();
    const psaDeliveryList = ref<PsaDeliveryOrderList[]>([]);

    const getListByPsa = () => {
      deliveryOrderStore
        .getListByPsa()
        .then((response) => {
          psaDeliveryList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watchEffect(getListByPsa);

    return {
      psaDeliveryList,
    };
  },
});
</script>
