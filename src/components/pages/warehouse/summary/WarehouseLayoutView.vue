<template>
  <div class="row mb-5">
    <!-- Canvas -->
    <div class="col-10">
      <div class="card">
        <div class="card-body p-0">
          <div
            class="table-responsive"
            style="min-height: 200px; overflow: auto"
          >
            <template v-if="layout">
              <WarehouseLayoutBase
                :layout="layout"
                :is-show-rack-label="isShowRackLabel"
                :zone-colors="zoneColors"
                @selected-cell="onSelectedCell"
                @selected-area="onSelectedCell"
              />
            </template>
            <div
              v-else
              class="d-flex align-items-center justify-content-center p-9 text-muted"
            >
              <span
                v-if="isLoading"
                class="spinner-border text-primary me-2"
              ></span>
              <span>{{
                isLoading
                  ? "Loading layout..."
                  : "No layout configured for this warehouse."
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sidebar -->
    <div class="col-2">
      <!-- Rack Label toggle -->
      <div class="card mb-3">
        <div class="card-body py-4">
          <div class="d-flex justify-content-between align-items-center">
            <span class="form-check-label fw-semibold text-gray-500 fs-8">
              Rack Label
            </span>
            <label
              class="form-check form-switch form-check-custom form-check-solid"
            >
              <input
                class="form-check-input"
                type="checkbox"
                v-model="isShowRackLabel"
              />
            </label>
          </div>
        </div>
      </div>

      <!-- Selected location -->
      <div class="card mb-3">
        <div class="card-header min-h-40px">
          <div class="card-title fs-7">
            <span>Location</span>
          </div>
        </div>
        <div class="card-body p-5">
          <span
            class="bg-light-primary d-flex rounded py-2 px-3 justify-content-center fs-4 fw-bold"
          >
            {{ selectedLocation?.label ?? "-" }}
          </span>

          <div v-if="selectedLocation?.type === 'rack-slot'" class="pt-2">
            <div class="text-center mb-2">
              <small class="text-muted">
                Zone: {{ selectedLocation.zone }} | Level:
                {{ selectedLocation.level }} | Depth:
                {{ selectedLocation.depth }}
              </small>
            </div>
          </div>
        </div>
      </div>

      <!-- Zone stats -->
      <div class="card">
        <div class="card-header min-h-40px">
          <div class="card-title fs-7">
            <span>Zone Stats</span>
          </div>
          <div class="card-toolbar">
            <button
              type="button"
              class="btn btn-icon btn-sm btn-light"
              @click="loadStats"
              :disabled="isLoadingStats"
              title="Refresh"
            >
              <i
                class="fas fa-sync-alt fs-8"
                :class="{ 'fa-spin': isLoadingStats }"
              ></i>
            </button>
          </div>
        </div>
        <div class="card-body p-3">
          <div v-if="isLoadingStats" class="text-center py-3">
            <span class="spinner-border spinner-border-sm text-primary"></span>
          </div>

          <div
            v-else-if="locationStats.length === 0"
            class="text-center text-muted fs-8 py-2"
          >
            No stats
          </div>

          <div
            v-else
            v-for="stat in locationStats"
            :key="stat.zone_key"
            class="d-flex flex-column mb-3 pb-2"
          >
            <div class="d-flex align-items-center gap-2 mb-1">
              <span
                v-if="zoneColors[stat.zone_key]"
                class="rounded-circle d-inline-block"
                style="width: 10px; height: 10px; flex-shrink: 0"
                :style="{ backgroundColor: zoneColors[stat.zone_key] }"
              ></span>
              <span class="fw-bold fs-8">{{ stat.zone_key }}</span>
              <small class="text-muted fs-9 text-truncate">{{
                stat.name
              }}</small>
            </div>
            <div class="d-flex gap-2 fs-9">
              <span class="text-success">{{ stat.available_slots }} avail</span>
              <span class="text-muted">/</span>
              <span class="text-muted">{{ stat.total_slots }} total</span>
            </div>
            <div class="progress mt-1" style="height: 4px">
              <div
                class="progress-bar bg-primary"
                :style="{
                  width:
                    stat.total_slots > 0
                      ? (stat.occupied_slots / stat.total_slots) * 100 + '%'
                      : '10%',
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Zone color legend -->
      <div v-if="materialZones.length" class="card mt-3">
        <div class="card-header min-h-40px">
          <div class="card-title fs-7">
            <span>Zone Categories</span>
          </div>
        </div>
        <div class="card-body p-3">
          <div v-for="(zone, index) in materialZones" :key="index" class="mb-2">
            <div class="d-flex flex-wrap gap-1">
              <span
                v-for="cat in zone.material_categories"
                :key="cat.uuid"
                class="badge fs-9"
                :style="{ backgroundColor: cat.color, color: '#fff' }"
              >
                {{ cat.name }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="card mt-3">
        <div class="card-header min-h-40px">
          <div class="card-title fs-7">
            <span>Floor</span>
          </div>
        </div>
        <div class="card-body p-3">
          <div class="d-flex flex-wrap gap-1">
            <span
              v-for="item in floorZones"
              :key="item.uuid"
              class="badge fs-9"
              :style="{ backgroundColor: item.color, color: '#fff' }"
            >
              {{ item.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted, watch } from "vue";
import type { Warehouse } from "@/services/warehouse/type";
import type {
  WarehouseLayoutConfig as LayoutConfig,
  LocationStat,
  MaterialZone,
  FloorZone,
} from "@/services/warehouse-layout-config/type";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";

export default defineComponent({
  name: "warehouse-layout-view",
  components: { WarehouseLayoutBase },
  props: {
    warehouse: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();

    const isShowRackLabel = ref(false);
    const isLoading = ref(false);
    const isLoadingStats = ref(false);
    const selectedLocation = ref<any>(null);
    const locationStats = ref<LocationStat[]>([]);
    const materialZones = ref<MaterialZone[]>([]);
    const floorZones = ref<FloorZone[]>([]);

    const layout = computed<LayoutConfig | null>(() => {
      return props.warehouse.layout_config ?? null;
    });

    const zoneColors = computed<Record<string, string>>(() => {
      const map: Record<string, string> = {};
      for (const zone of materialZones.value) {
        for (const cat of zone.material_categories) {
          for (const pos of cat.positions) {
            map[pos] = cat.color;
          }
        }
      }
      return map;
    });

    const onSelectedCell = (val: any) => {
      selectedLocation.value = val;
    };

    const loadStats = async () => {
      if (!props.warehouse.uuid) return;
      isLoadingStats.value = true;
      try {
        const res = await warehouseStore.getLocationStats(props.warehouse.uuid);
        locationStats.value = res.data?.data ?? [];
      } catch {
        locationStats.value = [];
      } finally {
        isLoadingStats.value = false;
      }
    };

    const loadMaterialZones = async () => {
      if (!props.warehouse.uuid) return;
      try {
        const res = await warehouseStore.getMaterialZones(props.warehouse.uuid);
        materialZones.value = res.data?.data ?? [];
      } catch {
        materialZones.value = [];
      }
    };

    const loadFloorZones = async () => {
      if (!props.warehouse.uuid) return;
      try {
        const res = await warehouseStore.getFloorZones(props.warehouse.uuid);
        floorZones.value = res.data?.data ?? [];
      } catch {
        floorZones.value = [];
      }
    };

    onMounted(async () => {
      await Promise.all([loadStats(), loadMaterialZones(), loadFloorZones()]);
    });

    watch(
      () => props.warehouse.uuid,
      async () => {
        selectedLocation.value = null;
        locationStats.value = [];
        materialZones.value = [];
        await Promise.all([loadStats(), loadMaterialZones()]);
      }
    );

    return {
      isShowRackLabel,
      isLoading,
      isLoadingStats,
      layout,
      selectedLocation,
      locationStats,
      materialZones,
      zoneColors,
      floorZones,
      onSelectedCell,
      loadStats,
    };
  },
});
</script>
