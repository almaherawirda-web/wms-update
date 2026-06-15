<template>
  <ForkliftTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ForkliftTypeData from "@/components/pages/forklift-type/ForkliftTypeData.vue";

export default defineComponent({
  name: "forklift-type-detail",
  components: { ForkliftTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
