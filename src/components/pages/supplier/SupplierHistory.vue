<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">History</div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "supplier-detail-history",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {},
});
</script>
