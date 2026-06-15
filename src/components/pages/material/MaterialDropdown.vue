<template>
  <Multiselect
    v-model="materialList.value"
    :options="materialList.options"
    :searchable="true"
    :canClear="true"
    placeholder="Select Material"
    @search-change="onSearchMaterial"
  ></Multiselect>
</template>
<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";

export default defineComponent({
  name: "material-dropdown",
  components: { Multiselect },
  props: {
    category: {
      type: String,
      required: false,
      default: "all",
    },
  },
  emits: ["set-material-value"],
  setup(props, { emit }) {
    const materialStore = useMaterialStore();
    const materialList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const materialSearch = ref("");
    const materialOptions = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });

    const fetchMaterial = () => {
      materialStore
        .fetchMaterial(
          {
            q: materialSearch.value,
            category: props.category,
          },
          materialOptions.value
        )
        .then((response) => {
          materialList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSearchMaterial = (query) => {
      materialSearch.value = query;
    };

    watch(
      () => materialList.value.value,
      (val) => {
        emit("set-material-value", val);
      }
    );

    watchEffect(fetchMaterial);

    return {
      materialList,
      onSearchMaterial,
    };
  },
});
</script>
