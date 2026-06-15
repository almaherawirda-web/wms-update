<template>
  <GroupForm widget-classes="mb-5 mb-xl-8" :data-id="id"></GroupForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import GroupForm from "@/components/pages/group/GroupForm.vue";

export default defineComponent({
  name: "group-edit",
  components: { GroupForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
