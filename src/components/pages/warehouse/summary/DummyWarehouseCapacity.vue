<template>
  <div class="py-4">
    <div class="d-flex gap-2">
      <span class="fw-semibold text-muted fs-7">Capacity usage:</span>
      <span class="text-gray-900 fw-bold me-2">{{ progress }}</span>
    </div>

    <div :class="`bg-${color}`" class="progress h-7px bg-opacity-50 mt-2">
      <div
        :class="`bg-${color}`"
        class="progress-bar"
        role="progressbar"
        :style="`width: ${progress}`"
        aria-valuenow="50"
        aria-valuemin="0"
        aria-valuemax="100"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";

export default defineComponent({
  name: "dummy-warehouse-capacity",
  props: {
    color: String,
    description: String,
    progress: String,
    title: String,
  },
  components: {},
  setup() {
    return {
      getAssetPath,
    };
  },
});
</script>
