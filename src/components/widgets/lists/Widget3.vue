<template>
  <!--begin::List Widget 3-->
  <div class="card" :class="widgetClasses">
    <!--begin::Header-->
    <div class="card-header border-0">
      <h3 class="card-title fw-bold text-gray-900">Todo</h3>

      <div class="card-toolbar">
        <!--begin::Menu-->
        <button
          type="button"
          class="btn btn-sm btn-icon btn-color-primary btn-active-light-primary"
          data-kt-menu-trigger="click"
          data-kt-menu-placement="bottom-end"
          data-kt-menu-flip="top-end"
        >
          <KTIcon icon-name="category" icon-class="fs-2" />
        </button>
        <Dropdown2></Dropdown2>
        <!--end::Menu-->
      </div>
    </div>
    <!--end::Header-->

    <!--begin::Body-->
    <div class="card-body pt-2">
      <template v-for="(item, index) in list" :key="index">
        <!--begin::Item-->
        <div
          :class="{ 'mb-8': list.length - 1 !== index }"
          class="d-flex align-items-center"
        >
          <!--begin::Bullet-->
          <span
            class="bullet bullet-vertical h-40px me-5"
            :class="`bg-${item.color}`"
          ></span>
          <!--end::Bullet-->

          <!--begin::Description-->
          <div class="flex-grow-1">
            <a href="#" class="text-gray-800 text-hover-primary fw-bold fs-6">{{
              item.title
            }}</a>

            <span class="text-muted fw-semibold d-block">{{ item.text }}</span>
          </div>
          <!--end::Description-->

          <span class="badge fs-8 fw-bold" :class="`badge-light-${item.color}`"
            >New</span
          >
        </div>
        <!--end:Item-->
      </template>
    </div>
    <!--end::Body-->
  </div>
  <!--end:List Widget 3-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import Dropdown2 from "@/components/dropdown/Dropdown2.vue";

export default defineComponent({
  name: "kt-widget-3",
  components: {
    Dropdown2,
  },
  props: {
    widgetClasses: String,
  },
  setup() {
    const list = ref([
      {
        color: "danger",
        title: "[QC-001] Koreksi Data Inspection Batch#A2401",
        text: "2025-06-01 11:30",
      },
      {
        color: "warning",
        title: "[QC-003] Validasi Ulang Test Results",
        text: "2025-06-01 09:30",
      },
      {
        color: "danger",
        title: "[RCV-001] Unlock PO Data - PO#24-0156",
        text: "2025-05-30 14:10",
      },
      {
        color: "primary",
        title: "[INV-001] Stock Adjustment Approval",
        text: "2025-05-30 12:30",
      },
    ]);

    return {
      list,
      getAssetPath,
    };
  },
});
</script>
