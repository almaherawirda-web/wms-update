<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            permission.name || "-"
          }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { usePermissionStore } from "@/services/permission/PermissionService";
import type { Permission } from "@/services/permission/type";

export default defineComponent({
  name: "permission-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: { type: String, required: false, default: "" },
  },
  setup(props) {
    const permissionStore = usePermissionStore();
    const permission = ref<Permission>({});

    onMounted(() => {
      permissionStore
        .detailPermission(props.dataId)
        .then((response) => {
          permission.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    });

    return { permission };
  },
});
</script>
