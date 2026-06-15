<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ role.name || "-" }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Description</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            role.description || "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span
            class="badge fw-semibold fs-7"
            :class="
              role.is_active ? 'badge-light-success' : 'badge-light-danger'
            "
          >
            {{ role.is_active ? "Active" : "Inactive" }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useRoleStore } from "@/services/role/RoleService";
import type { Role } from "@/services/role/type";

export default defineComponent({
  name: "role-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: { type: String, required: false, default: "" },
  },
  setup(props) {
    const roleStore = useRoleStore();
    const role = ref<Role>({});

    onMounted(() => {
      roleStore
        .detailRole(props.dataId)
        .then((response) => {
          role.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    });

    return { role };
  },
});
</script>
