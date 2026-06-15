<template>
  <FactoryForm widget-classes="mb-5 mb-xl-8" :data-id="id"></FactoryForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import FactoryForm from "@/components/pages/factory/FactoryForm.vue";

export default defineComponent({
  name: "factory-edit",
  components: { FactoryForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
