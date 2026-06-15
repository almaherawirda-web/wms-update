<template>
  <Multiselect
    v-model="list.value"
    :options="list.options"
    :searchable="true"
    :canClear="true"
    :placeholder="placeholder"
    @search-change="onSearch"
  />
</template>
<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import { useFactoryStore } from "@/services/factory/FactoryService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";

export default defineComponent({
  name: "factory-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: { type: String, required: false, default: "" },
    placeholder: { type: String, required: false, default: "Select Factory" },
  },
  emits: ["set-factory-value"],
  setup(props, { emit }) {
    const store = useFactoryStore();
    const list = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const search = ref("");
    const options = ref<Options>({
      page: 1,
      length: 100,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const fetchFactory = () => {
      store
        .fetchFactory(
          {
            q: search.value,
          },
          options.value
        )
        .then((response) => {
          list.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSearch = (query) => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        search.value = query;
      }, 400);
    };

    watch(
      () => list.value.value,
      (val) => {
        emit("set-factory-value", val);
      }
    );

    watch(
      () => props.defaultValue,
      () => {
        list.value.value = props.defaultValue;
      }
    );

    watchEffect(fetchFactory, {});

    return {
      list,
      onSearch,
    };
  },
});
</script>
