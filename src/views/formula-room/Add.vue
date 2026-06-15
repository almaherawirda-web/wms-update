<template>
  <FormulaRoomForm widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FormulaRoomForm from "@/components/pages/formula-room/FormulaRoomForm.vue";

export default defineComponent({
  name: "formula-room-add",
  components: {
    FormulaRoomForm,
  },
  setup() {},
});
</script>
