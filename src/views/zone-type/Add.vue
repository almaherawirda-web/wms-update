<template>
  <ZoneTypeForm widget-classes="mb-5 mb-xl-8"></ZoneTypeForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ZoneTypeForm from "@/components/pages/zone-type/ZoneTypeForm.vue";

export default defineComponent({
  name: "zone-type-add",
  components: {
    ZoneTypeForm,
  },
  setup() {},
});
</script>
