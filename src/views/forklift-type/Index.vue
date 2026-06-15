<template>
  <ForkliftTypeList widget-classes="mb-5 mb-xl-8"></ForkliftTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ForkliftTypeList from "@/components/pages/forklift-type/ForkliftTypeList.vue";

export default defineComponent({
  name: "forklift-type-index",
  components: {
    ForkliftTypeList,
  },
});
</script>
