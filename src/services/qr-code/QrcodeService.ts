import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";

export const useQrcodeStore = defineStore("qr-code", () => {
  // Generate a qrcode by string
  function generateQrcode(value: string | undefined) {
    return ApiService.get(`/qr-code/generate/${value}`, "", {
      responseType: "blob",
    });
  }

  return {
    generateQrcode,
  };
});
