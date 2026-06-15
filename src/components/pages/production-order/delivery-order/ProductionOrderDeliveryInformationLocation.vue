<template>
  <div class="card">
    <div class="card-body">
      <h2 class="mb-10 d-flex gap-3 align-items-center">
        <KTIcon icon-name="element-equal" icon-class="fs-3x me-1" />
        <span class="d-flex flex-column">
          PSA Information
          <small class="fw-normal fs-7 text-muted">
            Stock information according to the material left in the PSA
          </small>
        </span>
      </h2>

      <table class="table table-row-dashed mb-10">
        <tbody>
          <tr>
            <td class="w-25 text-muted">Name</td>
            <td class="w-75">
              <div class="d-flex gap-2">
                <span>:</span>
                <span class="fw-bolder">{{ information.name ?? "-" }}</span>
              </div>
            </td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Factory</td>
            <td class="w-75">
              <div class="d-flex gap-2">
                <span>:</span>
                <span class="fw-bolder">{{ information.factory ?? "-" }}</span>
              </div>
            </td>
          </tr>
          <tr>
            <td class="w-25 text-muted">Max Pallet Capacity</td>
            <td class="w-75">
              <div class="d-flex gap-2">
                <span>:</span>
                <span class="fw-bolder">{{
                  $numberFormat(information.max_capacity ?? 0)
                }}</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <span class="d-flex justify-content-center fs-3 fw-bold mb-5"
        >Material Stock</span
      >

      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th>Material Type</th>
            <th class="w-100px text-center">Availability</th>
            <th class="w-100px text-center">Occupied</th>
            <th class="w-150px text-center">Total Capacity</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in information.stocks" :key="index">
            <tr>
              <td>{{ item.name }}</td>
              <td class="text-center">
                {{ $numberFormat(item.availability ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.occupied ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.availability - item.occupied ?? 0) }}
              </td>
            </tr>
          </template>

          <tr v-if="information.stocks.length < 1">
            <td colspan="4">No data found.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  ProductionOrder,
  ProductionOrderPsaInformation,
} from "@/services/production-order/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "production-order-delivery-information-location",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props) {
    const loading = ref<boolean>(false);
    const productionOrderStore = useProductionOrderStore();
    const information = ref<ProductionOrderPsaInformation>({
      uuid: "",
      name: "",
      factory: "",
      max_capacity: 0,
      stocks: [],
    });

    const getStagingAreaInformation = () => {
      productionOrderStore
        .getStagingAreaInformation(String(props.payloads.uuid))
        .then((response) => {
          information.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getStagingAreaInformation();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      information,
    };
  },
});
</script>
