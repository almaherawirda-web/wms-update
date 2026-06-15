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
import { defineComponent, nextTick, ref, watch, watchEffect } from "vue";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import Multiselect from "@vueform/multiselect";
import { useTransportVehicleStore } from "@/services/transport-vehicle/TransportVehicleService";

export default defineComponent({
  name: "transport-vehicle-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: { type: String, required: false, default: "" },
    placeholder: { type: String, required: false, default: "Select Type" },
    emitLabel: { type: Boolean, required: false, default: false },
    vendorMode: { type: Boolean, default: false, required: false },
  },
  emits: ["set-transport-vehicle-value"],
  setup(props, { emit }) {
    const store = useTransportVehicleStore();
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
      const action = props.vendorMode
        ? store.openFetchTransportVehicle({ q: search.value }, options.value)
        : store.fetchTransportVehicle({ q: search.value }, options.value);

      action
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

    let isSettingFromProp = false;

    watch(
      () => list.value.value,
      (val) => {
        if (isSettingFromProp) return;
        if (props.emitLabel) {
          if (list.value.options) {
            const option = list.value.options.find((opt) => opt.value === val);
            emit("set-transport-vehicle-value", option?.label ?? "");
          }
        } else {
          emit("set-transport-vehicle-value", val);
        }
      }
    );

    watch(
      () => props.defaultValue,
      async (newVal) => {
        isSettingFromProp = true;
        if (props.emitLabel) {
          if (list.value.options) {
            const option = list.value.options.find(
              (opt) => opt.label === newVal || opt.value === newVal
            );
            if (option) list.value.value = option.value;
          }
        } else {
          list.value.value = newVal;
        }
        await nextTick();
        isSettingFromProp = false;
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
