import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  GroupParams,
  GroupForm,
  FactoryParams,
  FactoryForm,
  CompanyParams,
  CompanyForm,
} from "@/services/organitation/type";

export const useGroupStore = defineStore("group-list", () => {
  // fetch group
  function fetchGroup(
    groupListParams: GroupParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...groupListParams,
      ...apiOptions,  
    };

    return ApiService.query("groups", { params });
  }

  // fetch detail group
  function detailGroup(uuid: string | undefined) {
    return ApiService.get(`groups/${uuid}`);
  }

    // add data group
  function addGroup(params: GroupForm) {
    return ApiService.post("groups", params);
  }
  
    // update data group
  function updateGroup(
    uuid: string | string[] | undefined,
    params: GroupForm
  ) {
    return ApiService.put(`groups/${uuid}`, params);
  }
  
    // update status group
  function updateStatusGroup(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };
  
    return ApiService.patch(`groups/${uuid}`, params);
  }

  //fetch factory
  function fetchFactory(
    factoryListParams: FactoryParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...factoryListParams,
      ...apiOptions,
    };

    return ApiService.query("factories", { params });
  }

  // fetch detail factory
  function detailFactory(uuid: string | undefined) {
    return ApiService.get(`factories/${uuid}`);
  }

  // add data group
  function addFactory(params: FactoryForm) {
    return ApiService.post("factories", params);
  }
  
    // update data group
  function updateFactory(
    uuid: string | string[] | undefined,
    params: FactoryForm
  ) {
    return ApiService.put(`factories/${uuid}`, params);
  }
  
    // update status group
 function updateStatusFactory(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };
  
    return ApiService.patch(`factories/${uuid}`, params);
  }

  //fetch data company
  function fetchCompany(
    companyListParams: CompanyParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...companyListParams,
      ...apiOptions,
    };

    return ApiService.query("companies", { params });
  }

  // fetch detail company

  function detailCompany(uuid: string | undefined) {
    return ApiService.get(`companies/${uuid}`);
  }

  // add data group
  function addCompany(params: CompanyForm) {
    return ApiService.post("companies", params);
  }
  
    // update data group
  function updateCompany(
    uuid: string | string[] | undefined,
    params: CompanyForm
  ) {
    return ApiService.put(`companies/${uuid}`, params);
  }
  
    // update status group
  function updateStatusCompany(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };
  
    return ApiService.patch(`companies/${uuid}`, params);
  }

  return {
    fetchGroup,
    fetchFactory,
    fetchCompany,
    detailGroup,
    detailFactory,
    detailCompany,
    addGroup,
    addFactory,
    addCompany,
    updateGroup,
    updateFactory,
    updateCompany,
    updateStatusFactory,
    updateStatusGroup,
    updateStatusCompany
  };
});
