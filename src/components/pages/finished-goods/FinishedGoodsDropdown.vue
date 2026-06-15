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
import Multiselect from "@vueform/multiselect";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "finished-goods-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: { type: String, required: false, default: "" },
    placeholder: {
      type: String,
      required: false,
      default: "Select Production",
    },
  },
  emits: ["set-finished-goods-value"],
  setup(props, { emit }) {
    const store = useFinishedGoodsStore();
    const list = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const search = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "production_number",
      search: undefined,
      isActive: true,
    });
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const fetchFinishedGoods = () => {
      store
        .fetchFinishedGoods(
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
        emit("set-finished-goods-value", val);
      }
    );

    watch(
      () => props.defaultValue,
      () => {
        list.value.value = props.defaultValue;
      }
    );

    watchEffect(fetchFinishedGoods);

    return {
      list,
      onSearch,
    };
  },
});
</script>
