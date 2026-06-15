<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Order Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.order_number ?? "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Company</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            payloads.company ?? "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Request Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900 text-capitalize">{{
            payloads.request_type ?? "-"
          }}</span>
        </div>
      </div>

      <div v-if="payloads.quantity_request !== 0" class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Total Quantity Request</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(payloads.quantity_request ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Date</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ $dateFormat(payloads.time_request) }}
          </span>
        </div>
      </div>

      <template v-if="payloads.items">
        <div
          v-for="(item, index) in payloads.items"
          :key="index"
          class="border border-dashed rounded p-5"
        >
          <h3># {{ item.location }}</h3>

          <table class="table table-bordered mt-5 mb-0">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center w-50px">No.</th>
                <th class="text-center">SKU Request</th>
                <th class="text-center">Quantity Request</th>
                <th
                  v-if="
                    (userRole === 'root' && userOffice) ||
                    (userRole === 'ppic' && userOffice)
                  "
                  class="text-center w-100px"
                ></th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(material, indexMaterial) in item.materials"
                :key="indexMaterial"
              >
                <tr>
                  <td class="text-center align-middle">
                    {{ indexMaterial + 1 }}
                  </td>
                  <td class="text-center align-middle">
                    {{ material.sku_code ?? "-" }}
                  </td>
                  <td class="text-center align-middle">
                    <div class="d-flex gap-1 justify-content-center">
                      <span>{{
                        $numberFormat(material.quantity_request ?? 0)
                      }}</span>
                      <small class="text-muted"
                        >({{ payloads.request_type }})</small
                      >
                    </div>
                  </td>
                  <td
                    v-if="
                      (userRole === 'root' && userOffice) ||
                      (userRole === 'ppic' && userOffice)
                    "
                    class="text-center"
                  >
                    <button
                      type="button"
                      class="btn btn-icon btn-secondary btn-sm"
                      @click="onShowAssignment(item, material)"
                    >
                      <KTIcon icon-name="setting-4" />
                    </button>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  </div>

  <CustomerDeliveryOrderAssignmentModal
    v-if="showAssignmentModal"
    :show="showAssignmentModal"
    :payloads="payloads"
    :location="selectedLocation"
    :sku="selectedSku"
    :user-role="userRole"
    :user-office="userOffice"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type {
  CustomerDeliveryOrder,
  CustomerDeliveryOrderItem,
  CustomerDeliveryOrderItemMaterial,
} from "@/services/customer-delivery-order/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import CustomerDeliveryOrderAssignmentModal from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderAssignmentModal.vue";

export default defineComponent({
  name: "customer-delivery-order-data",
  components: { CustomerDeliveryOrderAssignmentModal, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: true,
    },
    userRole: {
      type: String,
      required: false,
      default: "",
    },
    userOffice: {
      type: String,
      required: false,
      default: "",
    },
  },
  setup() {
    const showAssignmentModal = ref<boolean>(false);
    const selectedLocation = ref<CustomerDeliveryOrderItem>({
      uuid: "",
      location: "",
      quantity_request: 0,
    });
    const selectedSku = ref<CustomerDeliveryOrderItemMaterial>({
      uuid: "",
      sku_code: "",
      quantity_request: 0,
    });

    const onShowAssignment = (
      location: CustomerDeliveryOrderItem,
      item: CustomerDeliveryOrderItemMaterial
    ) => {
      selectedLocation.value = location;
      selectedSku.value = item;
      showAssignmentModal.value = true;
    };

    const onCloseModal = () => {
      showAssignmentModal.value = false;
    };

    return {
      showAssignmentModal,
      selectedLocation,
      selectedSku,
      onShowAssignment,
      onCloseModal,
    };
  },
});
</script>
