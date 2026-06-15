<template>
  <GroupList widget-classes="mb-5 mb-xl-8"></GroupList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import GroupList from "@/components/pages/group/GroupList.vue";

export default defineComponent({
  name: "group-index",
  components: {
    GroupList,
  },
});
</script>
