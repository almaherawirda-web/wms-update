<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <span>Coming soon.</span>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "pallet-detail-transaction",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {},
});
</script>
