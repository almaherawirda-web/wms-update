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
                  <small>Warehouse 1 - Floor 1 (WH1-F1)</small>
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
                  <small>John Doe</small>
                </span>
                <span class="d-flex gap-2">
                  <small class="text-muted">Phone: </small>
                  <small>+62 8782 7128 442</small>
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
      <div class="card mb-5">
        <div class="card-header">
          <div class="card-title">Area</div>
        </div>
        <div class="card-body">
          <table class="table table-row-dashed">
            <thead>
              <tr class="text-muted">
                <th class="">location</th>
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
                  <th class="text-center">Occupied (N)</th>
                  <th class="text-center">Occupied (S)</th>
                  <th class="text-center">Available (N)</th>
                  <th class="text-center">Available (S)</th>
                  <th class="text-center">Total (N)</th>
                  <th class="text-center">Total (S)</th>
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
                      {{ $numberFormat(item.occupied2 ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.available2 ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total ?? 0) }}
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(item.total2 ?? 0) }}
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
                    {{ $numberFormat(totalRack.occupied2 ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.available ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.available2 ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.total ?? 0) }}
                  </th>
                  <th class="fw-bolder text-black text-center">
                    {{ $numberFormat(totalRack.total2 ?? 0) }}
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
  WarehouseLayoutRackStatistics as RackStatistics,
  WarehouseLayoutMaterialStatistics as MaterialStatistics,
} from "@/services/warehouse-layout-config/type";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import Capacity from "@/components/pages/warehouse/summary/DummyWarehouseCapacity.vue";
import DummyDetailArea from "@/components/pages/warehouse/summary/DummyDetailArea.vue";

