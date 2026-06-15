<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1"
          >Warehouse Layout Configuration</span
        >
        <span class="text-muted mt-1 fw-semibold fs-7">
          Grid: {{ layout.base.rows }}x{{ layout.base.cols }} | Cell Size:
          {{ layout.base.cell_size }}px
        </span>
      </h3>
      <div class="card-toolbar d-flex gap-2">
        <label
          class="form-check form-switch form-check-custom form-check-solid"
        >
          <input
            class="form-check-input"
            type="checkbox"
            v-model="isShowRackLabel"
          />
          <span class="form-check-label fw-semibold text-gray-500"
            >Rack Label</span
          >
        </label>
        <button
          v-if="activeTab === 'layout'"
          type="button"
          class="btn btn-primary btn-sm"
          @click="onSaveLayout"
          :disabled="isSaving"
        >
          <span
            v-if="isSaving"
            class="spinner-border spinner-border-sm me-2"
          ></span>
          Save Layout
        </button>
        <button
          v-if="activeTab === 'level-specs'"
          type="button"
          class="btn btn-primary btn-sm"
          @click="onSaveLevelSpecs"
          :disabled="isSavingSpecs"
        >
          <span
            v-if="isSavingSpecs"
            class="spinner-border spinner-border-sm me-2"
          ></span>
          Save Level Specs
        </button>
      </div>
    </div>

    <div class="card-body p-0">
      <ul
        class="nav nav-tabs nav-line-tabs nav-line-tabs-2x px-9 pt-5 border-bottom"
      >
        <li class="nav-item">
          <a
            class="nav-link"
            :class="{ active: activeTab === 'layout' }"
            href="#"
            @click.prevent="activeTab = 'layout'"
            >Layout</a
          >
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            :class="{ active: activeTab === 'level-specs' }"
            href="#"
            @click.prevent="onSwitchToLevelSpecs"
            >Level Specs</a
          >
        </li>
      </ul>

      <!-- Layout Tab -->
      <div v-show="activeTab === 'layout'" class="p-9">
        <div
          class="table-responsive mb-5"
          style="min-height: 200px; overflow: auto"
        >
          <WarehouseLayoutBase
            :layout="layout"
            :is-show-rack-label="isShowRackLabel"
          />
        </div>

        <div class="row">
          <!-- Base settings -->
          <div class="col-12 col-lg-3 mb-5">
            <div class="card border">
              <div class="card-header min-h-50px">
                <h6 class="card-title mb-0 fs-7 fw-bold">Base Settings</h6>
              </div>
              <div class="card-body py-3">
                <div class="mb-3">
                  <label class="form-label form-label-sm">Cell Size (px)</label>
                  <input
                    type="number"
                    class="form-control form-control-sm"
                    v-model.number="layout.base.cell_size"
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label form-label-sm">Columns</label>
                  <input
                    type="number"
                    class="form-control form-control-sm"
                    v-model.number="layout.base.cols"
                  />
                </div>
                <div class="mb-0">
                  <label class="form-label form-label-sm">Rows</label>
                  <input
                    type="number"
                    class="form-control form-control-sm"
                    v-model.number="layout.base.rows"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Areas / racks / pillars / obstacles -->
          <div class="col-12 col-lg-9">
            <!-- Areas -->
            <div class="card border mb-5">
              <div class="card-header min-h-50px">
                <h6 class="card-title mb-0 fs-7 fw-bold">
                  Areas (Architecture)
                </h6>
                <div class="card-toolbar">
                  <button
                    type="button"
                    class="btn btn-light-primary btn-sm"
                    @click="onAddArea"
                  >
                    <i class="fas fa-plus me-1"></i>Add Area
                  </button>
                </div>
              </div>
              <div class="card-body p-0">
                <div
                  v-for="(area, aIdx) in layout.architecture"
                  :key="aIdx"
                  class="border-bottom"
                >
                  <!-- Area row -->
                  <div class="d-flex flex-wrap align-items-center gap-2 p-3">
                    <button
                      type="button"
                      class="btn btn-icon btn-sm btn-light flex-shrink-0"
                      @click="toggleAreaExpand(aIdx)"
                    >
                      <i
                        :class="
                          expandedAreas.has(aIdx)
                            ? 'fas fa-chevron-down'
                            : 'fas fa-chevron-right'
                        "
                      ></i>
                    </button>
                    <input
                      type="text"
                      class="form-control form-control-sm"
                      style="width: 140px"
                      v-model="area.name"
                      placeholder="Name"
                    />
                    <select
                      class="form-select form-select-sm"
                      style="width: 90px"
                      v-model="area.type"
                    >
                      <option value="rack">Rack</option>
                      <option value="floor">Floor</option>
                      <option value="others">Others</option>
                    </select>
                    <div class="d-flex align-items-center gap-1">
                      <small class="text-muted">X</small>
                      <input
                        type="number"
                        class="form-control form-control-sm"
                        style="width: 65px"
                        v-model.number="area.x"
                      />
                    </div>
                    <div class="d-flex align-items-center gap-1">
                      <small class="text-muted">Y</small>
                      <input
                        type="number"
                        class="form-control form-control-sm"
                        style="width: 65px"
                        v-model.number="area.y"
                      />
                    </div>
                    <div class="d-flex align-items-center gap-1">
                      <small class="text-muted">W</small>
                      <input
                        type="number"
                        class="form-control form-control-sm"
                        style="width: 65px"
                        v-model.number="area.w"
                      />
                    </div>
                    <div class="d-flex align-items-center gap-1">
                      <small class="text-muted">H</small>
                      <input
                        type="number"
                        class="form-control form-control-sm"
                        style="width: 65px"
                        v-model.number="area.h"
                      />
                    </div>
                    <input
                      type="color"
                      class="form-control form-control-sm form-control-color"
                      style="width: 44px"
                      v-model="area.color"
                      title="Fill color"
                    />
                    <select
                      class="form-select form-select-sm"
                      style="width: 105px"
                      v-model="area.numberingMode"
                    >
                      <option value="legacy">Legacy</option>
                      <option value="sequential">Sequential</option>
                    </select>
                    <select
                      class="form-select form-select-sm"
                      style="width: 90px"
                      v-model="area.labelPosition"
                    >
                      <option value="right">Right</option>
                      <option value="top">Top</option>
                      <option value="left">Left</option>
                      <option value="bottom">Bottom</option>
                    </select>
                    <div class="form-check form-check-sm">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        v-model="area.clickable"
                        :id="`area-clickable-${aIdx}`"
                      />
                      <label
                        class="form-check-label fs-8"
                        :for="`area-clickable-${aIdx}`"
                        >Clickable</label
                      >
                    </div>
                    <button
                      type="button"
                      class="btn btn-icon btn-sm btn-danger ms-auto"
                      @click="onRemoveArea(aIdx)"
                    >
                      <i class="fas fa-times"></i>
                    </button>
                  </div>

                  <!-- Racks sub-table -->
                  <div
                    v-if="expandedAreas.has(aIdx)"
                    class="px-4 pb-4 bg-light"
                  >
                    <div
                      class="d-flex justify-content-between align-items-center py-2"
                    >
                      <small class="text-muted fw-bold"
                        >Racks in "{{ area.name }}"</small
                      >
                      <button
                        type="button"
                        class="btn btn-light-success btn-sm"
                        @click="onAddRack(aIdx)"
                      >
                        <i class="fas fa-plus me-1"></i>Add Rack
                      </button>
                    </div>
                    <table class="table table-sm table-row-dashed mb-0">
                      <thead>
                        <tr class="text-muted fw-semibold fs-8">
                          <th>Zone</th>
                          <th style="width: 65px">X-Idx</th>
                          <th style="width: 65px">Y-Idx</th>
                          <th style="width: 65px">Levels</th>
                          <th style="width: 65px">Depths</th>
                          <th style="width: 95px">Depth From</th>
                          <th style="width: 95px">Level From</th>
                          <th style="width: 44px">Color</th>
                          <th style="width: 40px"></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(rack, rIdx) in area.racks" :key="rIdx">
                          <td>
                            <input
                              type="text"
                              class="form-control form-control-sm"
                              v-model="rack.zone"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              class="form-control form-control-sm"
                              v-model.number="rack.xIndex"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              class="form-control form-control-sm"
                              v-model.number="rack.yIndex"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              class="form-control form-control-sm"
                              v-model.number="rack.levels"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              class="form-control form-control-sm"
                              v-model.number="rack.depths"
                            />
                          </td>
                          <td>
                            <select
                              class="form-select form-select-sm"
                              v-model="rack.depthFrom"
                            >
                              <option :value="undefined">default</option>
                              <option value="top">top</option>
                              <option value="bottom">bottom</option>
                            </select>
                          </td>
                          <td>
                            <select
                              class="form-select form-select-sm"
                              v-model="rack.levelFrom"
                            >
                              <option :value="undefined">default</option>
                              <option value="top">top</option>
                              <option value="bottom">bottom</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="color"
                              class="form-control form-control-sm form-control-color"
                              v-model="rack.color"
                            />
                          </td>
                          <td>
                            <button
                              type="button"
                              class="btn btn-icon btn-sm btn-danger"
                              @click="onRemoveRack(aIdx, rIdx)"
                            >
                              <i class="fas fa-times"></i>
                            </button>
                          </td>
                        </tr>
                        <tr v-if="!area.racks?.length">
                          <td
                            colspan="9"
                            class="text-center text-muted py-2 fs-8"
                          >
                            No racks — add one above
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  v-if="!layout.architecture.length"
                  class="text-center text-muted py-5"
                >
                  No areas defined
                </div>
              </div>
            </div>

            <!-- Pillars -->
            <div class="card border mb-5">
              <div class="card-header min-h-50px">
                <h6 class="card-title mb-0 fs-7 fw-bold">Pillars</h6>
                <div class="card-toolbar">
                  <button
                    type="button"
                    class="btn btn-light-primary btn-sm"
                    @click="onAddPillar"
                  >
                    <i class="fas fa-plus me-1"></i>Add
                  </button>
                </div>
              </div>
              <div class="card-body p-0">
                <table class="table table-sm table-row-dashed m-0">
                  <thead>
                    <tr class="text-muted fw-semibold fs-8">
                      <th>X</th>
                      <th>Y</th>
                      <th>W</th>
                      <th>H</th>
                      <th style="width: 40px"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(pillar, idx) in layout.pillars" :key="idx">
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="pillar.x"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="pillar.y"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="pillar.w"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="pillar.h"
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          class="btn btn-icon btn-sm btn-danger"
                          @click="layout.pillars?.splice(idx, 1)"
                        >
                          <i class="fas fa-times"></i>
                        </button>
                      </td>
                    </tr>
                    <tr v-if="!layout.pillars?.length">
                      <td colspan="5" class="text-center text-muted py-2 fs-8">
                        No pillars
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Obstacles -->
            <div class="card border">
              <div class="card-header min-h-50px">
                <h6 class="card-title mb-0 fs-7 fw-bold">Obstacles</h6>
                <div class="card-toolbar">
                  <button
                    type="button"
                    class="btn btn-light-primary btn-sm"
                    @click="onAddObstacle"
                  >
                    <i class="fas fa-plus me-1"></i>Add
                  </button>
                </div>
              </div>
              <div class="card-body p-0">
                <table class="table table-sm table-row-dashed m-0">
                  <thead>
                    <tr class="text-muted fw-semibold fs-8">
                      <th>X</th>
                      <th>Y</th>
                      <th>W</th>
                      <th>H</th>
                      <th style="width: 40px"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(obs, idx) in layout.obstacles" :key="idx">
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="obs.x"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="obs.y"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="obs.w"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          class="form-control form-control-sm"
                          v-model.number="obs.h"
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          class="btn btn-icon btn-sm btn-danger"
                          @click="layout.obstacles?.splice(idx, 1)"
                        >
                          <i class="fas fa-times"></i>
                        </button>
                      </td>
                    </tr>
                    <tr v-if="!layout.obstacles?.length">
                      <td colspan="5" class="text-center text-muted py-2 fs-8">
                        No obstacles
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Level Specs Tab -->
      <div v-show="activeTab === 'level-specs'" class="p-9">
        <p class="text-muted fs-7 mb-5">
          Set height constraints per rack level. Used to validate pallet height
          during receiving. Save the layout first to generate levels.
        </p>

        <div v-if="isLoadingSpecs" class="text-center py-5">
          <span class="spinner-border text-primary"></span>
        </div>

        <div
          v-else-if="levelSpecs.length === 0"
          class="text-center text-muted py-5"
        >
          No level specs found. Save the layout first to generate rack levels.
        </div>

        <template v-else>
          <div
            v-for="(group, zoneKey) in groupedLevelSpecs"
            :key="zoneKey"
            class="mb-6"
          >
            <h6 class="fw-bold text-gray-700 mb-2">
              Zone: {{ zoneKey }}
              <span class="text-muted fw-normal fs-8 ms-2">
                ({{ group[0]?.zone_name }})
              </span>
            </h6>
            <table class="table table-row-dashed table-hover">
              <thead>
                <tr class="text-muted fw-semibold fs-7">
                  <th style="width: 80px">Level</th>
                  <th>Level Name</th>
                  <th style="width: 200px">Rack Height (cm)</th>
                  <th style="width: 220px">Max Pallet Height (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="spec in group" :key="spec.level_uuid">
                  <td class="fw-semibold">{{ spec.level_number }}</td>
                  <td>{{ spec.level_name }}</td>
                  <td>
                    <input
                      type="number"
                      class="form-control form-control-sm"
                      v-model.number="spec.height_cm"
                      placeholder="—"
                      step="0.01"
                      min="0"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      class="form-control form-control-sm"
                      v-model.number="spec.max_pallet_height_cm"
                      placeholder="—"
                      step="0.01"
                      min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch } from "vue";
