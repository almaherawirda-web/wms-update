<template>
  <!-- Warehouse and PSA -->
  <!-- Later will separate to different component -->
  <ForkliftToDoList
    v-if="myForkliftType === 'warehouse' || myForkliftType === 'psa'"
  />

  <!-- Finished Goods -->
  <ForkliftFinishedGoods v-if="myForkliftType === 'finished_goods'" />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import ForkliftToDoList from "@/components/pages/forklift/ForkliftToDoList.vue";
import errorHandler from "@/services/ErrorService";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import ForkliftFinishedGoods from "@/components/pages/forklift/ForkliftFinishedGoods.vue";

export default defineComponent({
  name: "forklift-operation-dashboard",
  components: { ForkliftFinishedGoods, ForkliftToDoList },
  setup() {
    const forkliftStore = useForkliftStore();
    const myForkliftType = ref<string>("");

    const getMyForklift = () => {
      forkliftStore
        .getMyForklift()
        .then((response) => {
          myForkliftType.value = response.data.data.type;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getMyForklift();
    });

    return {
      myForkliftType,
    };
  },
});
</script>
