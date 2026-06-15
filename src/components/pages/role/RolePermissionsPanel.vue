<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6">
      <div class="card-title">
        <h3 class="fw-bold">Permissions</h3>
      </div>
      <div class="card-toolbar">
        <div class="input-group w-250px">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control border-end-0"
            placeholder="Search permission"
          />
          <span class="input-group-text bg-transparent">
            <i class="fas fa-search fs-4"></i>
          </span>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <div v-if="loading" class="text-center py-10">
        <span class="spinner-border text-primary"></span>
      </div>

      <template v-else>
        <div
          v-if="filteredPermissions.length === 0"
          class="text-center text-muted py-6"
        >
          No permissions found.
        </div>

        <div
          v-for="permission in filteredPermissions"
          :key="permission.id"
          class="d-flex align-items-center py-3 border-bottom"
        >
          <div class="form-check form-check-custom form-check-solid me-4">
            <input
              class="form-check-input"
              type="checkbox"
              :id="`perm-${permission.id}`"
              :checked="isAssigned(permission.name)"
              :disabled="!!saving[permission.id]"
              @change="
                onToggle(
                  permission,
                  ($event.target as HTMLInputElement).checked
                )
              "
            />
          </div>
          <label
            :for="`perm-${permission.id}`"
            class="form-check-label fw-semibold text-gray-800 cursor-pointer flex-grow-1"
          >
            {{ permission.name }}
          </label>
          <span
            v-if="saving[permission.id]"
            class="spinner-border spinner-border-sm text-primary ms-3"
          ></span>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, ref } from "vue";
import { useRoleStore } from "@/services/role/RoleService";
import { usePermissionStore } from "@/services/permission/PermissionService";
import { useRolePermissionStore } from "@/services/role-permission/RolePermissionService";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";

interface PermissionItem {
  id: string | number;
  name: string;
}

export default defineComponent({
  name: "role-permissions-panel",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    roleUuid: { type: String, required: true },
  },
  setup(props) {
    const roleStore = useRoleStore();
    const permissionStore = usePermissionStore();
    const rpStore = useRolePermissionStore();

    const loading = ref(true);
    const roleName = ref("");
    const allPermissions = ref<PermissionItem[]>([]);
    const assignedNames = ref<Set<string>>(new Set());
    const saving = ref<Record<string | number, boolean>>({});
    const searchQuery = ref("");

    const filteredPermissions = computed(() =>
      searchQuery.value
        ? allPermissions.value.filter((p) =>
            p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
          )
        : allPermissions.value
    );

    const isAssigned = (name: string) => assignedNames.value.has(name);

    const loadData = async () => {
      loading.value = true;
      try {
        const [roleRes, permRes, rpRes] = await Promise.all([
          roleStore.detailRole(props.roleUuid),
          permissionStore.fetchPermission(
            { q: "" },
            {
              page: 1,
              length: 1000,
              sort: "asc",
              sortColumn: "name",
              search: undefined,
            }
          ),
          rpStore.fetchRolePermission(
            { q: "" },
            {
              page: 1,
              length: 1000,
              sort: "asc",
              sortColumn: "permission_id",
              search: undefined,
            }
          ),
        ]);

        roleName.value = roleRes.data.data.name ?? "";
        allPermissions.value = permRes.data.data.records;

        const records: { role: string; permission: string }[] =
          rpRes.data.data.records;
        assignedNames.value = new Set(
          records
            .filter((r) => r.role === roleName.value)
            .map((r) => r.permission)
        );
      } catch (error: any) {
        errorHandler(error.response?.data?.message);
      } finally {
        loading.value = false;
      }
    };

    const onToggle = async (permission: PermissionItem, checked: boolean) => {
      saving.value[permission.id] = true;
      try {
        if (checked) {
          await rpStore.addRolePermission({
            role_uuid: props.roleUuid,
            permission_uuid: String(permission.id),
          });
          assignedNames.value = new Set([
            ...assignedNames.value,
            permission.name,
          ]);
          push.success(`"${permission.name}" has been assigned.`);
        } else {
          await rpStore.deleteRolePermission(props.roleUuid, permission.id);
          const updated = new Set(assignedNames.value);
          updated.delete(permission.name);
          assignedNames.value = updated;
          push.success(`"${permission.name}" has been removed.`);
        }
      } catch (error: any) {
        errorHandler(error.response?.data?.message);
      } finally {
        delete saving.value[permission.id];
      }
    };

    onMounted(loadData);

    return {
      loading,
      allPermissions,
      filteredPermissions,
      assignedNames,
      saving,
      searchQuery,
      isAssigned,
      onToggle,
    };
  },
});
</script>
