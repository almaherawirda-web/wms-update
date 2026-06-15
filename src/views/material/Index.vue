<template>
  <MaterialList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialList from "@/components/pages/material/MaterialList.vue";

export default defineComponent({
  name: "material-index",
  components: {
    MaterialList,
  },
});
</script>
