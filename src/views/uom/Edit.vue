<template>
  <UomForm widget-classes="mb-5 mb-xl-8" :data-id="id"></UomForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import UomForm from "@/components/pages/uom/UomForm.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "uom-edit",
  components: { UomForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
