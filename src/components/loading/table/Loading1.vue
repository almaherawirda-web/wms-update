<template>
  <tr>
    <td :colspan="colspan" class="text-center py-10">
      <span class="spinner-border spinner-border-sm text-primary me-2"></span>
      Loading...
    </td>
  </tr>
</template>
<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "loading-table-1",
  props: {
    colspan: { type: Number, required: true },
  },
});
</script>
