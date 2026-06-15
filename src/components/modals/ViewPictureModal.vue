<template>
  <div
    class="modal fade"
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
          <h2>Preview</h2>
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
            <img :src="img" alt="Image Preview" class="w-100" />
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
  name: "view-picture-modal",
  components: {},
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    img: {
      type: String,
      required: true,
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
