<template>
  <GroupForm widget-classes="mb-5 mb-xl-8"></GroupForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import GroupForm from "@/components/pages/group/GroupForm.vue";

export default defineComponent({
  name: "group-add",
  components: {
    GroupForm,
  },
  setup() {},
});
</script>
