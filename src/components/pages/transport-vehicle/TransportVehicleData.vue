<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ vehicle.name }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Cargo Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            vehicle.cargo_type?.name
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Description</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            vehicle.description ?? "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Capacity Weight (kg)</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(vehicle.capacity_weight_kg ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted"
          >Capacity Volume (m3)</label
        >
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            $numberFormat(vehicle.capacity_volume_m3 ?? 0)
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Axle Config</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            vehicle.axle_config ?? "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="vehicle.is_active" class="badge badge-success"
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
            >{{ $dateFormat(vehicle.created_at) }}
            {{ $timeFormat(vehicle.created_at) }}</strong
          ></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong
            >{{ $dateFormat(vehicle.updated_at) }}
            {{ $timeFormat(vehicle.updated_at) }}</strong
          ></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, type PropType, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useTransportVehicleStore } from "@/services/transport-vehicle/TransportVehicleService";
import type { TransportVehicle } from "@/services/transport-vehicle/type";

export default defineComponent({
  name: "transport-vehicle-data",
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
    const transportVehicleStore = useTransportVehicleStore();
    const id = ref(props.dataId);
    const vehicle = ref<TransportVehicle>({
      uuid: "",
      name: "",
      description: "",
      capacity_weight_kg: 0,
      capacity_volume_m3: 0,
      axle_config: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const getDetail = () => {
      transportVehicleStore
        .detailTransportVehicle(id.value.toString())
        .then((response) => {
          vehicle.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();
    });

    return {
      vehicle,
    };
  },
});
</script>
