<template>
  <!--begin::Menu-->
  <div
    class="menu menu-sub menu-sub-dropdown menu-column w-350px w-lg-375px"
    data-kt-menu="true"
  >
    <div class="scroll-y mh-325px my-5 px-8">
      <template v-for="(item, index) in data1" :key="index">
        <!--begin::Item-->
        <div class="d-flex flex-stack py-4">
          <!--begin::Section-->
          <div class="d-flex align-items-center">
            <!--begin::Symbol-->
            <div class="symbol symbol-35px me-4">
              <span :class="`bg-light-${item.state}`" class="symbol-label">
                <KTIcon
                  :icon-name="item.icon"
                  :icon-class="`text-${item.state}`"
                />
              </span>
            </div>
            <!--end::Symbol-->

            <!--begin::Title-->
            <div class="mb-0 me-2">
              <a
                href="#"
                class="fs-6 text-gray-800 text-hover-primary fw-bold"
                >{{ item.title }}</a
              >
              <div class="text-gray-500 fs-7">
                {{ item.description }}
              </div>
            </div>
            <!--end::Title-->
          </div>
          <!--end::Section-->

          <!--begin::Label-->
          <span class="badge badge-light fs-8">{{ item.time }}</span>
          <!--end::Label-->
        </div>
        <!--end::Item-->
      </template>
    </div>
    <div class="d-flex flex-column text-center p-5">View All</div>
  </div>
  <!--end::Menu-->
</template>

<script lang="ts">
import { getAssetPath, getIllustrationsPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";

export default defineComponent({
  name: "notifications-menu",
  components: {},
  setup() {
    const data1 = [
      {
        title: "RM-02-20250204-001",
        description: "Receiving Transaction",
        time: "1 hr",
        icon: "technology-2",
        state: "primary",
      },
      {
        title: "RM-02-20250204-001",
        description: "Receiving Transaction",
        time: "1 hr",
        icon: "technology-2",
        state: "danger",
      },
      {
        title: "RM-03-20241126-001",
        description: "Receiving Transaction",
        time: "1 hr",
        icon: "technology-2",
        state: "danger",
      },
      {
        title: "RM-03-20241231-001",
        description: "Receiving Transaction",
        time: "1 hr",
        icon: "technology-2",
        state: "warning",
      },
    ];

    return {
      data1,
      getIllustrationsPath,
      getAssetPath,
    };
  },
});
</script>
