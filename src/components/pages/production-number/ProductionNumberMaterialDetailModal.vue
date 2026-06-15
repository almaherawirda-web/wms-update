<template>
  <div
    class="modal fade"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between py-5"
        >
          <h2>Material Receiving Detail</h2>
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
                <th class="text-center w-50px">#</th>
                <th class="text-center">RM Number</th>
                <th class="text-center">Delivery Info</th>
                <th class="text-center w-100px">Qty</th>
                <th class="text-center w-300px">Pallet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td class="fw-bolder">RM-03-20250827-002</td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PO: 2505-11103-2508-3384</span>
                    <small class="text-muted"
                      >Delivery: IDL-20250812-0812902</small
                    >
                  </div>
                </td>
                <td class="text-end">
                  <div
                    class="d-flex gap-1 justify-content-end align-items-center"
                  >
                    <span>{{ $numberFormat(1500) }}</span>
                    <small class="text-muted">kg</small>
                  </div>
                </td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PL-RM-03-20250411-001-928-24-2703</span>
                    <small class="text-muted">ID: 011493</small>
                  </div>
                </td>
              </tr>

              <tr>
                <td>2</td>
                <td class="fw-bolder">RM-03-20250827-003</td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PO: 2505-11103-2508-3384</span>
                    <small class="text-muted"
                      >Delivery: IDL-20250812-0812903</small
                    >
                  </div>
                </td>
                <td class="text-end">
                  <div
                    class="d-flex gap-1 justify-content-end align-items-center"
                  >
                    <span>{{ $numberFormat(1500) }}</span>
                    <small class="text-muted">kg</small>
                  </div>
                </td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PL-RM-03-20250411-001-928-24-2704</span>
                    <small class="text-muted">ID: 011494</small>
                  </div>
                </td>
              </tr>

              <tr>
                <td>3</td>
                <td class="fw-bolder">RM-03-20250827-004</td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PO: 2505-11103-2508-3384</span>
                    <small class="text-muted"
                      >Delivery: IDL-20250812-0812904</small
                    >
                  </div>
                </td>
                <td class="text-end">
                  <div
                    class="d-flex gap-1 justify-content-end align-items-center"
                  >
                    <span>{{ $numberFormat(200) }}</span>
                    <small class="text-muted">kg</small>
                  </div>
                </td>
                <td>
                  <div class="d-flex flex-column">
                    <span>PL-RM-03-20250411-001-928-24-2705</span>
                    <small class="text-muted">ID: 011495</small>
                  </div>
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
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "production-number-material-detail-modal",
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const loading = ref<boolean>(false);

    const onClose = () => {
      emit("close-modal");
    };

    return {
      loading,
      onClose,
    };
  },
});
</script>
