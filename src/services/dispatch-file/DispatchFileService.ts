import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useDispatchFileStore = defineStore("dispatch-file", () => {
  // Get attachment
  function getAttachment(
    dispatchOrderUuid: string | undefined,
    signature?: boolean,
    type?: string
  ) {
    const params: Record<string, any> = {};

    if (signature) params.signature = signature;
    if (type) params.type = type;

    return ApiService.query(
      `dispatch-orders/${dispatchOrderUuid}/list-attachment`,
      { params }
    );
  }

  // Add attachment
  function attachmentUpload(
    dispatchOrderUuid: string | string[] | undefined,
    params: FormData
  ) {
    return ApiService.post(
      `dispatch-orders/${dispatchOrderUuid}/store-attachment`,
      params,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  }

  return {
    getAttachment,
    attachmentUpload,
  };
});
