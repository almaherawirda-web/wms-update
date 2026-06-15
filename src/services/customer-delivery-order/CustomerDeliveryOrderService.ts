import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  CustomerDeliveryOrderForm,
  CustomerDeliveryOrderItemAssignmentForm,
  CustomerDeliveryOrderParams,
} from "@/services/customer-delivery-order/type";

export const useCustomerDeliveryOrderStore = defineStore(
  "customer-delivery-order",
  () => {
    // fetch data
    function fetchOrder(
      customerDeliveryOrderParams: CustomerDeliveryOrderParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...customerDeliveryOrderParams,
        ...apiOptions,
      };

      return ApiService.query("customer-delivery-orders", { params });
    }

    // fetch detail
    function detailOrder(uuid: string | undefined) {
      return ApiService.get("customer-delivery-orders", uuid);
    }

    // add data
    function addOrder(params: CustomerDeliveryOrderForm) {
      return ApiService.post("customer-delivery-orders", params);
    }

    // update data
    function updateOrder(
      uuid: string | string[] | undefined,
      params: CustomerDeliveryOrderForm
    ) {
      return ApiService.put(`customer-delivery-orders/${uuid}`, params);
    }

    // update status
    function updateStatusOrder(
      uuid: string | string[] | undefined,
      status: boolean
    ) {
      const params = {
        is_active: status,
      };

      return ApiService.patch(`customer-delivery-orders/${uuid}`, params);
    }

    // delete data
    function deleteOrder(uuid: string) {
      return ApiService.delete(`customer-delivery-orders/${uuid}`);
    }

    // fetch carton
    function fetchOrderCarton(
      customerDeliveryOrderParams: CustomerDeliveryOrderParams,
      options?: Options,
      uuid?: string | undefined
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...customerDeliveryOrderParams,
        ...apiOptions,
      };

      return ApiService.query(`customer-delivery-orders/${uuid}/carton`, {
        params,
      });
    }

    // fetch item
    function fetchOrderItem(
      customerDeliveryOrderParams: CustomerDeliveryOrderParams,
      options?: Options,
      uuid?: string | undefined
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...customerDeliveryOrderParams,
        ...apiOptions,
      };

      return ApiService.query(`customer-delivery-orders/${uuid}/item`, {
        params,
      });
    }

    function detailOrderItem(
      orderUuid: string | undefined,
      orderItemUuid: string | undefined,
      factoryUuid: string | undefined
    ) {
      return ApiService.query(
        `customer-delivery-orders/${orderUuid}/item/${orderItemUuid}?factory=${factoryUuid}`,
        {}
      );
    }

    // get assignment by customer delivery order
    function getAssignment(orderUuid: string) {
      return ApiService.get(`customer-delivery-orders/${orderUuid}/assignment`);
    }

    // get assignment by location and sku
    function getItemAssignment(
      orderUuid: string,
      locationUuid: string,
      skuUuid: string
    ) {
      return ApiService.get(
        `customer-delivery-orders/${orderUuid}/item/${locationUuid}/assignment/${skuUuid}`
      );
    }

    // add assignment
    function addItemAssignment(
      orderUuid: string,
      locationUuid: string,
      skuUuid: string,
      params: CustomerDeliveryOrderItemAssignmentForm
    ) {
      return ApiService.post(
        `customer-delivery-orders/${orderUuid}/item/${locationUuid}/assignment/${skuUuid}`,
        params
      );
    }

    return {
      fetchOrder,
      detailOrder,
      addOrder,
      updateOrder,
      updateStatusOrder,
      deleteOrder,
      fetchOrderCarton,
      fetchOrderItem,
      detailOrderItem,
      getAssignment,
      getItemAssignment,
      addItemAssignment,
    };
  }
);
