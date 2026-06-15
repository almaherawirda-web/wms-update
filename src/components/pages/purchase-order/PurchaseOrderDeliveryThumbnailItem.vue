<template>
  <small>{{ deliverySummary.material_name }}</small>
  <div class="d-flex gap-1 flex-wrap">
    <template v-for="(delivery, index) in deliverySummary.info" :key="index">
      <span
        @click="onViewIncoming(delivery.delivery_uuid)"
        role="button"
        class="badge border border-dashed d-block mt-1 text-start"
        :class="[
          $isDueDate(delivery.estimated_arrival_time ?? '')
            ? delivery.status === 2
              ? 'bg-light-success border-success'
              : 'bg-light-danger border-danger'
            : delivery.status === 2
            ? 'bg-light-success border-success'
            : delivery.status === 1
            ? 'bg-light-warning border-warning'
            : 'bg-light-danger border-danger',
        ]"
      >
        <small class="d-block text-black">{{ delivery.delivery_number }}</small>
        <small class="d-block mt-2"
          ><i class="fas fa-truck fs-8 text-black me-1"></i>
          {{ $dateFormat(delivery.estimated_arrival_time ?? "") }}</small
        >
        <small class="d-block mt-2"
          ><i class="fas fa-check fs-8 text-black me-3"></i>
          {{ $dateFormat(delivery.actual_arrival_time ?? "") }}</small
        >
      </span>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { PurchaseOrderMaterialDeliverySummary } from "@/services/purchase-order-material/type";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "purchase-order-delivery-thumbnail-item",
  props: {
    deliverySummary: {
      type: Object as () => PurchaseOrderMaterialDeliverySummary,
      required: true,
    },
  },
  setup() {
    const router = useRouter();

    const onViewIncoming = (incomingUuid) => {
      router.push(`/incoming-transactions/${incomingUuid}`);
    };

    return {
      onViewIncoming,
    };
  },
});
</script>
