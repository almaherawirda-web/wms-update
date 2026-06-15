<template>
  <ForkliftList widget-classes="mb-5 mb-xl-8"></ForkliftList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ForkliftList from "@/components/pages/forklift/ForkliftList.vue";

export default defineComponent({
  name: "forklift-index",
  components: {
    ForkliftList,
  },
});
</script>
