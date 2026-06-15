import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Forklift, ForkliftParams } from "@/services/forklift/type";

export const useForkliftStore = defineStore("forklift", () => {
  // fetch data
  function fetchForklift(
    forkliftParams: ForkliftParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftParams,
      ...apiOptions,
    };

    return ApiService.query("forklifts", { params });
  }

  function fetchForkliftWarehouse(
    forkliftParams: ForkliftParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftParams,
      ...apiOptions,
    };

    return ApiService.query("forklifts/warehouse", { params });
  }

  function fetchForkliftPsa(
    forkliftParams: ForkliftParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftParams,
      ...apiOptions,
    };

    return ApiService.query("forklifts/psa", { params });
  }

  function fetchForkliftFinishedGoods(
    forkliftParams: ForkliftParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftParams,
      ...apiOptions,
    };

    return ApiService.query("forklifts/finished-goods", { params });
  }

  function fetchForkliftDispatch(
    forkliftParams: ForkliftParams,
    options?: Options
  ): Promise<any> {
    const apiOptions = options ? transformOptionsToParams(options) : [];

    const params = {
      ...forkliftParams,
      ...apiOptions,
    };

    return ApiService.query("forklifts/dispatch", { params });
  }

  // get my forklift type
  function getMyForklift() {
    return ApiService.get("forklifts/my-forklift-type");
  }

  // get finished goods task list
  function getFinishedGoodsTaskList() {
    return ApiService.get("forklifts/finished-goods-task-list");
  }

  // set finished goods task
  function setFinishedGoodsTask(requestOrderId: string) {
    const params = {
      request_order_id: requestOrderId,
    };

    return ApiService.patch("forklifts/finished-goods-task", params);
  }

  // get my job
  function getMyJob() {
    return ApiService.get("forklifts/my-jobs");
  }

  // get finished goods job
  function getFinishedGoodsJob() {
    return ApiService.get("forklifts/finished-goods-jobs");
  }

  // start forklift job
  function startJob(requestOrderItemUuid: string, forkliftJobUuid: string) {
    const params = {
      request_order_item_uuid: requestOrderItemUuid,
      forklift_job_uuid: forkliftJobUuid,
    };

    return ApiService.patch(`forklifts/start-jobs`, params);
  }

  // finish forklift job
  function finishJob(requestOrderItemUuid: string, forkliftJobUuid: string) {
    const params = {
      request_order_item_uuid: requestOrderItemUuid,
      forklift_job_uuid: forkliftJobUuid,
    };

    return ApiService.patch(`forklifts/finish-jobs`, params);
  }

  // fetch detail
  function detailForklift(uuid: string | undefined) {
    return ApiService.get("forklifts", uuid);
  }

  // add data
  function addForklift(params: Forklift) {
    return ApiService.post("forklifts", params);
  }

  // update data
  function updateForklift(
    uuid: string | string[] | undefined,
    params: Forklift
  ) {
    return ApiService.put(`forklifts/${uuid}`, params);
  }

  // update status
  function updateStatusForklift(uuid: string, status: boolean) {
    const params = {
      is_active: status,
    };

    return ApiService.patch(`forklifts/${uuid}`, params);
  }

  // delete data
  function deleteForklift(uuid: string) {
    return ApiService.delete(`forklifts/${uuid}`);
  }

  return {
    fetchForklift,
    fetchForkliftWarehouse,
    fetchForkliftPsa,
    fetchForkliftFinishedGoods,
    fetchForkliftDispatch,
    getMyJob,
    startJob,
    finishJob,
    detailForklift,
    addForklift,
    updateForklift,
    updateStatusForklift,
    deleteForklift,
    getMyForklift,
    getFinishedGoodsTaskList,
    setFinishedGoodsTask,
    getFinishedGoodsJob,
  };
});
