<template>
  <div
    class="modal fade"
    id="warehouse-rack-modal"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Add Zone</h2>
        </div>

        <div class="modal-body py-10 px-lg-17">
          <WarehouseRackForm></WarehouseRackForm>
        </div>

        <div class="modal-footer">
          <button
            type="reset"
            id="warehouse-rack-modal-cancel"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>

          <button
            :data-kt-indicator="loading ? 'on' : null"
            class="btn btn-lg btn-primary"
            type="submit"
          >
            <span v-if="!loading" class="indicator-label"> Save </span>
            <span v-if="loading" class="indicator-progress">
              Please wait...
              <span
                class="spinner-border spinner-border-sm align-middle ms-2"
              ></span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import WarehouseRackForm from "@/components/pages/warehouse-rack/WarehouseRackForm.vue";

export default defineComponent({
  name: "warehouse-rack-modal",
  components: { WarehouseRackForm },
  setup() {
    const loading = ref<boolean>(false);

    return {
      loading,
    };
  },
});
</script>
