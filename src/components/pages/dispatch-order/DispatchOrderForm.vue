<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <template v-if="customerDeliveryOrder">
          <CustomerDeliveryOrderMiniData :payloads="customerDeliveryOrder" />
        </template>

        <div class="card card-bordered mt-10">
          <div class="card-body">
            <div class="row">
              <div class="col-12">
                <!-- Location -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                  >
                    Location
                  </label>
                  <div class="col-12 col-md-4 fv-row">
                    <CustomerDeliveryOrderItemDropdown
                      disabled
                      :customer-delivery-order-uuid="customerDeliveryOrder.uuid"
                      :default-value="String(orderForm.location)"
                      @set-customer-delivery-order-item-value="
                        onSetCustomerDeliveryOrderItemValue
                      "
                    />
                  </div>
                </div>

                <!-- Source factory -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                  >
                    Source Factory
                  </label>
                  <div class="col-12 col-md-4 fv-row">
                    <FactoryDropdown
                      disabled
                      :default-value="String(orderForm.factory)"
                      @set-factory-value="onSetFactoryValue"
                    />
                  </div>
                </div>

                <!-- Date -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                    >Delivery Date</label
                  >
                  <div class="col-12 col-md-4 fv-row">
                    <Field name="delivery_date" class="d-block">
                      <el-date-picker
                        type="date"
                        v-model="orderForm.delivery_date"
                        :disabled="loading"
                      >
                      </el-date-picker>
                    </Field>
                  </div>
                </div>

                <!-- Truck type -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                  >
                    Truck Type
                  </label>
                  <div class="col-12 col-md-4 fv-row">
                    <TransportVehicleDropdown
                      :disabled="loading"
                      @set-transport-vehicle-value="onSetTransportVehicleValue"
                    />
                  </div>
                </div>

                <!-- Loading bay -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                  >
                    Loading Bay
                  </label>
                  <div class="col-12 col-md-4 fv-row">
                    <LoadingBayDropdown
                      v-if="orderForm.truck"
                      :disabled="loading"
                      :vehicle="orderForm.truck"
                      :factory="orderForm.factory"
                      @set-loading-bay-value="onSetLoadingBayValue"
                    />
                    <input
                      v-else
                      type="text"
                      class="form-control"
                      placeholder="Select truck type first"
                      disabled
                    />
                  </div>
                </div>

                <!-- Truck Number -->
                <div class="row mb-6">
                  <label
                    class="col-12 col-md-4 col-form-label required fw-semibold fs-6"
                  >
                    Truck Number
                  </label>
                  <div class="col-12 col-md-4 fv-row">
                    <Field
                      type="text"
                      name="truck_number"
                      class="form-control"
                      placeholder="xx-xxxx-xxx"
                      v-model="orderForm.truck_number"
                      :disabled="loading"
                    />
                    <div class="fv-plugins-message-container">
                      <div class="fv-help-block">
                        <ErrorMessage name="truck_number" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Material List -->
                <table
                  v-if="
                    orderForm.materials &&
                    orderForm.materials.length > 0 &&
                    orderForm.materials[0].sku !== ''
                  "
                  class="table table-bordered"
                >
                  <thead>
                    <tr class="bg-light-primary">
                      <th class="text-center w-50px">#</th>
                      <th class="text-center">SKU</th>
                      <th class="text-center w-100px">Request</th>
                      <th class="text-center w-100px">Remaining</th>
                      <th class="text-center w-100px">Available</th>
                      <th class="text-center w-200px">to Dispatch</th>
                    </tr>
                  </thead>
                  <tbody>
                    <template
                      v-for="(material, index) in orderForm.materials"
                      :key="index"
                    >
                      <tr>
                        <td class="text-center align-middle">
                          {{ index + 1 }}
                        </td>
                        <td class="align-middle">{{ material.sku }}</td>
                        <td class="text-center align-middle">
                          {{ $numberFormat(material.quantity_request ?? 0) }}
                        </td>
                        <td class="text-center align-middle">
                          {{ $numberFormat(material.remaining ?? 0) }}
                        </td>
                        <td class="text-center align-middle">
                          <span
                            :class="[
                              !material.available || material.available === 0
                                ? 'text-danger'
                                : '',
                            ]"
                            >{{ $numberFormat(material.available ?? 0) }}</span
                          >
                        </td>
                        <td>
                          <input
                            v-if="
                              material.remaining &&
                              material.remaining > 1 &&
                              material.available &&
                              material.available > 1
                            "
                            :disabled="loading"
                            type="number"
                            class="form-control form-control-sm"
                            v-model="material.amount"
                            @blur="onCheckQtyInput(material)"
                          />
                          <input
                            v-else
                            disabled
                            type="number"
                            class="form-control form-control-sm"
                            v-model="material.amount"
                          />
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

      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button
          type="button"
          class="btn btn-light btn-active-light-primary me-2"
          :disabled="loading"
          @click="router.go(-1)"
        >
          Cancel
        </button>

        <button
          v-if="orderForm.location"
          type="submit"
          ref="submitBtn"
          class="btn btn-primary"
          :disabled="loading"
        >
          <span class="indicator-label"> Save </span>
          <span class="indicator-progress">
            Please wait...
            <span
              class="spinner-border spinner-border-sm align-middle ms-2"
            ></span>
          </span>
        </button>
      </div>
    </VForm>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, type PropType, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import type {
  DispatchItemStock,
  DispatchOrderForm,
  DispatchOrderFormMaterial,
} from "@/services/dispatch-order/type";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import type { CustomerDeliveryOrder } from "@/services/customer-delivery-order/type";
import TransportVehicleDropdown from "@/components/pages/transport-vehicle/TransportVehicleDropdown.vue";
import CustomerDeliveryOrderMiniData from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderMiniData.vue";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";
import CustomerDeliveryOrderItemDropdown from "@/components/pages/customer-delivery-order/CustomerDeliveryOrderItemDropdown.vue";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import LoadingBayDropdown from "@/components/pages/loading-bay/LoadingBayDropdown.vue";

