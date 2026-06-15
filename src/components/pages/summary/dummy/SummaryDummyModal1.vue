<template>
  <div
    class="modal fade"
    id="rack-information-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2 class="text-capitalize">Pallet List: {{ location }}</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <div class="modal-body py-lg-10 px-lg-10">
          <table class="table table-bordered">
            <thead class="bg-light-primary">
              <tr>
                <th class="text-center w-50px">No.</th>
                <th class="text-center">Pallet Number</th>
                <th class="text-center">Location</th>
                <th class="text-center">Type</th>
                <th class="text-center">Expired Date</th>
                <th class="text-center">Lot</th>
                <th class="text-center">Qty</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(item, index) in pallets" :key="index">
                <tr>
                  <td class="text-center">{{ index + 1 }}.</td>
                  <td>
                    <div class="d-flex flex-column">
                      <span class="fw-bold">{{ item.pallet_number }}</span>
                      <small class="text-muted">{{ item.pallet_id }}</small>
                    </div>
                  </td>
                  <td>
                    <div class="d-flex flex-column">
                      <span>{{ item.location }}</span>
                      <small class="text-muted">{{ item.warehouse }}</small>
                    </div>
                  </td>
                  <td class="text-center">
                    {{ item.is_half_pallet ? "Half Pallet" : "Full Pallet" }}
                  </td>
                  <td class="text-center">
                    {{ $dateFormat(item.expired_date) }}
                  </td>
                  <td class="text-center">{{ item.lot }}</td>
                  <td>
                    <div class="d-flex flex-column align-items-center">
                      <span>{{ item.quantity }} kg</span>
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import errorHandler from "@/services/ErrorService";
import { useSummaryStore } from "@/services/summary/SummaryService";
import type { SummaryPallet } from "@/services/summary/type";

export default defineComponent({
  name: "summary-dummy-modal-1",
  components: { KTIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    sku: {
      type: String,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const summaryStore = useSummaryStore();
    const pallets = ref<SummaryPallet[]>([]);

    const onClose = () => {
      emit("close-modal");
    };

    const getPallets = (val) => {
      summaryStore
        .getPallet(val, String(props.sku ?? ""), "full")
        .then((response) => {
          pallets.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.location,
      (val) => {
        if (val) {
          getPallets(val);
        }
      },
      { immediate: true }
    );

    return {
      pallets,
      onClose,
    };
  },
});
</script>
