<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ zoneType.code }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ zoneType.name }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Description</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            zoneType.description
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="zoneType.is_active" class="badge badge-success"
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
          <strong>{{ formattedDate(zoneType.created_at) }}</strong></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong>{{ formattedDate(zoneType.updated_at) }}</strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { useZoneTypeStore } from "@/services/zone-type/ZoneTypeService";
import type { ZoneType } from "@/services/zone-type/type";
import moment from "moment";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "zone-type-data",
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
    const zoneTypeStore = useZoneTypeStore();
    const id = ref(props.dataId);
    const zoneType = ref<ZoneType>({
      code: "",
      name: "",
      description: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    zoneTypeStore
      .detailZoneType(id.value.toString())
      .then((response) => {
        zoneType.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    return {
      zoneType,
      formattedDate,
    };
  },
});
</script>
