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
              <th>PO Number</th>
              <th class="text-center">Source</th>
              <th class="text-center">Material ID</th>
              <th class="text-center">Material</th>
              <th class="text-center w-110px">Delivery QTY</th>
              <th class="text-center">Lot Number</th>
              <th class="text-center w-150px"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="material in payloads.incoming_transaction_materials"
              :key="material.uuid"
            >
              <td>
                <div class="d-flex flex-column">
                  <span
                    v-if="!material.receiving_transaction"
                    class="badge badge-warning align-self-start"
                    >On Delivery</span
                  >
                  <span
                    v-else-if="getReceiving(material)"
                    class="badge badge-primary align-self-start"
                    >{{ getReceiving(material)?.status_text }}</span
                  >
                </div>
                <span>
                  {{ getPONumber(material) }}
                  <i
                    class="fas fa-external-link fs-9 ms-1"
                    role="button"
                    @click="onViewPurchaseOrder(material)"
                  ></i>
                </span>
              </td>
              <td class="text-center">
                {{ getSourceName(material) }}
              </td>
              <td class="text-center w-150px">
                <span v-if="getReceiving(material)?.material_number">
                  {{ getReceiving(material)?.material_number }}
                </span>
                <span v-else class="text-warning fw-bolder">
                  Receiving not yet started
                </span>
              </td>
              <td class="text-center w-150px">
                {{ getMaterialName(material) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(material.quantity ?? 0) }}
                {{ getUomAbbr(material) }}
              </td>
              <td>
                <template v-if="isLiquidMaterial(material)"> - </template>
                <template v-else>
                  <template
                    v-if="
                      (material.incoming_transaction_material_lot?.length ??
                        0) > 0
                    "
                  >
                    <div
                      v-for="(
                        lot, index
                      ) in material.incoming_transaction_material_lot"
                      :key="index"
                      class="mb-2"
                    >
                      <div>
                        <span class="badge badge-secondary me-1">{{
                          lot.lot
                        }}</span>
                        <small class="badge badge-light-primary">
                          {{ $numberFormat(lot.quantity ?? 0) }}
                          {{ getUomAbbr(material) }}
                        </small>
                      </div>
                      <div>
                        <small class="text-muted">
                          Exp: {{ $dateFormat(lot.expired_date ?? "") }}
                        </small>
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <span>No lot found.</span>
                  </template>
                </template>
              </td>
              <td class="text-center">
                <template v-if="isCanViewReceiving">
                  <RouterLink
                    v-if="getReceiving(material)?.uuid"
                    :to="`/receiving-transactions/${
                      getReceiving(material)?.uuid
                    }`"
                    class="btn btn-bg-light btn-active-color-primary btn-sm me-1"
                  >
                    <KTIcon icon-name="folder" icon-class="fs-3" /> Receiving
                  </RouterLink>
                  <span v-else class="text-warning fw-bolder"
                    >Receiving not yet started</span
                  >
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";
import { useRouter } from "vue-router";
import type { IncomingTransaction } from "@/services/incoming-transaction/type";
import type { IncomingTransactionMaterial } from "@/services/incoming-transaction-material/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "incoming-transaction-item",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: { type: Object as PropType<IncomingTransaction>, required: true },
  },
  setup(props) {
    const router = useRouter();

    const isCanViewReceiving = computed(
      () =>
        typeof props.payloads.utils === "object" &&
        props.payloads.utils.can_view_receiving
    );

    const getReceiving = (
      mat: IncomingTransactionMaterial
    ): ReceivingTransaction | null =>
      typeof mat.receiving_transaction === "object" && mat.receiving_transaction
        ? mat.receiving_transaction
        : null;

    const getPONumber = (mat: IncomingTransactionMaterial): string => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const po =
        pom && typeof pom.purchase_order === "object"
          ? pom.purchase_order
          : null;
      return po?.number ?? "";
    };

    const getSourceName = (mat: IncomingTransactionMaterial): string => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const po =
        pom && typeof pom.purchase_order === "object"
          ? pom.purchase_order
          : null;
      const source =
        po && typeof po.supplier_source === "object"
          ? po.supplier_source
          : null;
      return source?.name ?? "";
    };

    const getMaterialName = (mat: IncomingTransactionMaterial): string => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const material =
        pom && typeof pom.material === "object" ? pom.material : null;
      return material?.name ?? "";
    };

    const getUomAbbr = (mat: IncomingTransactionMaterial): string => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const material =
        pom && typeof pom.material === "object" ? pom.material : null;
      const uom =
        material && typeof material.uom === "object" ? material.uom : null;
      return uom?.abbreviation ?? "";
    };

    const isLiquidMaterial = (mat: IncomingTransactionMaterial): boolean => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const material =
        pom && typeof pom.material === "object" ? pom.material : null;
      return material?.type?.toLowerCase() === "liquid";
    };

    const onViewPurchaseOrder = (mat: IncomingTransactionMaterial) => {
      const pom =
        typeof mat.purchase_order_material === "object"
          ? mat.purchase_order_material
          : null;
      const po =
        pom && typeof pom.purchase_order === "object"
          ? pom.purchase_order
          : null;
      const uuid = po?.uuid;
      if (!uuid) return;
      const routeData = router.resolve({ path: `/purchase-orders/${uuid}` });
      window.open(routeData.href, "_blank");
    };

    return {
      isCanViewReceiving,
      getReceiving,
      getPONumber,
      getSourceName,
      getMaterialName,
      getUomAbbr,
      isLiquidMaterial,
      onViewPurchaseOrder,
    };
  },
});
</script>
