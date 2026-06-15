<template>
  <FactoryList widget-classes="mb-5 mb-xl-8"></FactoryList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import FactoryList from "@/components/pages/factory/FactoryList.vue";

export default defineComponent({
  name: "factory-index",
  components: {
    FactoryList,
  },
});
</script>
