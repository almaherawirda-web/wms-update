<template>
  <ZoneTypeForm widget-classes="mb-5 mb-xl-8" :data-id="id"></ZoneTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import ZoneTypeForm from "@/components/pages/zone-type/ZoneTypeForm.vue";

export default defineComponent({
  name: "zone-type-edit",
  components: { ZoneTypeForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
