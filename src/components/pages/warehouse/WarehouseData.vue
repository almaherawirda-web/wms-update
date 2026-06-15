<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Factory</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{
              typeof payloads.factory === "object"
                ? payloads.factory?.name
                : "-"
            }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Factory Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.code }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Type</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ typeof payloads.type === "object" ? payloads.type?.name : "-" }}
          </span>
        </div>
      </div>

      <div v-if="!payloads.is_use_pallet" class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Capacity</label>
        <div class="col-lg-8">
          <div class="d-flex align-items-center gap-3">
            <template v-if="isEditMode">
              <input
                type="number"
                class="form-control form-control-sm w-100px"
                v-model="capacity"
              />
              <button
                type="button"
                class="btn btn-secondary btn-icon btn-sm"
                @click="isEditMode = !isEditMode"
              >
                <KTIcon icon-name="cross" icon-class="fs-1" />
              </button>
              <button
                type="button"
                class="btn btn-primary btn-icon btn-sm"
                @click="onUpdate"
              >
                <KTIcon icon-name="check" icon-class="fs-1" />
              </button>
            </template>
            <template v-else>
              <span class="fw-bold fs-6 text-gray-900">
                {{ $numberFormat(Number(payloads.capacity) ?? 0) }} kg
              </span>
              <KTIcon
                icon-name="message-edit"
                icon-class="fs-2 mt-2"
                role="button"
                @click="isEditMode = !isEditMode"
              />
            </template>
          </div>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Grade</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{
              typeof payloads.grade === "object" ? payloads.grade?.name : "-"
            }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Contact Person</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.contact_person ?? "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Contact Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ payloads.contact_number ?? "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="payloads.is_active" class="badge badge-success">
            Active
          </span>
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong
            >{{ $dateFormat(payloads.created_at) }}
            {{ $timeFormat(payloads.created_at) }}</strong
          ></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong
            >{{ $dateFormat(payloads.updated_at) }}
            {{ $timeFormat(payloads.updated_at) }}</strong
          ></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { Warehouse } from "@/services/warehouse/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { push } from "notivue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "warehouse-data",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  emits: ["update:payloads"],
  setup(props, { emit }) {
    const warehouseStore = useWarehouseStore();
    const isEditMode = ref<Boolean>(false);
    const capacity = ref<number>(0);

    const onUpdate = () => {
      if (capacity.value < 1) {
        push.error("Please fill capacity!");
        return;
      }

      warehouseStore
        .updateCapacityWarehouse(String(props.payloads.uuid), capacity.value)
        .then((response) => {
          push.success(response.data?.message);

          isEditMode.value = false;
          capacity.value = 0;

          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => isEditMode.value,
      (val) => {
        if (!val) {
          capacity.value = 0;
        }
      },
      { immediate: true }
    );

    return {
      isEditMode,
      capacity,
      onUpdate,
    };
  },
});
</script>
