<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-body p-9">
      <div class="row">
        <div class="col-12 d-flex gap-2 mb-5">
          <template v-for="(item, index) in warehouses" :key="index">
            <button
              class="btn d-flex align-items-center gap-2"
              :class="[
                selectedTab === `tab-${index}`
                  ? 'btn-light-primary'
                  : 'btn-light',
              ]"
              @click="selectedTab = `tab-${index}`"
            >
              <KTIcon icon-name="home-1" class="fs-3" />
              <span class="fs-5">{{ item.name }}</span>
            </button>
          </template>
        </div>

        <div class="col-12">
          <DummyFloorFour v-if="selectedTab === `tab-0`" />

          <DummyFloorFive v-if="selectedTab === `tab-1`" />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import DummyFloorFive from "@/components/pages/warehouse/summary/DummyFloorFive.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import DummyFloorFour from "@/components/pages/warehouse/summary/DummyFloorFour.vue";

export default defineComponent({
  name: "prod-production-area",
  components: { DummyFloorFour, KTIcon, DummyFloorFive },
  setup() {
    const warehouses = [
      { id: 1, name: "Production Area - Floor 4" },
      { id: 2, name: "Production Area - Floor 5" },
    ];

    const selectedTab = ref<string>("tab-0");

    return {
      warehouses,
      selectedTab,
    };
  },
});
</script>
