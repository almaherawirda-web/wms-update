<template>
  <MaterialSpecificationList
    widget-classes="mb-5 mb-xl-8"
  ></MaterialSpecificationList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialSpecificationList from "@/components/pages/material-specification/MaterialSpecificationList.vue";

export default defineComponent({
  name: "material-specification-index",
  components: {
    MaterialSpecificationList,
  },
});
</script>
