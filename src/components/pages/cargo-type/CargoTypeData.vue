<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ cargoType.name }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="cargoType.is_active" class="badge badge-success"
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
          <strong
            >{{ $dateFormat(cargoType.created_at) }}
            {{ $timeFormat(cargoType.created_at) }}</strong
          ></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong
            >{{ $dateFormat(cargoType.updated_at) }}
            {{ $timeFormat(cargoType.updated_at) }}</strong
          ></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, type PropType, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useCargoTypeStore } from "@/services/cargo-type/CargoTypeService";
import type { CargoType } from "@/services/cargo-type/type";

export default defineComponent({
  name: "cargo-type-data",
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
    const cargoTypeStore = useCargoTypeStore();
    const id = ref(props.dataId);
    const cargoType = ref<CargoType>({
      name: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const getDetail = () => {
      cargoTypeStore
        .detailCargoType(id.value.toString())
        .then((response) => {
          cargoType.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();
    });

    return {
      cargoType,
    };
  },
});
</script>
