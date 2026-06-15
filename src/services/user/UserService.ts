import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { UserForm, UserParams } from "@/services/user/type";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";

export const useUserStore = defineStore("user", () => {
  // fetch data
  function fetchUser(userParams: UserParams, options?: Options): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...userParams,
      ...apiOptions,
    };

    return ApiService.query("users", { params });
  }

  // fetch detail
  function detailUser(uuid: string) {
    return ApiService.get("users", uuid);
  }

  // add data
  function addUser(params: UserForm) {
    return ApiService.post("users", params);
  }

  // update data
  function updateUser(uuid: string, params: UserForm) {
    return ApiService.put(`users/${uuid}`, params);
  }

  // update status
  function updateStatusUser(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`users/${uuid}`, params);
  }

  // delete data
  function deleteUser(uuid: string) {
    return ApiService.delete(`users/${uuid}`);
  }

  // update data
  function updateLanguage(lang: string) {
    const params = {
      lang: lang,
    };

    return ApiService.put(`set-language`, params);
  }

  return {
    fetchUser,
    detailUser,
    addUser,
    updateUser,
    updateStatusUser,
    deleteUser,
    updateLanguage,
  };
});
