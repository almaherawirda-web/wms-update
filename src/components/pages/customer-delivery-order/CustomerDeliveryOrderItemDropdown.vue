<template>
  <Multiselect
    v-model="list.value"
    :options="list.options"
    :searchable="true"
    :canClear="true"
    placeholder="Select Location"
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
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";

export default defineComponent({
  name: "customer-delivery-order-item-dropdown",
  components: { Multiselect },
  props: {
    defaultValue: {
      type: String,
      required: false,
      default: "",
    },
    customerDeliveryOrderUuid: {
      type: String,
      required: true,
    },
  },
  emits: ["set-customer-delivery-order-item-value"],
  setup(props, { emit }) {
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const list = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const search = ref<string>("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "location",
      search: undefined,
      isActive: true,
    });

    const fetchData = () => {
      if (props.customerDeliveryOrderUuid) {
        customerDeliveryOrderStore
          .fetchOrderItem(
            {
              q: search.value,
            },
            options.value,
            props.customerDeliveryOrderUuid ?? ""
          )
          .then((response) => {
            list.value.options = DropdownList(response.data.data.records);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onSearch = (query) => {
      search.value = query;
    };

    watch(
      () => list.value.value,
      (val) => {
        emit("set-customer-delivery-order-item-value", val);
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
