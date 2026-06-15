<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <span v-if="loading">Loading ...</span>

      <span v-if="!loading && receivingTruckList.length === 0"
        >No truck today.</span
      >

      <template v-for="(truck, index) in receivingTruckList" :key="index">
        <div class="mb-8 d-flex align-items-top">
          <span class="bullet bullet-vertical h-40px bg-primary"></span>
          <div class="btn btn-icon bg-light-primary mx-5">
            <i class="fas fa-truck fs-4 text-primary"></i>
          </div>
          <div class="flex-grow-1">
            <a href="#" class="text-gray-800 text-hover-primary fw-bold fs-4"
              >{{ truck.truck_number ?? "" }}
              <span v-if="truck.is_over_day" class="badge badge-danger"
                >Over Day</span
              ></a
            >
            <span class="text-muted fw-semibold d-block mt-3"
              >Delivery :
              <b class="text-black">{{ truck.delivery_number ?? "" }}</b></span
            >
            <span class="text-muted fw-semibold d-block"
              >Material :
              <b class="text-black">{{ truck.material ?? "" }}</b></span
            >
            <span class="text-muted fw-semibold d-block"
              >Material ID :
              <b class="text-black">{{ truck.material_number ?? "" }}</b></span
            >
            <span class="text-muted fw-semibold d-block"
              >Arrival Time :
              <b class="text-black">
                {{ $dateFormat(truck.actual_arrival_time ?? "") }}
                {{ $timeFormat(truck.actual_arrival_time ?? "") }}
              </b>
            </span>
          </div>
          <div>
            <span class="badge fs-7 fw-bold badge-light-primary px-4 py-2">
              {{ truck.status_text ?? "" }}
            </span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import errorHandler from "@/services/ErrorService";
import type { ReceivingTruckList } from "@/services/receiving-transaction/type";

export default defineComponent({
  name: "receiving-transaction-truck",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const receivingTransactionStore = useReceivingTransactionStore();
    const receivingTruckList = ref<ReceivingTruckList[]>([]);
    const loading = ref<boolean>(false);

    function getList() {
      loading.value = true;

      receivingTransactionStore
        .getTodayTruckList()
        .then((response) => {
          receivingTruckList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    }

    watchEffect(getList);

    return {
      loading,
      receivingTruckList,
    };
  },
});
</script>
