<template>
  <UomData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import UomData from "@/components/pages/uom/UomData.vue";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "uom-detail",
  components: { UomData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
