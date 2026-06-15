<template>
  <div
    class="modal fade"
    id="rack-select-container-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>QR Code</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-10 px-lg-10">
          <div
            class="d-flex flex-column justify-content-center align-items-center"
          >
            <img :src="qrCode" :alt="qrCodeAlt" class="w-50" />
            <span class="fs-3 mt-5">{{ qrCodeText }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "qr-code-modal",
  components: {},
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    qrCode: {
      type: String,
      required: true,
    },
    qrCodeAlt: {
      type: String,
      required: true,
    },
    qrCodeText: {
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
