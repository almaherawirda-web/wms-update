<template>
  <ZoneTypeData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ZoneTypeData from "@/components/pages/zone-type/ZoneTypeData.vue";

export default defineComponent({
  name: "zone-type-detail",
  components: { ZoneTypeData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
