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
          <h2>Please wait</h2>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-10 px-lg-10">Loading ...</div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "loading-modal",
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
});
</script>
