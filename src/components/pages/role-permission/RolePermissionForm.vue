<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <!-- Role -->
      <div class="row mb-6">
        <label class="col-lg-4 col-form-label required fw-semibold fs-6"
          >Role</label
        >
        <div class="col-lg-8 fv-row">
          <RoleDropdown
            :default-value="form.role_uuid"
            @set-role-value="form.role_uuid = $event"
          />
          <div
            v-if="errors.role_uuid"
            class="fv-plugins-message-container mt-1"
          >
            <div class="fv-help-block">{{ errors.role_uuid }}</div>
          </div>
        </div>
      </div>

      <!-- Permission -->
      <div class="row mb-6">
        <label class="col-lg-4 col-form-label required fw-semibold fs-6"
          >Permission</label
        >
        <div class="col-lg-8 fv-row">
          <PermissionDropdown
            :default-value="form.permission_uuid"
            @set-permission-value="form.permission_uuid = $event"
          />
          <div
            v-if="errors.permission_uuid"
            class="fv-plugins-message-container mt-1"
          >
            <div class="fv-help-block">{{ errors.permission_uuid }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="card-footer d-flex justify-content-end py-3 px-9">
      <a
        class="btn btn-light btn-active-light-primary me-2"
        @click="router.go(-1)"
      >
        Cancel
      </a>
      <button class="btn btn-primary" @click="submitForm" ref="submitBtn">
        <span class="indicator-label">Save</span>
        <span class="indicator-progress">
          Please wait...
          <span
            class="spinner-border spinner-border-sm align-middle ms-2"
          ></span>
        </span>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from "vue";
import { useRolePermissionStore } from "@/services/role-permission/RolePermissionService";
import type { RolePermissionForm } from "@/services/role-permission/type";
import RoleDropdown from "@/components/pages/role/RoleDropdown.vue";
import PermissionDropdown from "@/components/pages/permission/PermissionDropdown.vue";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "role-permission-form",
  components: { RoleDropdown, PermissionDropdown },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const router = useRouter();
    const store = useRolePermissionStore();
    const submitBtn = ref<HTMLElement | null>(null);

    const form = reactive<RolePermissionForm>({
      role_uuid: "",
      permission_uuid: "",
    });

    const errors = reactive({
      role_uuid: "",
      permission_uuid: "",
    });

    const validate = (): boolean => {
      errors.role_uuid = form.role_uuid ? "" : "Role is required.";
      errors.permission_uuid = form.permission_uuid
        ? ""
        : "Permission is required.";
      return !errors.role_uuid && !errors.permission_uuid;
    };

    const submitForm = () => {
      if (!validate()) return;

      submitBtn.value?.setAttribute("data-kt-indicator", "on");

      store
        .addRolePermission({ ...form })
        .then(() => {
          push.success("New Role Permission has been added.");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          submitBtn.value?.removeAttribute("data-kt-indicator");
        });
    };

    return { router, form, errors, submitBtn, submitForm };
  },
});
</script>
