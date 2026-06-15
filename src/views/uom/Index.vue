<template>
  <UomList widget-classes="mb-5 mb-xl-8"></UomList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import UomList from "@/components/pages/uom/UomList.vue";

export default defineComponent({
  name: "uom-index",
  components: {
    UomList,
  },
});
</script>
