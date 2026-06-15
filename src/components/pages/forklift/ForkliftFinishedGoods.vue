<template>
  <div class="g-5 g-xl-10 mb-5 mb-xl-10">
    <div class="row mb-5">
      <div class="col-6 d-flex flex-column">
        <button
          class="btn py-5"
          :class="[activeTab === 'task-list' ? 'btn-primary' : 'btn-secondary']"
          @click="activeTab = 'task-list'"
        >
          <KTIcon icon-name="tablet-text-down" class="fs-2tx" /> Task List
        </button>
      </div>

      <div class="col-6 d-flex flex-column">
        <button
          class="btn py-5"
          :class="[activeTab === 'my-task' ? 'btn-primary' : 'btn-secondary']"
          @click="activeTab = 'my-task'"
        >
          <KTIcon icon-name="element-1" class="fs-2tx" /> My Task
        </button>
      </div>
    </div>

    <ForkliftFinishedGoodsTaskList
      v-if="activeTab === 'task-list'"
      @on-select-task="onSelectTask"
    />

    <ForkliftFinishedGoodsMyTask v-if="activeTab === 'my-task'" />
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ForkliftFinishedGoodsTaskList from "@/components/pages/forklift/ForkliftFinishedGoodsTaskList.vue";
import ForkliftFinishedGoodsMyTask from "@/components/pages/forklift/ForkliftFinishedGoodsMyTask.vue";

export default defineComponent({
  name: "forklift-finished-goods",
  components: {
    ForkliftFinishedGoodsMyTask,
    ForkliftFinishedGoodsTaskList,
    KTIcon,
  },
  setup() {
    const activeTab = ref<string>("task-list");

    const onSelectTask = (value) => {
      activeTab.value = value;
    };

    return {
      activeTab,
      onSelectTask,
    };
  },
});
</script>
