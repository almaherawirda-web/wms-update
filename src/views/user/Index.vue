<template>
  <UserList widget-classes="mb-5 mb-xl-8" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import UserList from "@/components/pages/user/UserList.vue";

export default defineComponent({
  name: "user-index",
  components: {
    UserList,
  },
});
</script>
