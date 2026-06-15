<template>
  <!--begin::Logo-->
  <div class="app-sidebar-logo px-6" id="kt_app_sidebar_logo">
    <!--begin::Logo image-->
    <router-link to="/">
      <img
        v-if="
          layout === 'dark-sidebar' ||
          (themeMode === 'dark' && layout === 'light-sidebar')
        "
        alt="Logo"
        :src="getAssetPath(`media/logos/${logo}`)"
        :class="`h-${logoSize.normal}px`"
        class="app-sidebar-logo-default"
      />
      <img
        v-if="themeMode === 'light' && layout === 'light-sidebar'"
        alt="Logo"
        :src="getAssetPath(`media/logos/${logo}`)"
        :class="`h-${logoSize.normal}px`"
        class="app-sidebar-logo-default"
      />
      <img
        alt="Logo"
        :src="getAssetPath(`media/logos/${logo}`)"
        :class="`h-${logoSize.minimize}px`"
        class="app-sidebar-logo-minimize"
      />
    </router-link>
    <!--end::Logo image-->
    <!--begin::Sidebar toggle-->
    <div
      v-if="sidebarToggleDisplay"
      ref="toggleRef"
      id="kt_app_sidebar_toggle"
      :class="toggleActive"
      class="app-sidebar-toggle btn btn-icon btn-shadow btn-sm btn-color-muted btn-active-color-primary h-30px w-30px position-absolute top-50 start-100 translate-middle rotate"
      data-kt-toggle="true"
      data-kt-toggle-state="active"
      data-kt-toggle-target="body"
      data-kt-toggle-name="app-sidebar-minimize"
    >
      <KTIcon icon-name="black-left-line" icon-class="fs-3 rotate-180 ms-1" />
    </div>
    <!--end::Sidebar toggle-->
  </div>
  <!--end::Logo-->
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { ToggleComponent } from "@/assets/ts/components";
import { getAssetPath } from "@/core/helpers/assets";
import {
  layout,
  sidebarToggleDisplay,
  themeMode,
} from "@/layouts/default-layout/config/helper";
import { useRoute } from "vue-router";
import { useBodyStore } from "@/stores/body";
import { useAuthStore } from "@/stores/auth";

interface IProps {
  sidebarRef: HTMLElement | null;
}

const props = defineProps<IProps>();

const toggleRef = ref<HTMLFormElement | null>(null);

const route = useRoute();
const authStore = useAuthStore();
const toggleActive = ref<string>("");
const bodyStore = useBodyStore();
const logo = ref<string>("wms-logo.png");
let logoSize = {
  normal: 25,
  minimize: 20,
};

watch(
  () => route.name,
  (newRouteName) => {
    if (
      newRouteName === "warehouse-location-index" ||
      newRouteName === "warehouse-location-finished-goods-index" ||
      newRouteName === "warehouse-fresh-milk-index"
    ) {
      toggleActive.value = "active";
      bodyStore.addBodyAttribute({
        qualifiedName: "data-kt-app-sidebar-minimize",
        value: "on",
      });
    } else {
      const routeNameSplit = newRouteName
        ? String(newRouteName).split("-")
        : [];

      if (
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "receiving-input" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "dispatch-input" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` ===
          "palletizer-operation" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "forklift-operation" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "psa-operation" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "sampling-product" ||
        `${routeNameSplit[0]}-${routeNameSplit[1]}` === "isolation-pallet"
      ) {
        toggleActive.value = "active";
        bodyStore.addBodyAttribute({
          qualifiedName: "data-kt-app-sidebar-minimize",
          value: "on",
        });
      } else {
        toggleActive.value = "";
        bodyStore.addBodyAttribute({
          qualifiedName: "data-kt-app-sidebar-minimize",
          value: "off",
        });
      }
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (authStore) {
    const setting = JSON.parse(authStore.getWebSetting() ?? "");
    logo.value = setting.app_logo;
  }

  if (logo.value === "chending-logo.png") {
    logoSize = {
      normal: 100,
      minimize: 25,
    };
  }

  setTimeout(() => {
    const toggleObj = ToggleComponent.getInstance(
      toggleRef.value!
    ) as ToggleComponent | null;

    if (toggleObj === null) {
      return;
    }

    // Add a class to prevent sidebar hover effect after toggle click
    toggleObj.on("kt.toggle.change", function () {
      // Set animation state
      props.sidebarRef?.classList.add("animating");

      // Wait till animation finishes
      setTimeout(function () {
        // Remove animation state
        props.sidebarRef?.classList.remove("animating");
      }, 300);
    });
  }, 1);
});
</script>