export default defineComponent({
  name: "dispatch-order-form",
  components: {
    LoadingBayDropdown,
    CustomerDeliveryOrderItemDropdown,
    FactoryDropdown,
    CustomerDeliveryOrderMiniData,
    TransportVehicleDropdown,
    ErrorMessage,
    Field,
    VForm,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
    customerDeliveryOrder: {
      type: Object as () => CustomerDeliveryOrder,
      required: false,
      default: () => {},
    },
    location: {
      type: String,
      required: false,
      default: "",
    },
    factory: {
      type: String,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const router = useRouter();
    const route = useRoute();
    const loading = ref<boolean>(false);
    const dispatchOrderStore = useDispatchOrderStore();
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const orderForm = ref<DispatchOrderForm>({
      location: "",
      factory: "",
      truck: "",
      truck_number: "",
      loading_bay: "",
      delivery_date: "",
      materials: [{ sku: "", quantity_request: 0, amount: 0, available: 0 }],
    });
    const deliveryOrderUuid = ref<string>("");
    const itemStocks = ref<DispatchItemStock[]>([]);

    const getStockDetail = () => {
      if (props.customerDeliveryOrder && props.customerDeliveryOrder.uuid) {
        dispatchOrderStore
          .getDetailStock(
            orderForm.value.factory,
            orderForm.value.delivery_date,
            props.customerDeliveryOrder.request_type
          )
          .then((response) => {
            itemStocks.value = response.data.data;

            if (orderForm.value.materials) {
              for (const item of orderForm.value.materials) {
                const stock = itemStocks.value.find(
                  (stock) => stock.sku_name === item.sku
                );
                if (stock) {
                  item.available = stock.stock;
                }
              }
            }
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const formValidator = Yup.object().shape({
      truck_number: Yup.string().required().label("Truck Number"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSetFactoryValue = (val: string) => {
      orderForm.value.factory = val;
    };

    const onSetTransportVehicleValue = (val: string) => {
      orderForm.value.truck = val;
    };

    const onSetCustomerDeliveryOrderItemValue = (val: string) => {
      orderForm.value.location = val;
    };

    const onSetLoadingBayValue = (val: string) => {
      orderForm.value.loading_bay = val;
    };

    const getOrderItemDetail = () => {
      if (props.customerDeliveryOrder.uuid && orderForm.value.location) {
        customerDeliveryOrderStore
          .detailOrderItem(
            props.customerDeliveryOrder.uuid ?? "",
            orderForm.value.location ?? "",
            props.factory ?? ""
          )
          .then((response) => {
            orderForm.value.materials = [];

            for (const material of response.data.data.materials) {
              orderForm.value.materials.push({
                sku: material.sku_code,
                quantity_request: material.quantity_request,
                remaining: material.remaining,
                amount: 0,
                available: 0,
              });
            }
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onCheckQtyInput = (material: DispatchOrderFormMaterial) => {
      if (material.amount > material.available) {
        push.error("Stock is not enough.");
        material.amount = 0;
      }
    };

    const onSubmitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");
        loading.value = true;

        const submittedData = {
          delivery_order_id: deliveryOrderUuid.value,
          location: orderForm.value.location,
          factory: orderForm.value.factory,
          truck: orderForm.value.truck,
          truck_number: orderForm.value.truck_number,
          loading_bay: orderForm.value.loading_bay,
          delivery_date: orderForm.value.delivery_date,
          materials: orderForm.value.materials,
        };

        dispatchOrderStore
          .addOrder(submittedData)
          .then(() => {
            push.success("New Dispatch has been created.");
            router.go(-1);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
            loading.value = false;
          });
      }
    };

    onMounted(() => {
      if (route.query && route.query.delivery) {
        deliveryOrderUuid.value = String(route.query.delivery);
      }
    });

    watch(
      () => props.location,
      () => {
        if (props.location) {
          orderForm.value.location = props.location;
        }
      },
      { immediate: true }
    );

    watch(
      () => props.factory,
      () => {
        if (props.factory) {
          orderForm.value.factory = props.factory;
        }
      },
      { immediate: true }
    );

    watch(
      () => [orderForm.value.location, props.customerDeliveryOrder.uuid],
      (val) => {
        if (String(val) === "null") {
          orderForm.value.location = "";
        }

        if (orderForm.value.location && props.customerDeliveryOrder.uuid) {
          getOrderItemDetail();
        }
      }
    );

    watch(
      () => [
        orderForm.value.factory,
        orderForm.value.delivery_date,
        orderForm.value.location,
      ],
      () => {
        if (
          !orderForm.value.factory ||
          !orderForm.value.delivery_date ||
          !orderForm.value.location
        ) {
          itemStocks.value = [];
          return;
        }

        getStockDetail();
      }
    );

    return {
      router,
      loading,
      orderForm,
      formValidator,
      submitBtn,
      itemStocks,
      onSubmitForm,
      onSetFactoryValue,
      onSetTransportVehicleValue,
      onSetCustomerDeliveryOrderItemValue,
      onCheckQtyInput,
      onSetLoadingBayValue,
    };
  },
});
</script>
