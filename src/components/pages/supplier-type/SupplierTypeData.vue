<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            supplierType.name
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="supplierType.is_active" class="badge badge-success"
            >Active</span
          >
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong>{{ formattedDate(supplierType.created_at) }}</strong></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong>{{ formattedDate(supplierType.updated_at) }}</strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { useSupplierTypeStore } from "@/services/supplier-type/SupplierTypeService";
import type { SupplierType } from "@/services/supplier-type/type";
import moment from "moment";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "supplier-type-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const supplierTypeStore = useSupplierTypeStore();
    const id = ref(props.dataId);
    const supplierType = ref<SupplierType>({
      name: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    supplierTypeStore
      .detailSupplierType(id.value.toString())
      .then((response) => {
        supplierType.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    return {
      supplierType,
      formattedDate,
    };
  },
});
</script>
