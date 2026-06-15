import type { Company, CompanyParams } from "@/services/company/type";
import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";

export const useCompanyStore = defineStore("company", () => {
  // fetch data
  function fetchCompany(
    companyParams: CompanyParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...companyParams,
      ...apiOptions,
    };

    return ApiService.query("companies", { params });
  }

  // fetch detail
  function detailCompany(uuid: string | undefined) {
    return ApiService.get("companies", uuid);
  }

  // add data
  function addCompany(params: Company) {
    return ApiService.post("companies", params);
  }

  // update data
  function updateCompany(uuid: string | string[] | undefined, params: Company) {
    return ApiService.put(`companies/${uuid}`, params);
  }

  // update status
  function updateStatusCompany(
    uuid: string | string[] | undefined,
    status: boolean
  ) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`companies/${uuid}`, params);
  }

  // delete data
  function deleteCompany(uuid: string) {
    return ApiService.delete(`companies/${uuid}`);
  }

  return {
    fetchCompany,
    detailCompany,
    addCompany,
    updateCompany,
    updateStatusCompany,
    deleteCompany,
  };
});
