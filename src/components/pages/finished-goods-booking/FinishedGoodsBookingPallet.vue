<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-5">
        <div class="col-12 col-md-6">
          <template v-if="showForm">
            <VForm class="form" novalidate @submit="onRequestPallet()">
              <div class="d-flex gap-3">
                <input
                  type="number"
                  class="form-control"
                  v-maska="'####'"
                  v-model="requestQuantity"
                  :disabled="loading"
                />
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="loading"
                >
                  Save
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  :disabled="loading"
                  @click="showForm = !showForm"
                >
                  Cancel
                </button>
              </div>
            </VForm>
          </template>
          <template v-else>
            <button class="btn btn-primary" @click="showForm = !showForm">
              <KTIcon icon-name="plus" icon-class="fs-3" /> Add Empty Pallet
            </button>
          </template>
        </div>
      </div>

      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-50px">No.</th>
            <th class="text-center">Pallet</th>
            <th class="text-center w-150px">Status</th>
            <th class="text-center w-250px">Date Created</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in payloads.pallets" :key="index">
            <tr>
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ item.name }}</td>
              <td class="text-center">
                <span v-if="item.is_used" class="badge badge-success"
                  >Used</span
                >
                <span v-else class="badge badge-secondary">Not Used</span>
              </td>
              <td class="text-center">
                {{ $dateFormat(item.created_at) }}
                {{ $timeFormat(item.created_at) }}
              </td>
            </tr>
          </template>
          <tr v-if="payloads.pallets && payloads.pallets.length === 0">
            <td colspan="4">No data.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { FinishedGoodsBooking } from "@/services/finished-goods-booking/type";
import { push } from "notivue";
import { useFinishedGoodsBookingStore } from "@/services/finished-goods-booking/FinishedGoodsBookingService";
import errorHandler from "@/services/ErrorService";
import { Form as VForm } from "vee-validate";

export default defineComponent({
  name: "finished-goods-booking-pallet",
  components: { VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => FinishedGoodsBooking,
      required: true,
    },
  },
  emits: ["update:payloads"],
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const showForm = ref<boolean>(false);
    const requestQuantity = ref<number>(0);
    const finishedGoodsBookingStore = useFinishedGoodsBookingStore();

    const onRequestPallet = () => {
      if (requestQuantity.value === 0) {
        push.error("Please fill the request quantity!");
        return;
      }

      loading.value = true;

      finishedGoodsBookingStore
        .requestFinishedGoodsBookingPallet(
          props.payloads.uuid ?? "",
          requestQuantity.value
        )
        .then(() => {
          push.success("Successfully request empty pallet for palletizer!");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
          showForm.value = false;
          requestQuantity.value = 0;
        });
    };

    return {
      loading,
      showForm,
      requestQuantity,
      onRequestPallet,
    };
  },
});
</script>
