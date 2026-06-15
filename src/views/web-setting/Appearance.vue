<template>
  <FormAppearance widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FormAppearance from "@/components/pages/configuration/web-setting/WebSettingFormAppearance.vue";

export default defineComponent({
  name: "web-setting-appearance",
  components: { FormAppearance },
});
</script>
