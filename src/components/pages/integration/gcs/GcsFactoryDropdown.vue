<template>
  <Multiselect
    v-model="list.value"
    :options="list.options"
    :searchable="true"
    :canClear="true"
    placeholder="Select Factory"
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
import { useGcsFactoryStore } from "@/services/integration/gcs/GcsFactoryService";

export default defineComponent({
  name: "gcs-factory-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: {
      type: String,
      required: false,
      default: "",
    },
  },
  emits: ["set-gcs-factory-value"],
  setup(props, { emit }) {
    const store = useGcsFactoryStore();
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

    const fetchData = () => {
      store
        .fetchGcsFactory(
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
        emit("set-gcs-factory-value", val);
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
