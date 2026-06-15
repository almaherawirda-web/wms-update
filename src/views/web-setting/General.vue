<template>
  <FormGeneral widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FormGeneral from "@/components/pages/configuration/web-setting/WebSettingFormGeneral.vue";

export default defineComponent({
  name: "web-setting-general",
  components: { FormGeneral },
});
</script>
