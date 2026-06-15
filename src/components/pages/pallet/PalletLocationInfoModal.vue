<template>
  <div
    class="modal fade"
    id="rack-information-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered mw-900px">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2 class="text-capitalize">{{ location }} Information</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <div class="modal-body py-lg-10 px-lg-10">
          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center">Material</th>
                <th class="text-center w-100px">Full Pallet</th>
                <th class="text-center w-100px">Half Pallet</th>
                <th class="text-center w-100px">Bag</th>
                <th class="text-center w-100px">Kg</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-1">Refine Sugar</td>
                <td class="py-1 text-center">0</td>
                <td class="py-1 text-center">1</td>
                <td class="py-1 text-center">
                  {{ $numberFormat(39) }}
                </td>
                <td class="py-1 text-center">
                  {{ $numberFormat(975) }}
                </td>
              </tr>
              <tr>
                <td class="text-end">
                  <span class="fw-bolder">Total</span>
                </td>
                <td class="text-center">
                  <span class="fw-bolder">{{ 0 }}</span>
                </td>
                <td class="text-center">
                  <span class="fw-bolder">{{ 1 }}</span>
                </td>
                <td class="text-center">
                  <span class="fw-bolder">{{ $numberFormat(39) }}</span>
                </td>
                <td class="text-center">
                  <span class="fw-bolder">{{ $numberFormat(975) }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "pallet-location-info-modal",
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    location: {
      type: String,
      required: false,
      default: "",
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    return {
      onClose,
    };
  },
});
</script>
