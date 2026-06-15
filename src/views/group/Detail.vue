<template>
  <GroupData widget-classes="mb-5 mb-xl-8" :data-id="id" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import GroupData from "@/components/pages/group/GroupData.vue";

export default defineComponent({
  name: "group-detail",
  components: { GroupData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