export default defineComponent({
  name: "dummy-floor-one",
  components: { DummyDetailArea, Capacity, WarehouseLayoutBase },
  setup() {
    const layout = ref<LayoutConfig>({
      base: {
        cols: 96,
        rows: 51,
        cell_size: 14, // in px per square
      },
      pillars: [
        { x: 7, y: 8, w: 1, h: 3 },
        { x: 14, y: 8, w: 1, h: 3 },
        { x: 69, y: 8, w: 1, h: 3 },
        { x: 81, y: 8, w: 1, h: 3 },
        { x: 89, y: 8, w: 1, h: 3 },
        { x: 95, y: 8, w: 1, h: 3 },

        { x: 7, y: 21, w: 1, h: 3 },
        { x: 14, y: 21, w: 1, h: 3 },
        { x: 69, y: 21, w: 1, h: 3 },
        { x: 81, y: 21, w: 1, h: 3 },
        { x: 89, y: 21, w: 1, h: 3 },
        { x: 95, y: 21, w: 1, h: 3 },

        { x: 7, y: 37, w: 1, h: 3 },
        { x: 14, y: 37, w: 1, h: 3 },
        { x: 69, y: 37, w: 1, h: 3 },
        { x: 81, y: 37, w: 1, h: 3 },
        { x: 89, y: 37, w: 1, h: 3 },
        { x: 95, y: 37, w: 1, h: 3 },
      ],
      obstacles: [],
      architecture: [
        // legends
        {
          name: "",
          x: 30,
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
          x: 32,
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
          x: 30,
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
          x: 32,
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
          x: 30,
          y: 12,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Dispatch Pallet Area",
          x: 32,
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
          x: 30,
          y: 14,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          description: "Receiving/Dispatch Pallet Area",
          x: 32,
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
          x: 30,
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
          x: 32,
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
          x: 30,
          y: 18,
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
          x: 32,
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
          name: "Stairs",
          x: 0,
          y: 0,
          w: 5,
          h: 11,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Stairs",
          x: 82,
          y: 0,
          w: 3,
          h: 11,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Rest Room",
          x: 85,
          y: 0,
          w: 4,
          h: 11,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Freight Elevator",
          x: 82,
          y: 13,
          w: 7,
          h: 6,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Sample Room",
          x: 82,
          y: 19,
          w: 7,
          h: 2,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Buffer",
          x: 82,
          y: 21,
          w: 7,
          h: 9,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Buffer",
          x: 82,
          y: 30,
          w: 7,
          h: 10,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Forklift Area",
          x: 82,
          y: 40,
          w: 7,
          h: 4,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Freight Elevator",
          x: 85,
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
          x: 82,
          y: 48,
          w: 7,
          h: 3,
          color: "#0C7779",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "Loading Bay",
          x: 89,
          y: 0,
          w: 7,
          h: 51,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        {
          name: "Rack Area A",
          x: 6,
          y: 0,
          w: 12,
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
          ],
        },
        {
          name: "Rack Area B",
          x: 6,
          y: 5,
          w: 12,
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
          ],
        },
        {
          name: "Rack Area C",
          x: 6,
          y: 8,
          w: 12,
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
          ],
          pillars: [{ x: 0, y: 0, w: 1, h: 3 }],
        },
        {
          name: "Rack Area D",
          x: 4,
          y: 13,
          w: 14,
          h: 3,
          color: "#FFF",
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
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "D",
              xIndex: 14,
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
          name: "Rack Area E",
          x: 4,
          y: 16,
          w: 14,
          h: 3,
          color: "#fff",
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
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "E",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area F",
          x: 4,
          y: 21,
          w: 14,
          h: 3,
          color: "#FFF",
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
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "F",
              xIndex: 14,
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
          name: "Rack Area G",
          x: 4,
          y: 24,
          w: 14,
          h: 3,
          color: "#FFF",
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
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "G",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area H",
          x: 4,
          y: 29,
          w: 14,
          h: 3,
          color: "#FFF",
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
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "H",
              xIndex: 14,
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
          name: "Rack Area I",
          x: 4,
          y: 32,
          w: 14,
          h: 3,
          color: "#FFF",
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
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "I",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area J",
          x: 4,
          y: 37,
          w: 14,
          h: 3,
          color: "#FFF",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "J",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "J",
              xIndex: 14,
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
          name: "Rack Area K",
          x: 4,
          y: 40,
          w: 14,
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
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 2,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 3,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 5,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 6,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 8,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 9,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 11,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 12,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
            {
              zone: "K",
              xIndex: 14,
              yIndex: 1,
              levels: 3,
              depths: 1,
              color: "#000",
            },
          ],
        },
        {
          name: "Rack Area L",
          x: 0,
          y: 48,
          w: 72,
          h: 3,
          color: "#FFF",
          type: "rack",
          numberingMode: "legacy",
          labelPosition: "right",
          racks: [
            {
              zone: "L",
              xIndex: 1,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 4,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 7,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 10,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 13,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 16,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 19,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 22,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 25,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 28,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 31,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 34,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },

            {
              zone: "L",
              xIndex: 37,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 40,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 43,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 46,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 49,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 52,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 55,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 58,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 61,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 64,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 67,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
            {
              zone: "L",
              xIndex: 70,
              yIndex: 1,
              levels: 3,
              depths: 3,
              depthFrom: "top",
              levelFrom: "top",
              color: "#000",
            },
          ],
        },

        // free floor for high pallet material (left side)
        {
          name: "",
          x: 2,
          y: 16,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 23,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 24,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 27,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 31,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 32,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 35,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 39,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 40,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 2,
          y: 41,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },

        // free floor for high pallet material (top right-1)
        {
          name: "",
          x: 65,
          y: 4,
          w: 6,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
              xIndex: 6,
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
          name: "",
          x: 66,
          y: 5,
          w: 5,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          name: "",
          x: 67,
          y: 6,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 67,
          y: 7,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },
        {
          name: "",
          x: 67,
          y: 8,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#FFA95A",
          type: "others",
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
          ],
        },

        // free floor for dispatch (top right-2)
        {
          name: "",
          x: 66,
          y: 18,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 19,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 20,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 21,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },

        // free floor for empty pallet (top right-2.1)
        {
          name: "",
          x: 70,
          y: 22,
          w: 1,
          h: 1,
          color: "#FFF",
          borderColor: "#8100D1",
          type: "others",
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
          ],
        },

        // free floor for incoming (top right-3)
        {
          name: "",
          x: 66,
          y: 25,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 26,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 27,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 28,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 29,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 30,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 31,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#261CC1",
          type: "others",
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
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#261CC1",
            },
          ],
        },

        // free floor for dispatch (top right-4)
        {
          name: "",
          x: 66,
          y: 39,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },
        {
          name: "",
          x: 66,
          y: 40,
          w: 4,
          h: 1,
          color: "#FFF",
          borderColor: "#005F02",
          type: "others",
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
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 2,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 3,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
            {
              zone: "",
              xIndex: 4,
              yIndex: 1,
              levels: 1,
              depths: 1,
              depthFrom: "top",
              levelFrom: "top",
              color: "#005F02",
            },
          ],
        },
      ],
    });

    const locationStats = ref<LocationStatistics[]>([
      { id: 1, name: "Rack", full_pallet: 0, half_pallet: 0, qty: 0 },
      {
        id: 2,
        name: "Over Height Pallet Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
      },
      {
        id: 3,
        name: "Dispatch Pallet Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
      },
      {
        id: 4,
        name: "Receiving Pallet Area",
        full_pallet: 0,
        half_pallet: 0,
        qty: 0,
      },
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
      {
        id: 1,
        name: "A",
        occupied: 0,
        occupied2: 0,
        available: 24,
        available2: 12,
        total: 24,
        total2: 12,
      },
      {
        id: 2,
        name: "B",
        occupied: 0,
        occupied2: 0,
        available: 24,
        available2: 12,
        total: 24,
        total2: 12,
      },
      {
        id: 3,
        name: "C",
        occupied: 0,
        occupied2: 0,
        available: 20,
        available2: 10,
        total: 20,
        total2: 10,
      },
      {
        id: 4,
        name: "D",
        occupied: 0,
        occupied2: 0,
        available: 28,
        available2: 14,
        total: 28,
        total2: 14,
      },
      {
        id: 5,
        name: "E",
        occupied: 0,
        occupied2: 0,
        available: 28,
        available2: 14,
        total: 28,
        total2: 14,
      },
      {
        id: 6,
        name: "F",
        occupied: 0,
        occupied2: 0,
        available: 24,
        available2: 12,
        total: 24,
        total2: 12,
      },
      {
        id: 7,
        name: "G",
        occupied: 0,
        occupied2: 0,
        available: 28,
        available2: 14,
        total: 28,
        total2: 14,
      },
      {
        id: 8,
        name: "H",
        occupied: 0,
        occupied2: 0,
        available: 28,
        available2: 14,
        total: 28,
        total2: 14,
      },
      {
        id: 9,
        name: "I",
        occupied: 0,
        occupied2: 0,
        available: 28,
        available2: 14,
        total: 28,
        total2: 14,
      },
      {
        id: 10,
        name: "J",
        occupied: 0,
        occupied2: 0,
        available: 24,
        available2: 12,
        total: 24,
        total2: 12,
      },
      {
        id: 11,
        name: "K",
        occupied: 0,
        occupied2: 0,
        available: 24,
        available2: 12,
        total: 24,
        total2: 12,
      },
      {
        id: 12,
        name: "L",
        occupied: 0,
        occupied2: 0,
        available: 154,
        available2: 72,
        total: 154,
        total2: 72,
      },
    ]);
    const totalRack = computed(() => {
      return rackStats.value.reduce(
        (acc, item) => {
          acc.occupied += item.occupied ?? 0;
          acc.occupied2 += item.occupied2 ?? 0;
          acc.available += item.available ?? 0;
          acc.available2 += item.available2 ?? 0;
          acc.total += item.total ?? 0;
          acc.total2 += item.total2 ?? 0;
          return acc;
        },
        {
          occupied: 0,
          occupied2: 0,
          available: 0,
          available2: 0,
          total: 0,
          total2: 0,
        }
      );
    });
    const floorStats = ref<RackStatistics[]>([
      {
        id: 1,
        name: "Over Racking High",
        occupied: 0,
        available: 32,
        total: 32,
      },
      {
        id: 2,
        name: "Dispatch Pallet Area",
        occupied: 0,
        available: 22,
        total: 22,
      },
      {
        id: 3,
        name: "Receiving Pallet Area",
        occupied: 0,
        available: 28,
        total: 28,
      },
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

      roomClone.x = 0;
      roomClone.y = 0;

      selectedArea.value = {
        base: {
          cols: room.w + 5,
          rows: 5,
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
      materialStats,
      rackStats,
      totalRack,
      floorStats,
      totalFloor,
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
