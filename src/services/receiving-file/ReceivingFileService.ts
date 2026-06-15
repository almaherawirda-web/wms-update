import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";

export const useReceivingFileStore = defineStore("receiving-file", () => {
  // Get attachment
  function getAttachment(
    receivingTransactionUuid: string | undefined,
    signature?: boolean
  ) {
    const params = {
      signature: signature,
    };

    return ApiService.query(
      `receiving-transactions/${receivingTransactionUuid}/list-attachment`,
      { params }
    );
  }

  function getAttachmentWo(
    receivingTransactionUuid: string | undefined,
    signature?: boolean
  ) {
    const params = {
      signature: signature,
      wo: true,
    };

    return ApiService.query(
      `receiving-transactions/${receivingTransactionUuid}/list-attachment`,
      { params }
    );
  }

  function getAttachmentSe(
    receivingTransactionUuid: string | undefined,
    signature?: boolean
  ) {
    const params = {
      signature: signature,
      se: true,
    };

    return ApiService.query(
      `receiving-transactions/${receivingTransactionUuid}/list-attachment`,
      { params }
    );
  }

  // Add attachment
  function attachmentUpload(
    receivingTransactionUuid: string | string[] | undefined,
    params: FormData
  ) {
    return ApiService.post(
      `receiving-transactions/${receivingTransactionUuid}/store-attachment`,
      params,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  }

  // Add continue attachment
  function continueAttachmentUpload(
    receivingTransactionQualityUuid: string | string[] | undefined,
    params: FormData
  ) {
    return ApiService.post(
      `receiving-transactions/${receivingTransactionQualityUuid}/continue-on-receiving`,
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
    getAttachmentWo,
    getAttachmentSe,
    attachmentUpload,
    continueAttachmentUpload,
  };
});
