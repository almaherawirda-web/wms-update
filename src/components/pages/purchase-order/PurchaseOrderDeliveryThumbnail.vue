<template>
  <template v-if="generateDelivery(purchaseOrderMaterial ?? []).length > 0">
    <template v-if="withTableStyle">
      <tr>
        <td :colspan="tableColspan" class="px-3">
          <h6 class="mb-0">Delivery:</h6>
          <div
            v-for="(item, index) in generateDelivery(
              purchaseOrderMaterial ?? []
            )"
            :key="index"
            class="border border-dashed border-gray-300 rounded px-4 py-2 mb-2"
          >
            <PurchaseOrderDeliveryThumbnailItem
              :delivery-summary="item"
            ></PurchaseOrderDeliveryThumbnailItem>
          </div>
        </td>
      </tr>
    </template>
    <template v-else>
      <h6 class="mb-0 mb-1">Delivery:</h6>
      <div
        v-for="(item, index) in generateDelivery(purchaseOrderMaterial ?? [])"
        :key="index"
        class="border border-dashed border-gray-300 rounded px-4 py-2 mb-2"
      >
        <PurchaseOrderDeliveryThumbnailItem
          :delivery-summary="item"
        ></PurchaseOrderDeliveryThumbnailItem>
      </div>
    </template>
  </template>
  <template v-else>
    <span v-if="!withTableStyle">-</span>
  </template>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type {
  PurchaseOrderMaterial,
  PurchaseOrderMaterialDeliveryInfo,
  PurchaseOrderMaterialDeliverySummary,
} from "@/services/purchase-order-material/type";
import PurchaseOrderDeliveryThumbnailItem from "@/components/pages/purchase-order/PurchaseOrderDeliveryThumbnailItem.vue";

export default defineComponent({
  name: "purchase-order-delivery-thumbnail",
  components: { PurchaseOrderDeliveryThumbnailItem },
  props: {
    purchaseOrderMaterial: {
      type: Object as () => PurchaseOrderMaterial[],
      required: true,
    },
    withTableStyle: {
      type: Boolean,
      default: false,
      required: false,
    },
    tableColspan: {
      type: String,
      default: "",
      required: false,
    },
  },
  setup() {
    const generateDelivery = (materials) => {
      let delivery: PurchaseOrderMaterialDeliverySummary[] = [];

      for (const material of materials) {
        if (
          typeof material.incoming_transaction_materials === "object" &&
          material.incoming_transaction_materials.length > 0
        ) {
          let info: PurchaseOrderMaterialDeliveryInfo[] = [];

          for (const incomingMaterial of material.incoming_transaction_materials) {
            info.push({
              quantity: incomingMaterial.quantity,
              delivery_number:
                typeof incomingMaterial.incoming_transaction === "object"
                  ? incomingMaterial.incoming_transaction?.delivery_number
                  : "",
              delivery_uuid:
                typeof incomingMaterial.incoming_transaction === "object"
                  ? incomingMaterial.incoming_transaction?.delivery_uuid
                  : "",
              estimated_arrival_time:
                typeof incomingMaterial.incoming_transaction === "object"
                  ? incomingMaterial.incoming_transaction
                      ?.estimated_arrival_time
                  : "",
              actual_arrival_time:
                typeof incomingMaterial.incoming_transaction === "object"
                  ? incomingMaterial.incoming_transaction?.actual_arrival_time
                  : "",
              status:
                typeof incomingMaterial.incoming_transaction === "object"
                  ? incomingMaterial.incoming_transaction?.status
                  : 0,
            });
          }

          delivery.push({
            material_name:
              typeof material.material === "object" && material.material.name
                ? material.material?.name
                : "",
            info,
          });
        }
      }

      return delivery;
    };

    return {
      generateDelivery,
    };
  },
});
</script>
