import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  CustomerCompanyForm,
  CustomerCompanyParams,
} from "@/services/customer-company/type";

export const useCustomerCompanyStore = defineStore("customer-company", () => {
  // fetch data
  function fetchCustomer(
    customerCompanyParams: CustomerCompanyParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...customerCompanyParams,
      ...apiOptions,
    };

    return ApiService.query("customer-companies", { params });
  }

  // fetch detail
  function detailCustomer(uuid: string | undefined) {
    return ApiService.get("customer-companies", uuid);
  }

  // add data
  function addCustomer(params: CustomerCompanyForm) {
    return ApiService.post("customer-companies", params);
  }

  // update data
  function updateCustomer(
    uuid: string | string[] | undefined,
    params: CustomerCompanyForm
  ) {
    return ApiService.put(`customer-companies/${uuid}`, params);
  }

  // update status
  function updateStatusCustomer(
    uuid: string | string[] | undefined,
    status: boolean
  ) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`customer-companies/${uuid}`, params);
  }

  // delete data
  function deleteCustomer(uuid: string) {
    return ApiService.delete(`customer-companies/${uuid}`);
  }

  return {
    fetchCustomer,
    detailCustomer,
    addCustomer,
    updateCustomer,
    updateStatusCustomer,
    deleteCustomer,
  };
});
