<template>
  <div class="card mb-5 mb-xxl-8">
    <div class="card-body pb-0 pt-1">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-3 pt-5">
        <div class="flex-grow-1">
          <div
            class="d-flex justify-content-between align-items-start flex-wrap mb-2"
          >
            <div class="d-flex flex-column">
              <div class="d-flex align-items-center mb-2">
                <a
                  href="#"
                  class="text-gray-800 text-hover-primary fs-2 fw-bold me-1"
                  >{{ forklift.name }}</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="d-flex overflow-auto pt-3">
        <ul
          class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap"
        >
          <li v-for="tab in tabList" v-bind:key="tab.id" class="nav-item">
            <a
              :id="`${tab.id}`"
              href="#"
              class="nav-link text-active-primary me-6 pb-5"
              :class="[activeTab === tab.name ? 'active' : '']"
              @click="activeTab = tab.name"
            >
              {{ tab.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <ForkliftData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="forklift"
  />
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { useRoute } from "vue-router";
import errorHandler from "@/services/ErrorService";
import ForkliftData from "@/components/pages/forklift/ForkliftData.vue";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import type { Forklift } from "@/services/forklift/type";

export default defineComponent({
  name: "forklift-detail",
  components: { ForkliftData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "forklift-detail",
        name: "detail",
        label: "Detail",
      },
    ];

    const forkliftStore = useForkliftStore();
    const forklift = ref<Forklift>({
      name: "",
      operator: "",
      shift: "",
      user: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    function fetchForklift() {
      forkliftStore
        .detailForklift(id.toString())
        .then((response) => {
          forklift.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    watchEffect(fetchForklift);

    function updatePayloads() {
      fetchForklift();
    }

    return {
      id,
      activeTab,
      tabList,
      forklift,
      updatePayloads,
    };
  },
});
</script>
