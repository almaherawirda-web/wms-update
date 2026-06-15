<template>
  <FinishedGoodsImport />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import FinishedGoodsImport from "@/components/pages/finished-goods/FinishedGoodsImport.vue";

export default defineComponent({
  name: "finished-goods-add",
  components: { FinishedGoodsImport },
  setup() {
    return {};
  },
});
</script>
