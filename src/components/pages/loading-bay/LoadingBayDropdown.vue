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
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import { useLoadingBayStore } from "@/services/loading-bay/LoadingBayService";

export default defineComponent({
  name: "loading-bay-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: { type: String, required: false, default: "" },
    vehicle: { type: String, required: false, default: "" },
    factory: { type: String, required: false, default: "" },
    placeholder: { type: String, required: false, default: "Select Area" },
  },
  emits: ["set-loading-bay-value"],
  setup(props, { emit }) {
    const store = useLoadingBayStore();
    const list = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const search = ref<string>("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const fetchData = () => {
      store
        .fetchLoadingBay(
          {
            q: search.value,
            vehicle: props.vehicle ?? "",
            factory: props.factory ?? "",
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
        emit("set-loading-bay-value", val);
      }
    );

    watch(
      () => props.defaultValue,
      () => {
        list.value.value = props.defaultValue;
      }
    );

    watchEffect(fetchData);

    return {
      list,
      onSearch,
    };
  },
});
</script>
