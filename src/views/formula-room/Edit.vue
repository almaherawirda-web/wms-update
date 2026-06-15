<template>
  <FormulaRoomForm widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import FormulaRoomForm from "@/components/pages/formula-room/FormulaRoomForm.vue";

export default defineComponent({
  name: "formula-room-edit",
  components: {
    FormulaRoomForm,
  },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
