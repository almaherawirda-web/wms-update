import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type { Options } from "@/core/types";
import type {
  ReceivingFlowConfigParams,
  ReceivingFlowConfigForm,
  ReceivingFlowStepForm,
} from "@/services/receiving-flow-config/type";

export const useReceivingFlowConfigStore = defineStore(
  "receiving-flow-config",
  () => {
    function fetchConfigs(
      params: ReceivingFlowConfigParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];
      return ApiService.query("receiving-flow-configs", {
        params: { ...params, ...apiOptions },
      });
    }

    function detailConfig(uuid: string | undefined) {
      return ApiService.get("receiving-flow-configs", uuid);
    }

    function addConfig(params: ReceivingFlowConfigForm) {
      return ApiService.post("receiving-flow-configs", params);
    }

    function updateConfig(
      uuid: string | string[] | undefined,
      params: ReceivingFlowConfigForm
    ) {
      return ApiService.put(`receiving-flow-configs/${uuid}`, params);
    }

    function activateConfig(uuid: string) {
      return ApiService.patch(`receiving-flow-configs/${uuid}/activate`, {});
    }

    function deleteConfig(uuid: string) {
      return ApiService.delete(`receiving-flow-configs/${uuid}`);
    }

    function fetchStepTypes() {
      return ApiService.get("receiving-flow-configs", "step-types");
    }

    function addStep(configUuid: string, params: ReceivingFlowStepForm) {
      return ApiService.post(
        `receiving-flow-configs/${configUuid}/steps`,
        params
      );
    }

    function updateStep(
      configUuid: string,
      stepUuid: string,
      params: ReceivingFlowStepForm
    ) {
      return ApiService.put(
        `receiving-flow-configs/${configUuid}/steps/${stepUuid}`,
        params
      );
    }

    function deleteStep(configUuid: string, stepUuid: string) {
      return ApiService.delete(
        `receiving-flow-configs/${configUuid}/steps/${stepUuid}`
      );
    }

    function reorderSteps(
      configUuid: string,
      steps: Array<{ uuid: string; sequence: number }>
    ) {
      return ApiService.patch(
        `receiving-flow-configs/${configUuid}/steps/reorder`,
        { steps }
      );
    }

    return {
      fetchConfigs,
      detailConfig,
      addConfig,
      updateConfig,
      activateConfig,
      deleteConfig,
      fetchStepTypes,
      addStep,
      updateStep,
      deleteStep,
      reorderSteps,
    };
  }
);
