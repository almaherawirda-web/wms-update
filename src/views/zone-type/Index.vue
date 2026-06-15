<template>
  <ZoneTypeList widget-classes="mb-5 mb-xl-8"></ZoneTypeList>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ZoneTypeList from "@/components/pages/zone-type/ZoneTypeList.vue";

export default defineComponent({
  name: "zone-type-index",
  components: {
    ZoneTypeList,
  },
});
</script>
