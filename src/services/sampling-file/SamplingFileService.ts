import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useSamplingFileStore = defineStore("sampling-file", () => {
  // Get attachment
  function getAttachment(
    samplingUuid: string | undefined,
    signature?: boolean
  ) {
    const params = {
      signature: signature,
    };

    return ApiService.query(
      `finished-goods-samplings/${samplingUuid}/list-attachment`,
      { params }
    );
  }

  function getDummyAttachment(
    randomId: string | undefined,
    signature?: boolean
  ) {
    const params = {
      signature: signature,
    };

    return ApiService.query(
      `finished-goods-samplings/${randomId}/list-dummy-attachment`,
      { params }
    );
  }

  // Add attachment
  function attachmentUpload(
    samplingUuid: string | string[] | undefined,
    params: FormData
  ) {
    return ApiService.post(
      `finished-goods-samplings/${samplingUuid}/store-attachment`,
      params,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  }

  function dummyAttachmentUpload(
    randomId: string | string[] | undefined,
    params: FormData
  ) {
    return ApiService.post(
      `finished-goods-samplings/${randomId}/store-dummy-attachment`,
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
    getDummyAttachment,
    attachmentUpload,
    dummyAttachmentUpload,
  };
});
