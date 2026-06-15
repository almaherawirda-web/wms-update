import ApiService from "@/core/services/ApiService";
import { defineStore } from "pinia";
import type { Options } from "@/core/types";
import { transformOptionsToParams } from "@/services/ApiParamService";
import type {
  FinishedGoodsBookingForm,
  FinishedGoodsBookingParams,
} from "@/services/finished-goods-booking/type";

export const useFinishedGoodsBookingStore = defineStore(
  "finished-goods-booking",
  () => {
    // fetch data
    function fetchFinishedGoodsBooking(
      finishedGoodsBookingParams: FinishedGoodsBookingParams,
      options?: Options
    ): Promise<any> {
      const apiOptions = options ? transformOptionsToParams(options) : [];

      const params = {
        ...finishedGoodsBookingParams,
        ...apiOptions,
      };

      return ApiService.query("finished-goods-bookings", { params });
    }

    // fetch detail
    function detailFinishedGoodsBooking(uuid: string | undefined) {
      return ApiService.get("finished-goods-bookings", uuid);
    }

    // add data
    function addFinishedGoodsBooking(params: FinishedGoodsBookingForm) {
      return ApiService.post("finished-goods-bookings", params);
    }

    // request pallet
    function requestFinishedGoodsBookingPallet(uuid: string, value: number) {
      const params = {
        booking_id: uuid,
        quantity: value,
      };

      return ApiService.post("finished-goods-bookings/request-pallet", params);
    }

    return {
      fetchFinishedGoodsBooking,
      detailFinishedGoodsBooking,
      addFinishedGoodsBooking,
      requestFinishedGoodsBookingPallet,
    };
  }
);
