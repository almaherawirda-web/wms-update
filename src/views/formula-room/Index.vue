<template>
  <FormulaRoomList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FormulaRoomList from "@/components/pages/formula-room/FormulaRoomList.vue";

export default defineComponent({
  name: "formula-room-index",
  components: {
    FormulaRoomList,
  },
});
</script>
