<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="mb-7">
        <KTIcon icon-name="information-4" icon-class="fs-3 me-1" /> Information
      </h3>

      <!-- Detail information -->
      <div class="mb-10">
        <div v-if="payloads.company_asset" class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Asset</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              typeof payloads.company_asset === "object"
                ? payloads.company_asset.name
                : ""
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Company</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              typeof payloads.supplier_source === "object" &&
              typeof payloads.supplier_source.supplier === "object"
                ? payloads.supplier_source.supplier.name
                : ""
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Source</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              typeof payloads.supplier_source === "object"
                ? payloads.supplier_source.name
                : ""
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Created Date</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              $dateFormat(payloads.po_created_date)
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">
            Estimated Arrival Time
          </label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">
              {{ $dateFormat(payloads.estimated_arrival_time) }}
            </span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Lead Time</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              payloads.lead_time
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">
            Actual Arrival Time
          </label>
          <div class="col-lg-8">
            <span
              v-if="payloads.actual_arrival_time"
              class="fw-bold fs-6 text-gray-900"
            >
              {{ $dateFormat(payloads.actual_arrival_time) }}
            </span>
            <span v-else class="text-warning fw-bolder">
              Not yet arrived.
            </span>
          </div>
        </div>
      </div>
      <!-- End -->

      <!-- Order item -->
      <div class="mb-10">
        <h3 class="mb-7">
          <KTIcon icon-name="parcel" icon-class="fs-3 me-1" /> Order Item
        </h3>

        <PurchaseOrderItem :payloads="payloads" />
      </div>
      <!-- End -->

      <!-- Multiple purchase order -->
      <div v-if="isMultiplePurchasing">
        <h3 class="mb-7">
          <KTIcon icon-name="abstract-28" icon-class="fs-3 me-1" /> Multiple
          Purchase Order Information
        </h3>

        <div class="card card-bordered">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th>Sub Purchase Order Number</th>
                  <th class="text-center">Created Date</th>
                  <th class="text-center">Estimated Arrival</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <template v-for="item in othersPurchasing" :key="item.uuid">
                  <tr>
                    <td class="w-50">{{ item.sub_number }}</td>
                    <td class="text-center">
                      {{ $dateFormat(item.po_created_date) }}
                    </td>
                    <td class="text-center">
                      {{ $dateFormat(item.estimated_arrival_time) }}
                    </td>
                    <td>
                      <RouterLink
                        v-if="payloads.uuid !== item.uuid"
                        :to="`/purchase-orders/${item.uuid}`"
                      >
                        <button class="btn btn-secondary btn-sm btn-icon">
                          <KTIcon icon-name="folder" icon-class="fs-3" />
                        </button>
                      </RouterLink>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";
import PurchaseOrderItem from "@/components/pages/purchase-order/PurchaseOrderItem.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import type { PurchaseOrder } from "@/services/purchase-order/type";

export default defineComponent({
  name: "purchase-order-data",
  components: { KTIcon, PurchaseOrderItem },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: { type: Object as PropType<PurchaseOrder>, required: true },
    othersPurchasing: {
      type: Array as PropType<PurchaseOrder[]>,
      required: true,
    },
  },
  setup(props) {
    const isMultiplePurchasing = computed(
      () => props.othersPurchasing.length > 1
    );

    return {
      isMultiplePurchasing,
    };
  },
});
</script>
