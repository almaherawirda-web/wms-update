<template>
  <ForkliftForm widget-classes="mb-5 mb-xl-8" :data-id="id"></ForkliftForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ForkliftForm from "@/components/pages/forklift/ForkliftForm.vue";

export default defineComponent({
  name: "forklift-edit",
  components: {
    ForkliftForm,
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
