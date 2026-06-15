<template>
  <MaterialTypeList widget-classes="mb-5 mb-xl-8"></MaterialTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialTypeList from "@/components/pages/material-type/MaterialTypeList.vue";

export default defineComponent({
  name: "material-type-index",
  components: {
    MaterialTypeList,
  },
});
</script>
