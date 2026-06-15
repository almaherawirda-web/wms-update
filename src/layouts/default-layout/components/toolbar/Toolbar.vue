<template>
  <!--begin::Toolbar-->
  <div id="kt_app_toolbar" class="app-toolbar py-3 py-lg-6">
    <!--begin::Toolbar container-->
    <div
      id="kt_app_toolbar_container"
      class="app-container d-flex flex-stack"
      :class="{
        'container-fluid': toolbarWidthFluid,
        'container-xxl': !toolbarWidthFluid,
      }"
    >
      <KTPageTitle />

      <!--begin::Tools-->
      <div
        v-if="toolsBtn?.create && isCanAdd"
        class="d-flex align-items-center gap-2 gap-lg-3"
      >
        <RouterLink :to="toolsBtn.create.url" class="btn btn-primary btn-sm">
          <i class="fas fa-plus pb-1"></i> {{ toolsBtn.create.label }}
        </RouterLink>
      </div>

      <div
        v-if="toolsBtn?.back || toolsBtn?.edit"
        class="d-flex align-items-center gap-2 gap-lg-3"
      >
        <RouterLink
          v-if="toolsBtn?.back"
          :to="toolsBtn.back.url"
          class="btn btn-primary btn-sm"
        >
          <i class="fas fa-circle-left pb-1"></i> {{ toolsBtn.back.label }}
        </RouterLink>

        <RouterLink
          v-if="toolsBtn?.edit"
          :to="editUrl"
          class="btn btn-secondary btn-sm"
        >
          <i class="fas fa-pencil pb-1"></i> {{ toolsBtn.edit.label }}
        </RouterLink>
      </div>

      <div
        v-if="toolsBtn?.import"
        class="d-flex align-items-center gap-2 gap-lg-3"
      >
        <RouterLink :to="toolsBtn.import.url" class="btn btn-primary btn-sm">
          <i class="fas fa-upload pb-1"></i> {{ toolsBtn.import.label }}
        </RouterLink>
      </div>
      <!--end::Actions-->
    </div>
    <!--end::Toolbar container-->
  </div>
  <!--end::Toolbar-->
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, ref } from "vue";
import { toolbarWidthFluid } from "@/layouts/default-layout/config/helper";
import KTPageTitle from "@/layouts/default-layout/components/toolbar/PageTitle.vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import type { UserInformation } from "@/services/user-information/type";

interface ToolsBtn {
  create?: {
    url: string;
    label: string;
    roles?: string[];
  };
  back?: {
    url: string;
    label: string;
  };
  edit?: {
    url: string;
    label: string;
  };
  import?: {
    url: string;
    label: string;
  };
}

export default defineComponent({
  name: "layout-toolbar",
  components: {
    KTPageTitle,
  },
  setup() {
    const route = useRoute();
    const isCanAdd = ref<boolean>(true);
    const authStore = useAuthStore();
    const userInformation = ref<UserInformation | null>(null);
    const storedUser = authStore.getUserInformation();

    const toolsBtn = computed<ToolsBtn | undefined>(() => {
      return route.meta.tools as ToolsBtn | undefined;
    });

    const editUrl = computed(() => {
      const tools = route.meta.tools as { edit?: { url: string } };
      if (tools?.edit) {
        const id = route.params.uuid;
        return `${tools.edit.url}/${id}/edit`;
      }

      return "";
    });

    onMounted(() => {
      if (storedUser) {
        userInformation.value = JSON.parse(storedUser);
        const roles = toolsBtn.value?.create?.roles;

        if (roles) {
          if (
            userInformation.value &&
            !roles.includes(String(userInformation.value.role ?? ""))
          ) {
            isCanAdd.value = false;
          }
        }
      }
    });

    return {
      isCanAdd,
      toolbarWidthFluid,
      toolsBtn,
      editUrl,
      userInformation,
    };
  },
});
</script>
