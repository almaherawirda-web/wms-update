<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="mb-7">
        <KTIcon icon-name="truck" icon-class="fs-3 me-1" /> Delivery
      </h3>

      <div class="table-responsive">
        <table class="table table-bordered">
          <thead>
            <tr class="fw-bold fs-6 text-gray-800 bg-light-primary">
              <th>Shipping Number</th>
              <th class="text-center">Supplier</th>
              <th class="text-center">Shipping Date</th>
              <th class="text-center">Arrival Time</th>
              <th class="text-center">Truck ID</th>
              <th class="text-center">Material</th>
              <th class="text-center">Delivery QTY</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(delivery, index) in deliveries" :key="index">
              <td>
                <div class="d-flex flex-column">
                  <div>
                    <span
                      v-if="
                        $isDueDate(delivery.estimated_arrival_time ?? '') &&
                        delivery.status !== 2
                      "
                      class="badge badge-danger"
                      >Due Date</span
                    >
                    <span
                      v-else
                      class="badge"
                      :class="getDeliveryStatus(delivery.status).badgeClass"
                      >{{ getDeliveryStatus(delivery.status).label }}</span
                    >
                  </div>

                  <span class="text-black">{{ delivery.delivery_number }}</span>
                </div>
              </td>
              <td class="text-center">
                <span class="text-black">{{ delivery.supplier_name }}</span>
              </td>
              <td class="text-center">
                <span>{{ $dateFormat(delivery.shipping_date ?? "") }}</span>
              </td>
              <td>
                <small class="d-block text-black"
                  ><i class="fas fa-truck fs-8 text-black me-1"></i>
                  {{
                    $dateFormat(delivery.estimated_arrival_time ?? "")
                  }}</small
                >
                <small class="d-block text-black"
                  ><i class="fas fa-check fs-8 text-black me-3"></i>
                  {{ $dateFormat(delivery.actual_arrival_time ?? "") }}</small
                >
              </td>
              <td class="text-center">
                <span>{{ delivery.truck_number }}</span>
              </td>
              <td class="text-center">
                <span>{{ delivery.material_name }}</span>
              </td>
              <td class="text-center">
                <span
                  >{{ $numberFormat(delivery.quantity ?? 0) }}
                  {{ delivery.uom }}</span
                >
              </td>
              <td class="text-center">
                <RouterLink
                  :to="`/incoming-transactions/${delivery.incoming_transaction_uuid}`"
                  class="btn btn-bg-light btn-active-color-primary btn-sm me-1"
                >
                  <KTIcon icon-name="folder" icon-class="fs-3" /> Incoming
                </RouterLink>
              </td>
            </tr>

            <Loading v-if="loading" :colspan="8" />

            <tr v-if="!loading && deliveries.length === 0">
              <td colspan="8" class="text-center text-muted py-10">
                No delivery data found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="!loading" class="separator separator-dashed my-7"></div>

      <IncomingTransactionBulkForm
        v-if="!loading"
        :purchaseOrder="payloads"
        :deliveries="deliveries"
        @update:payloads="updatePayloads"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref, watch } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import errorHandler from "@/services/ErrorService";
import type {
  PurchaseOrder,
  PurchaseOrderDelivery,
} from "@/services/purchase-order/type";
import IncomingTransactionBulkForm from "@/components/pages/incoming-transaction/IncomingTransactionBulkForm.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import Loading from "@/components/loading/table/Loading1.vue";

export default defineComponent({
  name: "purchase-order-delivery",
  components: { Loading, KTIcon, IncomingTransactionBulkForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: { type: Object as PropType<PurchaseOrder>, required: true },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const purchaseOrderStore = usePurchaseOrderStore();
    const deliveries = ref<PurchaseOrderDelivery[]>([]);

    const deliveryStatusMap: Record<
      number,
      { badgeClass: string; label: string }
    > = {
      1: { badgeClass: "badge-warning", label: "Delivery" },
      2: { badgeClass: "badge-success", label: "Received" },
      3: { badgeClass: "badge-danger", label: "Cancelled" },
      4: { badgeClass: "badge-secondary", label: "Adjusted" },
    };

    const getDeliveryStatus = (status: number | undefined) =>
      deliveryStatusMap[status ?? 0] ?? {
        badgeClass: "badge-light",
        label: "-",
      };

    const getDelivery = () => {
      if (props.payloads.uuid) {
        loading.value = true;

        purchaseOrderStore
          .getDelivery(props.payloads.uuid)
          .then((response) => {
            deliveries.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            loading.value = false;
          });
      }
    };

    watch(() => props.payloads.uuid, getDelivery, { immediate: true });

    const updatePayloads = () => {
      getDelivery();
      emit("update:payloads");
    };

    return {
      deliveries,
      loading,
      getDeliveryStatus,
      updatePayloads,
    };
  },
});
</script>
