<template>
  <Multiselect
    v-model="list.value"
    :options="list.options"
    :searchable="true"
    :canClear="true"
    placeholder="Select Permission"
    @search-change="onSearch"
  />
</template>

<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import { usePermissionStore } from "@/services/permission/PermissionService";

export default defineComponent({
  name: "permission-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: { type: String, required: false, default: "" },
  },
  emits: ["set-permission-value"],
  setup(props, { emit }) {
    const permissionStore = usePermissionStore();
    const list = ref<DropdownListType>({ value: "", options: [] });
    const search = ref<string>("");
    const options = ref<Options>({
      page: 1,
      length: 100,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const fetchData = () => {
      permissionStore
        .fetchPermission({ q: search.value }, options.value)
        .then((response) => {
          list.value.options = response.data.data.records.map(
            (p: { id: string; name: string }) => ({
              value: p.id,
              label: p.name,
            })
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSearch = (query: string) => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        search.value = query;
      }, 400);
    };

    watch(
      () => list.value.value,
      (val) => {
        emit("set-permission-value", val);
      }
    );
    watch(
      () => props.defaultValue,
      () => {
        list.value.value = props.defaultValue;
      }
    );

    watchEffect(fetchData);

    return { list, onSearch };
  },
});
</script>
