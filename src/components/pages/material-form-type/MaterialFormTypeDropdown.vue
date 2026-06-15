<template>
  <Multiselect
    v-model="list.value"
    :options="list.options"
    :searchable="true"
    :canClear="true"
    placeholder="Select Form Type"
    @search-change="onSearch"
  ></Multiselect>
</template>
<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import { useMaterialFormTypeStore } from "@/services/material-form-type/MaterialFormTypeService";

export default defineComponent({
  name: "material-form-type-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: {
      type: String,
      required: false,
      default: "",
    },
  },
  emits: ["set-material-form-type-value"],
  setup(props, { emit }) {
    const materialFormTypeStore = useMaterialFormTypeStore();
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

    const fetchData = () => {
      materialFormTypeStore
        .fetchMaterialFormType(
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
      search.value = query;
    };

    watch(
      () => list.value.value,
      (val) => {
        emit("set-material-form-type-value", val);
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
