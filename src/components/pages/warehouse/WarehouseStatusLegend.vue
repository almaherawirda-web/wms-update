<template>
  <div class="d-flex mt-5 gap-5">
    <div class="d-flex gap-1">
      <div class="bg-success w-15px h-15px">&nbsp;</div>
      <small>Ready to use</small>
    </div>

    <div class="d-flex gap-1">
      <div class="bg-warning w-15px h-15px">&nbsp;</div>
      <small>Near Expired</small>
    </div>

    <div class="d-flex gap-1">
      <div class="bg-danger w-15px h-15px">&nbsp;</div>
      <small>Expired</small>
    </div>

    <div class="d-flex gap-1">
      <div class="w-15px h-15px" style="background-color: #fcf300">&nbsp;</div>
      <small>Spec not complete</small>
    </div>

    <div class="d-flex gap-1">
      <div class="bg-secondary w-15px h-15px">&nbsp;</div>
      <small>Booked</small>
    </div>

    <div class="d-flex gap-1">
      <div class="w-15px h-15px" style="background-color: #000">&nbsp;</div>
      <small>Blocked</small>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "warehouse-status-legend",
});
</script>
