<template>
  <div
    class="modal fade"
    id="raw-material-list-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Dispatch Factory Assignment</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-3 px-lg-10">
          <div class="row mt-5">
            <div class="col-12 col-md-3">
              <div class="card mb-5">
                <div class="card-body">
                  <div class="d-flex flex-column mb-5">
                    <span class="text-muted">Order Number</span>
                    <span>{{ payloads.order_number }}</span>
                  </div>

                  <div class="d-flex flex-column mb-5">
                    <span class="text-muted">Company</span>
                    <span>{{ payloads.company }}</span>
                  </div>

                  <div class="d-flex flex-column mb-5">
                    <span class="text-muted">Date</span>
                    <span>{{ $dateFormat(payloads.due_date) }}</span>
                  </div>

                  <div class="d-flex flex-column">
                    <span class="text-muted">Total Request</span>
                    <span>{{ $numberFormat(sku.quantity_request ?? 0) }}</span>
                  </div>
                </div>
              </div>

              <div class="card">
                <div class="card-body">
                  <div class="d-flex flex-column mb-5">
                    <span class="text-muted">SKU</span>
                    <span>{{ sku.sku_code }}</span>
                  </div>

                  <div class="d-flex flex-column mb-5">
                    <span class="text-muted">Arranged to Dispatch</span>
                    <span class="fw-bold">{{
                      $numberFormat(totalArranged ?? 0)
                    }}</span>
                  </div>

                  <div class="d-flex flex-column">
                    <span class="text-muted">Remaining</span>
                    <span class="fw-bold">{{
                      $numberFormat(totalRequest - totalArranged ?? 0)
                    }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-9">
              <table class="table table-bordered">
                <thead>
                  <tr class="bg-light-primary text-center">
                    <th class="w-50px">No</th>
                    <th>Location</th>
                    <th>SKU</th>
                    <th>Request</th>
                    <th>Factory</th>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="(item, index) in assignments" :key="index">
                    <tr>
                      <td class="text-center">{{ index + 1 }}</td>
                      <td>{{ item.location }}</td>
                      <td class="text-center">{{ item.sku_code }}</td>
                      <td class="text-center">
                        {{ $numberFormat(item.quantity_request ?? 0) }}
                      </td>
                      <td class="text-center">{{ item.factory }}</td>
                    </tr>
                  </template>

                  <tr v-if="assignments.length < 1">
                    <td colspan="5">No data.</td>
                  </tr>

                  <tr v-if="userRole === 'ppic'">
                    <td colspan="5">
                      <template v-if="!showForm">
                        <button
                          type="button"
                          class="btn btn-primary btn-sm"
                          @click="onAddFactory"
                        >
                          Add Factory
                        </button>
                      </template>
                      <template v-else>
                        <div class="d-flex gap-2">
                          <div class="w-50">
                            <span>Factory:</span>
                            <FactoryDropdown
                              @set-factory-value="onSetFactoryValue"
                              :disabled="loading"
                            />
                          </div>
                          <div class="w-50">
                            <span>Quantity Request:</span>
                            <input
                              type="number"
                              class="form-control"
                              v-model="form.quantity_request"
                              :disabled="loading"
                            />
                          </div>

                          <div class="d-flex gap-1 pt-6">
                            <button
                              type="button"
                              class="btn btn-primary btn-sm"
                              @click="onSubmitForm"
                              :disabled="loading"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              @click="onCancel"
                              :disabled="loading"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </template>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type {
  CustomerDeliveryOrder,
  CustomerDeliveryOrderItem,
  CustomerDeliveryOrderItemAssignment,
  CustomerDeliveryOrderItemAssignmentForm,
  CustomerDeliveryOrderItemMaterial,
} from "@/services/customer-delivery-order/type";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";

export default defineComponent({
  name: "customer-delivery-order-assignment-modal",
  components: { FactoryDropdown },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: true,
    },
    location: {
      type: Object as () => CustomerDeliveryOrderItem,
      required: true,
    },
    sku: {
      type: Object as () => CustomerDeliveryOrderItemMaterial,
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
  emits: ["close-modal"],
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const assignments = ref<CustomerDeliveryOrderItemAssignment[]>([]);
    const showForm = ref<boolean>(false);
    const form = ref<CustomerDeliveryOrderItemAssignmentForm>({
      factory: "",
      quantity_request: 0,
    });
    const totalRequest = ref<number>(0);
    const totalArranged = ref<number>(0);

    const onClose = () => {
      emit("close-modal");
    };

    const getAssignment = () => {
      customerDeliveryOrderStore
        .getItemAssignment(
          String(props.payloads.uuid ?? ""),
          String(props.location.uuid ?? ""),
          String(props.sku.uuid ?? "")
        )
        .then((response) => {
          assignments.value = response.data.data;
          countArranged();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const countArranged = () => {
      totalArranged.value = 0;

      if (assignments.value.length > 0) {
        for (const item of assignments.value) {
          totalArranged.value += item.quantity_request;
        }
      }
    };

    const onAddFactory = () => {
      showForm.value = true;
      form.value.factory = "";
      form.value.quantity_request = 0;
    };

    const onCancel = () => {
      showForm.value = false;
      form.value.factory = "";
      form.value.quantity_request = 0;
    };

    const onSetFactoryValue = (val: string) => {
      form.value.factory = val;
    };

    const onSubmitForm = () => {
      if (
        form.value.quantity_request >
        totalRequest.value - totalArranged.value
      ) {
        push.error("The arrangement quantity is not acceptable!");
        return;
      }

      const submittedData = {
        factory: form.value.factory,
        quantity_request: form.value.quantity_request,
      };

      loading.value = true;

      customerDeliveryOrderStore
        .addItemAssignment(
          String(props.payloads.uuid ?? ""),
          String(props.location.uuid ?? ""),
          String(props.sku.uuid ?? ""),
          submittedData
        )
        .then(() => {
          getAssignment();
          showForm.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    onMounted(() => {
      getAssignment();

      if (props.sku && props.sku.quantity_request) {
        totalRequest.value = props.sku.quantity_request;
      }
    });

    return {
      loading,
      assignments,
      showForm,
      form,
      totalRequest,
      totalArranged,
      onClose,
      onSubmitForm,
      onAddFactory,
      onCancel,
      onSetFactoryValue,
    };
  },
});
</script>
<style>
[data-notivue-align="top"] {
  z-index: 9999 !important;
}
</style>
