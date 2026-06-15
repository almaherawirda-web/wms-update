<template>
  <div class="row mb-5">
    <div class="col-10">
      <div class="card">
        <div class="card-body p-0">
          <div
            class="table-responsive"
            style="min-height: 200px; overflow: auto"
          >
            <WarehouseLayoutBase
              :layout="layout"
              :is-show-rack-label="isShowRackLabel"
              @selected-cell="onSelectedCell"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="col-2">
      <div class="card mb-5">
        <div class="card-body py-5">
          <div class="d-flex justify-content-between align-items-center">
            <span class="form-check-label fw-semibold text-gray-500">
              Rack Label
            </span>

            <label
              class="form-check form-switch form-check-custom form-check-solid"
            >
              <input
                class="form-check-input"
                type="checkbox"
                v-model="isShowRackLabel"
                @click="isShowRackLabel = !isShowRackLabel"
              />
            </label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>Location</span>
          </div>
        </div>
        <div class="card-body p-5">
          <span
            class="bg-light-primary d-flex rounded py-2 px-5 justify-content-center fs-3"
          >
            {{ selectedLocation?.label ?? "-" }}
          </span>

          <div v-if="selectedLocation?.type === 'rack-slot'" class="pt-1">
            <span class="d-flex justify-content-center">
              <small class="text-muted"
                >Rack: {{ selectedLocation.zone }};Level:
                {{ selectedLocation.level }};Depth:
                {{ selectedLocation.depth }};</small
              >
            </span>

            <div class="d-flex flex-column mt-5">
              <div class="d-flex gap-1">
                <span class="text-muted">Available:</span>
                <span class="fw-bold text-success">Yes</span>
              </div>
              <div class="d-flex gap-1">
                <span class="text-muted">Storage Type:</span>
                <span class="fw-bold">General</span>
              </div>
              <div class="d-flex gap-1">
                <span class="text-muted">Pallet:</span>
                <span class="fw-bold text-success">Yes</span>
              </div>
            </div>

            <div class="d-flex mt-5 border rounded px-3">
              <table class="table table-row-dashed">
                <thead>
                  <tr>
                    <td colspan="2" class="text-center text-muted">
                      Material List
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="w-50 fw-bold">SMP</td>
                    <td class="w-50 text-end">{{ $numberFormat(1500) }} kg</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="d-flex flex-column mt-3">
              <button type="button" class="btn btn-light-primary btn-sm">
                Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="row">
    <div class="col-10">
      <div class="row">
        <div class="col-4">
          <div class="card">
            <div class="card-body">
              <div class="d-flex flex-column">
                <span class="fw-bold fs-4">Information</span>
                <span class="d-flex gap-2">
                  <small class="text-muted">Name: </small>
                  <small>Warehouse 1 - Floor 2 (WH1-F2)</small>
                </span>
                <span class="d-flex gap-2">
                  <small class="text-muted">Area: </small>
                  <small>1500 m2</small>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <div class="card">
            <div class="card-body">
              <div class="d-flex flex-column">
                <span class="fw-bold fs-4">Person In Charge</span>
                <span class="d-flex gap-2">
                  <small class="text-muted">Name: </small>
                  <small>Michael Aboe</small>
                </span>
                <span class="d-flex gap-2">
                  <small class="text-muted">Phone: </small>
                  <small>+62 33 2231 5712</small>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-4">
          <div class="card">
            <div class="card-body">
              <Capacity
                color="success"
                title="Average"
                description="Project Progress"
                progress="0%"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <hr class="border-dashed border-dark my-10" />

  <div class="row">
    <div class="col-6">
      <div class="card mb-5" style="max-height: 400px; overflow: auto">
        <div class="card-header">
          <div class="card-title">Area</div>
        </div>
        <div class="card-body">
          <table class="table table-row-dashed">
            <thead>
              <tr class="text-muted">
                <th class="">Location</th>
                <th class="text-center w-100px">Full Pallet</th>
                <th class="text-center w-100px">Half Pallet</th>
                <th class="text-center w-100px">Qty (kg)</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(item, index) in locationStats" :key="index">
                <tr>
                  <td class="fw-bold">{{ item.name }}</td>
                  <td class="text-center">
                    {{ $numberFormat(item.full_pallet ?? 0) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.half_pallet ?? 0) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.qty ?? 0) }}
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Material</div>
        </div>
        <div class="card-body">
          <table class="table table-row-dashed">
            <thead>
              <tr class="text-muted">
                <th class="">Rack</th>
                <th class="text-center w-100px">Full Pallet</th>
                <th class="text-center w-100px">Half Pallet</th>
                <th class="text-center w-100px">Qty (kg)</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(item, index) in materialStats" :key="index">
                <tr>
                  <td class="fw-bold">
                    <div class="d-flex gap-2">
                      <span class="me-7">{{ item.name }}</span>
                      <small class="text-muted">=></small>
                      <small class="text-muted">Pallet list</small>
                      <small class="text-muted">=></small>
                      <small class="text-muted">Search Engine</small>
                      <small class="text-muted">=></small>
                      <small class="text-muted">Detail location</small>
                    </div>
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.full_pallet ?? 0) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.half_pallet ?? 0) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.qty ?? 0) }}
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="col-6">
      <div class="card mb-5">
        <div
          class="card-header collapsible cursor-pointer rotate collapsed"
          data-bs-toggle="collapse"
          data-bs-target="#card-ambient"
        >
          <div class="card-title">Ambient Area: Bank & Location</div>
          <div class="card-toolbar rotate-180">
            <i class="ki-duotone ki-down fs-1"></i>
          </div>
        </div>
        <div id="card-ambient" class="collapse">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th class="w-50px"></th>
                  <th class="w-75">Rack</th>
                  <th class="text-center">Occupied</th>
                  <th class="text-center">Available</th>
                  <th class="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(item, index) in rackStats" :key="index">
                  <tr>
                    <td class="text-center">
                      <i
                        class="fas fa-search"
                        role="button"
                        @click="onShowDetailArea(item)"
                      ></i>
                    </td>
                    <td class="fw-bold">Rack: {{ item.name }}</td>
                    <td class="text-center">
                      {{ $numberFormat(item.occupied ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                  </tr>
                </template>
              </tbody>
              <tfoot>
                <tr class="text-muted">
                  <th></th>
                  <th class="fw-bolder text-black text-end">Total</th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.occupied ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.total ?? 0) }}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="card mb-5">
        <div
          class="card-header collapsible cursor-pointer rotate collapsed"
          data-bs-toggle="collapse"
          data-bs-target="#card-chiller-1"
        >
          <div class="card-title">Chiller Area 1 (10'): Bank & Location</div>
          <div class="card-toolbar rotate-180">
            <i class="ki-duotone ki-down fs-1"></i>
          </div>
        </div>
        <div id="card-chiller-1" class="collapse">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th class="w-50px"></th>
                  <th class="w-75">Rack</th>
                  <th class="text-center">Occupied</th>
                  <th class="text-center">Available</th>
                  <th class="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(item, index) in chillerStats" :key="index">
                  <tr>
                    <td class="text-center">
                      <i
                        class="fas fa-search"
                        role="button"
                        @click="onShowDetailArea(item)"
                      ></i>
                    </td>
                    <td class="fw-bold">Rack: {{ item.name }}</td>
                    <td class="text-center">
                      {{ $numberFormat(item.occupied ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                  </tr>
                </template>
              </tbody>
              <tfoot>
                <tr class="text-muted">
                  <th></th>
                  <th class="fw-bolder text-black text-end">Total</th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller.occupied ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller.total ?? 0) }}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="card mb-5">
        <div
          class="card-header collapsible cursor-pointer rotate collapsed"
          data-bs-toggle="collapse"
          data-bs-target="#card-chiller-2"
        >
          <div class="card-title">Chiller Area 2 (7'): Bank & Location</div>
          <div class="card-toolbar rotate-180">
            <i class="ki-duotone ki-down fs-1"></i>
          </div>
        </div>
        <div id="card-chiller-2" class="collapse">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th class="w-50px"></th>
                  <th class="w-75">Rack</th>
                  <th class="text-center">Occupied</th>
                  <th class="text-center">Available</th>
                  <th class="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(item, index) in chillerStats2" :key="index">
                  <tr>
                    <td class="text-center">
                      <i
                        class="fas fa-search"
                        role="button"
                        @click="onShowDetailArea(item)"
                      ></i>
                    </td>
                    <td class="fw-bold">Rack: {{ item.name }}</td>
                    <td class="text-center">
                      {{ $numberFormat(item.occupied ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                  </tr>
                </template>
              </tbody>
              <tfoot>
                <tr class="text-muted">
                  <th></th>
                  <th class="fw-bolder text-black text-end">Total</th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller2.occupied ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller2.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalChiller2.total ?? 0) }}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="card mb-5">
        <div
          class="card-header collapsible cursor-pointer rotate collapsed"
          data-bs-toggle="collapse"
          data-bs-target="#card-freezer"
        >
          <div class="card-title">Freezer Area (-18')</div>
          <div class="card-toolbar rotate-180">
            <i class="ki-duotone ki-down fs-1"></i>
          </div>
        </div>
        <div id="card-freezer" class="collapse">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th class="w-50px"></th>
                  <th class="w-75">Rack</th>
                  <th class="text-center">Occupied</th>
                  <th class="text-center">Available</th>
                  <th class="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(item, index) in freezerStats" :key="index">
                  <tr>
                    <td class="text-center">
                      <i
                        class="fas fa-search"
                        role="button"
                        @click="onShowDetailArea(item)"
                      ></i>
                    </td>
                    <td class="fw-bold">Rack: {{ item.name }}</td>
                    <td class="text-center">
                      {{ $numberFormat(item.occupied ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                  </tr>
                </template>
              </tbody>
              <tfoot>
                <tr class="text-muted">
                  <th></th>
                  <th class="fw-bolder text-black text-end">Total</th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFreezer.occupied ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFreezer.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFreezer.total ?? 0) }}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div class="card mb-5">
        <div
          class="card-header collapsible cursor-pointer rotate collapsed"
          data-bs-toggle="collapse"
          data-bs-target="#card-floor"
        >
          <div class="card-title">Floor</div>
          <div class="card-toolbar rotate-180">
            <i class="ki-duotone ki-down fs-1"></i>
          </div>
        </div>
        <div id="card-floor" class="collapse">
          <div class="card-body">
            <table class="table table-row-dashed">
              <thead>
                <tr class="text-muted">
                  <th class="w-50px"></th>
                  <th class="w-75">Area</th>
                  <th class="text-center">Occupied</th>
                  <th class="text-center">Available</th>
                  <th class="text-center">Total</th>
                </tr>
              </thead>
              <tbody>
                <template v-for="(item, index) in floorStats" :key="index">
                  <tr>
                    <td class="text-center">
                      <i
                        class="fas fa-search"
                        role="button"
                        @click="onShowDetailArea(item)"
                      ></i>
                    </td>
                    <td class="fw-bold">{{ item.name }}</td>
                    <td class="text-center">
                      {{ $numberFormat(item.occupied ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                  </tr>
                </template>
              </tbody>
              <tfoot>
                <tr class="text-muted">
                  <th></th>
                  <th class="fw-bolder text-black text-end">Total</th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFloor.occupied ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFloor.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalFloor.total ?? 0) }}
                  </th>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>

  <DummyDetailArea
    v-if="showDetailAreaModal"
    :show="showDetailAreaModal"
    :layout="selectedArea"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import type {
  WarehouseLayoutConfig as LayoutConfig,
  WarehouseLayoutLocationStatistics as LocationStatistics,
  WarehouseLayoutMaterialStatistics as MaterialStatistics,
  WarehouseLayoutRackStatistics as RackStatistics,
} from "@/services/warehouse-layout-config/type";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import DummyDetailArea from "@/components/pages/warehouse/summary/DummyDetailArea.vue";
import Capacity from "@/components/pages/warehouse/summary/DummyWarehouseCapacity.vue";

export default defineComponent({
  name: "dummy-floor-two",
  components: { Capacity, DummyDetailArea, WarehouseLayoutBase },
  setup() {
    const layout = ref<LayoutConfig>({
      base: {
        cols: 104,
        rows: 51,
        cell_size: 14, // in px per square
      },
      pillars: [
        { x: 8, y: 8, w: 1, h: 3 },
        { x: 16, y: 8, w: 1, h: 3 },
        { x: 24, y: 8, w: 1, h: 3 },
        { x: 86, y: 8, w: 1, h: 3 },
        { x: 94, y: 8, w: 1, h: 3 },

        { x: 8, y: 21, w: 1, h: 3 },
        { x: 16, y: 21, w: 1, h: 3 },
        { x: 24, y: 21, w: 1, h: 3 },
        { x: 86, y: 21, w: 1, h: 3 },
        { x: 94, y: 21, w: 1, h: 3 },

        { x: 8, y: 39, w: 1, h: 1 },
        { x: 16, y: 39, w: 1, h: 1 },
        { x: 24, y: 39, w: 1, h: 1 },
        { x: 86, y: 39, w: 1, h: 1 },
        { x: 94, y: 39, w: 1, h: 1 },
      ],
      obstacles: [
        { x: 24, y: 26, w: 1, h: 1 },
        { x: 8, y: 26, w: 1, h: 1 },
      ],
      architecture: [
        // legends
        {
          name: "",
          x: 40,
          y: 8,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#000",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Pallet Racking",
          x: 42,
          y: 8,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 10,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Over Height Pallet",
          x: 42,
          y: 10,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 12,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#C40C0C",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Scrap Area",
          x: 42,
          y: 12,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 14,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#BBE0EF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Drum Area",
          x: 42,
          y: 14,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 16,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#8100D1",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Empty Pallet",
          x: 42,
          y: 16,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 18,
          w: 1,
          h: 1,
          color: "#E4FF30",
          borderColor: "#000",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Chiller 1 Area (17'C)",
          x: 42,
          y: 18,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 20,
          w: 1,
          h: 1,
          color: "#A8DF8E",
          borderColor: "#000",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Chiller 2 Area (7'C)",
          x: 42,
          y: 20,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 22,
          w: 1,
          h: 1,
          color: "#FFF7CD",
          borderColor: "#000",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Freezer Area (-18'C)",
          x: 42,
          y: 22,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 24,
          w: 1,
          h: 1,
          color: "#4aa3ff",
          borderColor: "#1b6edc",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Pillar",
          x: 42,
          y: 24,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 40,
          y: 26,
          w: 1,
          h: 1,
          color: "#000",
          borderColor: "#000",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Block Area",
          x: 42,
          y: 26,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        {
          name: "Stairs",
          x: 0,
          y: 0,
          w: 3,
          h: 11,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 87,
          y: 12,
          w: 2,
          h: 5,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Freight Elevator",
          x: 89,
          y: 12,
          w: 3,
          h: 5,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "               Compounding",
          x: 92,
          y: 12,
          w: 11,
          h: 5,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Freight Elevator",
          x: 90,
          y: 44,
          w: 4,
          h: 4,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Stairs",
          x: 87,
          y: 48,
          w: 7,
          h: 3,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Freezer",
          x: 0,
          y: 40,
          w: 5,
          h: 11,
          color: "#FFF7CD",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Chiller 1",
          x: 25,
          y: 40,
          w: 62,
          h: 11,
          color: "#E4FF30",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Chiller 2",
          x: 5,
          y: 40,
          w: 20,
          h: 11,
          color: "#A8DF8E",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Rack Area A",
          x: 3,
          y: 0,
          w: 22,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "A",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "A",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area B",
          x: 5,
          y: 5,
          w: 20,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "B",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "B",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area C",
          x: 5,
          y: 8,
          w: 20,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "C",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "C",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area D",
          x: 1,
          y: 13,
          w: 24,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "D",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "D",
              xIndex: 24,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area E",
          x: 1,
          y: 16,
          w: 24,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "E",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "E",
              xIndex: 24,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area F",
          x: 2,
          y: 21,
          w: 23,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "F",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "F",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area G",
          x: 1,
          y: 24,
          w: 24,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "G",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "G",
              xIndex: 24,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area H",
          x: 1,
          y: 29,
          w: 24,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "H",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },

            {
              zone: "H",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
            {
              zone: "H",
              xIndex: 24,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area I",
          x: 1,
          y: 32,
          w: 24,
          h: 3,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "I",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 15,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 17,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 18,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 20,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 21,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 23,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
            {
              zone: "I",
              xIndex: 24,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#333",
            },
          ],
        },

        {
          name: "",
          x: 0,
          y: 41,
          w: 1,
          h: 10,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 3,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 4,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 5,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 6,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 7,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 8,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 9,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 10,
              levels: 1,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "",
          x: 4,
          y: 45,
          w: 1,
          h: 10,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 3,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 4,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 5,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 6,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 7,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 8,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 9,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 10,
              levels: 1,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "",
          x: 3,
          y: 40,
          w: 2,
          h: 1,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              color: "#333",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              color: "#333",
            },
          ],
        },

        {
          name: "Rack Area J",
          x: 28,
          y: 40,
          w: 16,
          h: 2,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "J",
              xIndex: 1,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 2,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 3,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 4,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 5,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 6,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 7,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 8,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 9,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 10,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 11,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 12,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 13,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 14,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 15,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "J",
              xIndex: 16,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area K",
          x: 26,
          y: 48,
          w: 60,
          h: 3,
          color: "#FFF",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "K",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 25,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 28,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 31,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 34,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 37,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 40,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 43,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 46,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 49,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 52,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 55,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 58,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area L",
          x: 8,
          y: 40,
          w: 6,
          h: 2,
          color: "#333",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "L",
              xIndex: 1,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "L",
              xIndex: 2,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "L",
              xIndex: 3,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "L",
              xIndex: 4,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "L",
              xIndex: 5,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
            {
              zone: "L",
              xIndex: 6,
              yIndex: 1,
              levels: 2,
              depths: 1,
              color: "#333",
            },
          ],
        },
        {
          name: "Rack Area M",
          x: 6,
          y: 48,
          w: 18,
          h: 3,
          color: "#FFF",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "M",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "M",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "M",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "M",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "M",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "M",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
          ],
        },

        // Floor
        {
          name: "Scrap Area",
          x: 86,
          y: 4,
          w: 5,
          h: 4,
          color: "#FFF",
          borderColor: "#C40C0C",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 4,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 4,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 4,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 4,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 4,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
          ],
        },
        {
          name: "",
          x: 87,
          y: 8,
          w: 3,
          h: 1,
          color: "#FFF",
          borderColor: "#C40C0C",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#C40C0C",
            },
          ],
        },
        {
          name: "Empty Pallet Area",
          x: 87,
          y: 17,
          w: 5,
          h: 1,
          color: "#FFF",
          borderColor: "#8100D1",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#8100D1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#8100D1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#8100D1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#8100D1",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#8100D1",
            },
          ],
        },
        {
          name: "Drum Area",
          x: 92,
          y: 24,
          w: 5,
          h: 3,
          color: "#FFF",
          borderColor: "#BBE0EF",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#BBE0EF",
            },
          ],
        },

        {
          name: "Over Height",
          x: 92,
          y: 37,
          w: 5,
          h: 2,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
          ],
        },
        {
          name: "Over Height",
          x: 92,
          y: 40,
          w: 5,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 5,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
          ],
        },
        {
          name: "Over Height",
          x: 96,
          y: 45,
          w: 3,
          h: 3,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "",
              xIndex: 1,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 2,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },

            {
              zone: "",
              xIndex: 1,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 3,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#FFA95A",
            },
          ],
        },
      ],
    });

    const locationStats = ref<LocationStatistics[]>([
      { id: 1, name: "Rack", full_pallet: 0, half_pallet: 0, qty: 0 },
      { id: 2, name: "Floor", full_pallet: 0, half_pallet: 0, qty: 0 },
    ]);
    const materialStats = ref<MaterialStatistics[]>([
      {
        id: 1,
        name: "Material - 1",
        full_pallet: 0,
        half_pallet: 0,
        bag: 0,
        qty: 0,
      },
      {
        id: 2,
        name: "Material - 2",
        full_pallet: 0,
        half_pallet: 0,
        bag: 0,
        qty: 0,
      },
      {
        id: 3,
        name: "Material - 3",
        full_pallet: 0,
        half_pallet: 0,
        bag: 0,
        qty: 0,
      },
    ]);

    const rackStats = ref<RackStatistics[]>([
      { id: 1, name: "A", occupied: 0, available: 66, total: 66 },
      { id: 2, name: "B", occupied: 0, available: 60, total: 60 },
      { id: 3, name: "C", occupied: 0, available: 51, total: 51 },
      { id: 4, name: "D", occupied: 0, available: 72, total: 72 },
      { id: 5, name: "E", occupied: 0, available: 72, total: 72 },
      { id: 6, name: "F", occupied: 0, available: 63, total: 63 },
      { id: 7, name: "G", occupied: 0, available: 72, total: 72 },
      { id: 8, name: "H", occupied: 0, available: 72, total: 72 },
      { id: 9, name: "I", occupied: 0, available: 72, total: 72 },
    ]);
    const totalRack = computed(() => {
      return rackStats.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        { occupied: 0, available: 0, total: 0 }
      );
    });
    const floorStats = ref<RackStatistics[]>([
      {
        id: 1,
        name: "Over Height Pallet",
        occupied: 0,
        available: 24,
        total: 24,
      },
      { id: 2, name: "Scrap Area", occupied: 0, available: 23, total: 23 },
      { id: 3, name: "Drum Area", occupied: 0, available: 15, total: 15 },
    ]);
    const totalFloor = computed(() => {
      return floorStats.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        { occupied: 0, available: 0, total: 0 }
      );
    });

    const chillerStats = ref<RackStatistics[]>([
      { id: 1, name: "J", occupied: 0, available: 32, total: 32 },
      { id: 2, name: "K", occupied: 0, available: 90, total: 90 },
    ]);
    const totalChiller = computed(() => {
      return chillerStats.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        { occupied: 0, available: 0, total: 0 }
      );
    });

    const chillerStats2 = ref<RackStatistics[]>([
      { id: 1, name: "L", occupied: 0, available: 12, total: 12 },
      { id: 2, name: "M", occupied: 0, available: 54, total: 54 },
    ]);
    const totalChiller2 = computed(() => {
      return chillerStats2.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        { occupied: 0, available: 0, total: 0 }
      );
    });

    const freezerStats = ref<RackStatistics[]>([
      { id: 1, name: "N", occupied: 0, available: 30, total: 30 },
    ]);
    const totalFreezer = computed(() => {
      return freezerStats.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.available += item.available ?? 0;
          acc.total += item.total ?? 0;
          return acc;
        },
        { occupied: 0, available: 0, total: 0 }
      );
    });

    const isShowRackLabel = ref<boolean>(false);
    const selectedLocation = ref<any>(null);
    const selectedArea = ref<LayoutConfig>({
      base: {
        cols: 0,
        rows: 0,
        cell_size: 0,
      },
      pillars: [],
      obstacles: [],
      architecture: [],
    });
    const showDetailAreaModal = ref<boolean>(false);

    const onSelectedCell = (val) => {
      selectedLocation.value = val;
    };

    const onShowDetailArea = (item) => {
      const room = layout.value.architecture.find(
        (r) => r.name === `Rack Area ${item.name}`
      );
      if (!room) return;

      const roomClone = JSON.parse(JSON.stringify(room));

      roomClone.x = 2;
      roomClone.y = 2;

      selectedArea.value = {
        base: {
          cols: 30,
          rows: 10,
          cell_size: 50,
        },
        architecture: [roomClone],
        pillars: [],
        obstacles: [],
      };

      showDetailAreaModal.value = true;
    };

    const onCloseModal = () => {
      layout.value.refresh_token = new Date().getTime();
      showDetailAreaModal.value = false;
    };

    return {
      layout,
      locationStats,
      rackStats,
      totalRack,
      floorStats,
      totalFloor,
      chillerStats,
      totalChiller,
      chillerStats2,
      totalChiller2,
      freezerStats,
      totalFreezer,
      materialStats,
      isShowRackLabel,
      selectedLocation,
      showDetailAreaModal,
      selectedArea,
      onSelectedCell,
      onShowDetailArea,
      onCloseModal,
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
