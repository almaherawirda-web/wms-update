<template>
  <div>
    <table class="table table-bordered">
      <tbody>
        <tr>
          <td class="w-150px bg-light-primary">Total Order</td>
          <td class="fw-bolder">
            {{ $numberFormat(deliveryData.total) }}
          </td>
        </tr>
        <tr>
          <td class="bg-light-primary">Remaining</td>
          <td class="fw-bolder">
            {{ $numberFormat(deliveryData.total_left) }}
          </td>
        </tr>
      </tbody>
    </table>

    <div class="d-flex justify-content-between">
      <div>
        <button
          v-if="isCanAddDelivery"
          :disabled="loading"
          type="button"
          class="btn btn-secondary"
          @click="onAddDelivery"
        >
          <i class="fas fa-truck"></i> Add Delivery
        </button>
        <button
          v-if="isShowSaveBtn"
          :disabled="loading"
          type="button"
          class="btn btn-primary ms-2"
          @click="onSaveDelivery"
        >
          {{ loading ? "Please wait..." : "Save Delivery" }}
          <div v-if="loading" class="spinner-border spinner-border-sm" />
        </button>
      </div>

      <div v-if="isCanAddDelivery">
        <RouterLink
          :to="`/vendor/form?po=${purchaseOrder.uuid}`"
          target="_blank"
        >
          <button type="button" class="btn btn-secondary">
            <i class="fas fa-link"></i> Vendor Form
          </button>
        </RouterLink>
      </div>
    </div>

    <IncomingTransactionDeliveryForm
      v-if="isShowSaveBtn"
      v-model="deliveryData.form"
      :loading="loading"
    />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, type PropType, ref, watch } from "vue";
import type {
  BulkForm,
  BulkFormMaterial,
} from "@/services/incoming-transaction/type";

import type {
  PurchaseOrder,
  PurchaseOrderDelivery,
} from "@/services/purchase-order/type";
import { useIncomingTransactionStore } from "@/services/incoming-transaction/IncomingTransactionService";
import IncomingTransactionDeliveryForm from "@/components/pages/incoming-transaction/IncomingTransactionDeliveryForm.vue";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "incoming-transaction-bulk-form",
  components: {
    IncomingTransactionDeliveryForm,
  },
  props: {
    purchaseOrder: { type: Object as PropType<PurchaseOrder>, required: true },
    deliveries: {
      type: Array as PropType<PurchaseOrderDelivery[]>,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const incomingTransactionStore = useIncomingTransactionStore();

    const supplier = computed(() => {
      const source =
        typeof props.purchaseOrder.supplier_source === "object"
          ? props.purchaseOrder.supplier_source
          : null;
      return source && typeof source.supplier === "object"
        ? source.supplier
        : null;
    });
    const materials = computed(
      () => props.purchaseOrder.purchase_order_materials ?? null
    );
    const deliveries = computed(() => props.deliveries);
    const deliveryData = ref<{
      total: number;
      total_left: number;
      form: BulkForm[];
    }>({
      total: 0,
      total_left: 0,
      form: [],
    });
    const isCanAddDelivery = computed(() => deliveryData.value.total_left > 0);
    const isShowSaveBtn = computed(() => deliveryData.value.form.length > 0);

    const generatePurchaseOrderMaterial = () => {
      deliveryData.value.total = 0;
      deliveryData.value.total_left = 0;

      if (!materials.value || materials.value.length === 0) return;

      const total = materials.value.reduce(
        (sum, item) => sum + Number(item.quantity),
        0
      );
      deliveryData.value.total = total;
      deliveryData.value.total_left = total;
    };

    const generateDeliveryMaterial = () => {
      if (deliveries.value.length === 0) return;

      const total = deliveries.value.reduce(
        (sum, item) => sum + Number(item.quantity),
        0
      );
      deliveryData.value.total_left = deliveryData.value.total - total;
    };

    let deliveryKey = 0;

    const onAddDelivery = () => {
      if (!supplier.value) return;

      const materialList: BulkFormMaterial[] = [];

      if (materials.value && materials.value.length > 0) {
        for (const item of materials.value) {
          materialList.push({
            purchase_order_material_id: item.uuid,
            material_name:
              typeof item.material === "object" ? item.material.name : "",
            uom:
              typeof item.material === "object" &&
              typeof item.material.uom === "object"
                ? item.material.uom.abbreviation
                : "",
            quantity: 0,
            ordered_qty: Number(item.quantity),
            lot_number: "",
            lots: [],
            is_need_lots:
              typeof item.material === "object"
                ? item.material.type?.toLowerCase() !== "liquid"
                : true,
          });
        }
      }

      (deliveryData.value.form as any[]).push({
        _key: ++deliveryKey,
        supplier_id: supplier.value.uuid ?? "",
        delivery_number: "",
        truck_number: "",
        truck_type: "",
        shipping_date: "",
        estimated_arrival_time: "",
        materials: materialList,
      });
    };

    const onSaveDelivery = () => {
      loading.value = true;

      const normalizedForm = deliveryData.value.form.map((delivery) => ({
        ...delivery,
        truck_number: delivery.truck_number
          .trim()
          .replace(/\s+/g, "-")
          .toUpperCase(),
      }));

      incomingTransactionStore
        .bulkAddIncomingTransaction(normalizedForm)
        .then(() => {
          push.success("Delivery has been added.");
          deliveryData.value.form = [];
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watch(
      [materials, deliveries],
      () => {
        generatePurchaseOrderMaterial();
        generateDeliveryMaterial();
      },
      { immediate: true }
    );

    return {
      loading,
      deliveryData,
      isCanAddDelivery,
      isShowSaveBtn,
      onAddDelivery,
      onSaveDelivery,
    };
  },
});
</script>
