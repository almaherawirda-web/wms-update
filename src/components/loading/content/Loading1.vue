<template>
  <div class="card mb-5">
    <div
      class="card-body d-flex align-items-center justify-content-center py-15"
    >
      <span class="spinner-border spinner-border-sm text-primary me-3"></span>
      <span class="text-muted">Loading...</span>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "loading-1",
});
</script>