import type { Warehouse } from "@/services/warehouse/type";
import type {
  WarehouseLayoutConfig as LayoutConfig,
  LevelSpec,
} from "@/services/warehouse-layout-config/type";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import Swal from "sweetalert2/dist/sweetalert2.js";

const defaultLayout = (): LayoutConfig => ({
  base: { cols: 50, rows: 30, cell_size: 20 },
  pillars: [],
  obstacles: [],
  architecture: [],
});

export default defineComponent({
  name: "warehouse-layout-config",
  components: { WarehouseLayoutBase },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();

    const isShowRackLabel = ref(true);
    const activeTab = ref<"layout" | "level-specs">("layout");
    const isSaving = ref(false);
    const isSavingSpecs = ref(false);
    const isLoadingSpecs = ref(false);

    const layout = ref<LayoutConfig>(
      props.payloads.layout_config
        ? JSON.parse(JSON.stringify(props.payloads.layout_config))
        : defaultLayout()
    );

    const levelSpecs = ref<LevelSpec[]>([]);
    const expandedAreas = ref(new Set<number>());

    watch(
      () => props.payloads.layout_config,
      (val) => {
        layout.value = val ? JSON.parse(JSON.stringify(val)) : defaultLayout();
      }
    );

    const groupedLevelSpecs = computed(() => {
      const groups: Record<string, LevelSpec[]> = {};
      for (const spec of levelSpecs.value) {
        if (!groups[spec.zone_key]) groups[spec.zone_key] = [];
        groups[spec.zone_key].push(spec);
      }
      return groups;
    });

    const toggleAreaExpand = (idx: number) => {
      if (expandedAreas.value.has(idx)) {
        expandedAreas.value.delete(idx);
      } else {
        expandedAreas.value.add(idx);
      }
      // trigger reactivity
      expandedAreas.value = new Set(expandedAreas.value);
    };

    const onAddArea = () => {
      layout.value.architecture.push({
        name: "",
        x: 0,
        y: 0,
        w: 5,
        h: 3,
        color: "#e0e0e0",
        type: "others",
        numberingMode: "legacy",
        labelPosition: "right",
        racks: [],
      });
    };

    const onRemoveArea = (idx: number) => {
      layout.value.architecture.splice(idx, 1);
      expandedAreas.value.delete(idx);
      expandedAreas.value = new Set(expandedAreas.value);
    };

    const onAddRack = (aIdx: number) => {
      if (!layout.value.architecture[aIdx].racks) {
        layout.value.architecture[aIdx].racks = [];
      }
      layout.value.architecture[aIdx].racks!.push({
        zone: "",
        xIndex: 1,
        yIndex: 1,
        levels: 3,
        depths: 1,
        color: "#000000",
      });
    };

    const onRemoveRack = (aIdx: number, rIdx: number) => {
      layout.value.architecture[aIdx].racks!.splice(rIdx, 1);
    };

    const onAddPillar = () => {
      if (!layout.value.pillars) layout.value.pillars = [];
      layout.value.pillars.push({ x: 0, y: 0, w: 1, h: 1 });
    };

    const onAddObstacle = () => {
      if (!layout.value.obstacles) layout.value.obstacles = [];
      layout.value.obstacles.push({ x: 0, y: 0, w: 1, h: 1 });
    };

    const onSaveLayout = async () => {
      if (!props.payloads.uuid) return;
      isSaving.value = true;
      try {
        await warehouseStore.saveLayoutConfig(
          props.payloads.uuid,
          layout.value
        );
        Swal.fire({
          icon: "success",
          title: "Layout saved",
          text: "Rack locations have been synced.",
          timer: 2000,
          showConfirmButton: false,
        });
        // reset level specs so they reload fresh on next visit
        levelSpecs.value = [];
      } catch {
        Swal.fire({ icon: "error", title: "Failed to save layout" });
      } finally {
        isSaving.value = false;
      }
    };

    const onSwitchToLevelSpecs = async () => {
      activeTab.value = "level-specs";
      await loadLevelSpecs();
    };

    const loadLevelSpecs = async () => {
      if (!props.payloads.uuid) return;
      isLoadingSpecs.value = true;
      try {
        const res = await warehouseStore.getLevelSpecs(props.payloads.uuid);
        levelSpecs.value = res.data?.data ?? [];
      } catch {
        levelSpecs.value = [];
      } finally {
        isLoadingSpecs.value = false;
      }
    };

    const onSaveLevelSpecs = async () => {
      if (!props.payloads.uuid) return;
      isSavingSpecs.value = true;
      try {
        await warehouseStore.saveLevelSpecs(
          props.payloads.uuid,
          levelSpecs.value
        );
        Swal.fire({
          icon: "success",
          title: "Level specs saved",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch {
        Swal.fire({ icon: "error", title: "Failed to save level specs" });
      } finally {
        isSavingSpecs.value = false;
      }
    };

    return {
      isShowRackLabel,
      activeTab,
      isSaving,
      isSavingSpecs,
      isLoadingSpecs,
      layout,
      levelSpecs,
      expandedAreas,
      groupedLevelSpecs,
      toggleAreaExpand,
      onAddArea,
      onRemoveArea,
      onAddRack,
      onRemoveRack,
      onAddPillar,
      onAddObstacle,
      onSaveLayout,
      onSwitchToLevelSpecs,
      onSaveLevelSpecs,
    };
  },
});
</script>

<style scoped>
.table-responsive::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.table-responsive::-webkit-scrollbar-thumb {
  background: #e1e3ea;
}
</style>
