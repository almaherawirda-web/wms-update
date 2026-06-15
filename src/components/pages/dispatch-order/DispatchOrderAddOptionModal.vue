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
          <h2>Create New Dispatch</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-3 px-lg-10">
          <div
            v-for="(item, index) in locations"
            :key="index"
            class="card mt-5"
          >
            <div class="card-body">
              <div class="d-flex mb-7">
                <div class="row">
                  <span class="col-12 text-muted">Order For:</span>
                  <span class="col-12 fw-bolder">{{ item.location }}</span>
                </div>
                <div class="row">
                  <span class="col-12 text-muted">Total Request Qty:</span>
                  <span class="col-12 fw-bolder">{{
                    $numberFormat(item.quantity_request ?? 0)
                  }}</span>
                </div>
              </div>

              <div class="row">
                <span class="col-12 text-muted">Factory:</span>
                <div class="col-12">
                  <div class="row">
                    <template
                      v-for="(factory, indexFactory) in item.factories"
                      :key="indexFactory"
                    >
                      <div class="col-12">
                        <div
                          class="card mb-5"
                          :class="[
                            factory.quantity_request -
                              factory.arranged_request <
                            1
                              ? 'bg-light-secondary'
                              : 'text-hover-primary',
                          ]"
                          role="button"
                          @click="onCreate(item, factory)"
                        >
                          <div class="card-body">
                            <div class="d-flex align-items-center gap-4">
                              <KTIcon
                                v-if="
                                  factory.quantity_request -
                                    factory.arranged_request <
                                  1
                                "
                                icon-name="category"
                                icon-class="fs-3x text-muted"
                              />
                              <KTIcon
                                v-else
                                icon-name="category"
                                icon-class="fs-3x text-info"
                              />

                              <div class="d-flex flex-column">
                                <h3
                                  class="mb-0"
                                  :class="[
                                    factory.quantity_request -
                                      factory.arranged_request <
                                    1
                                      ? 'text-muted'
                                      : '',
                                  ]"
                                >
                                  {{ factory.factory }}
                                </h3>
                                <span class="text-muted"
                                  >Remaining Request:
                                  {{
                                    $numberFormat(
                                      factory.quantity_request -
                                        factory.arranged_request ?? 0
                                    )
                                  }}</span
                                >
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <span v-if="loading">Loading data...</span>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import type {
  CustomerDeliveryOrder,
  CustomerDeliveryOrderAddOption,
  CustomerDeliveryOrderAddOptionFactory,
} from "@/services/customer-delivery-order/type";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "dispatch-order-add-option-modal",
  components: { KTIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    payloads: {
      type: Object as () => CustomerDeliveryOrder,
      required: false,
      default: () => {},
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const locations = ref<CustomerDeliveryOrderAddOption[]>([]);

    const onClose = () => {
      emit("close-modal");
    };

    const getAssignment = () => {
      loading.value = true;

      customerDeliveryOrderStore
        .getAssignment(String(props.payloads.uuid ?? ""))
        .then((response) => {
          locations.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onCreate = (
      location: CustomerDeliveryOrderAddOption,
      factory: CustomerDeliveryOrderAddOptionFactory
    ) => {
      document.location = `/dispatch-orders/add?delivery=${
        props.payloads.uuid ?? ""
      }&location=${location.uuid}&factory=${factory.factory_uuid}`;
    };

    onMounted(() => {
      getAssignment();
    });

    return {
      loading,
      locations,
      onClose,
      onCreate,
    };
  },
});
</script>
