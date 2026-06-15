<template>
  <div v-if="isOpen" class="modal modal-overlay bg-white">
    <div class="modal-dialog modal-fullscreen">
      <div class="modal-content shadow-none">
        <div class="modal-header d-flex">
          <h5 class="modal-title flex-fill">Select Location</h5>

          <div class="flex-fill text-end">
            <div
              class="btn btn-icon btn-sm btn-active-light-primary ms-2"
              @click="closeModal"
            >
              <i class="ki-duotone ki-cross fs-2x"
                ><span class="path1"></span><span class="path2"></span
              ></i>
            </div>
          </div>
        </div>
        <div class="modal-body">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "rack-select",
  props: {
    isOpen: {
      type: Boolean,
      required: true,
    },
  },
  setup(_, { emit }) {
    const closeModal = () => {
      emit("close");
    };

    return {
      closeModal,
    };
  },
});
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 500;
}
</style>
