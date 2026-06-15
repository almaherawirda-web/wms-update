<template>
  <MaterialFormTypeList widget-classes="mb-5 mb-xl-8"></MaterialFormTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import MaterialFormTypeList from "@/components/pages/material-form-type/MaterialFormTypeList.vue";

export default defineComponent({
  name: "material-form-type-index",
  components: {
    MaterialFormTypeList,
  },
});
</script>
