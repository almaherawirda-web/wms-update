<template>
  <div class="card">
    <div class="card-body">
      <template v-if="payloads.locations && payloads.locations?.length > 0">
        <table
          class="table table-row-dashed table-row-gray-300 align-middle gs-0 gy-3"
        >
          <thead>
            <tr>
              <th class="text-muted fw-semibold min-w-150px">Floor</th>
              <th class="text-muted fw-semibold min-w-120px">Location</th>
              <th class="text-muted fw-semibold">Positions</th>
            </tr>
          </thead>
          <tbody>
            <template
              v-for="(location, lIdx) in payloads.locations"
              :key="lIdx"
            >
              <template v-if="location.levels">
                <template
                  v-for="(level, lvIdx) in location.levels"
                  :key="lvIdx"
                >
                  <tr>
                    <td
                      v-if="lvIdx === 0"
                      :rowspan="location.levels.length"
                      class="fw-bold align-middle"
                    >
                      {{ location.name }}
                    </td>
                    <td class="fw-semibold text-muted">{{ level.name }}</td>
                    <td>
                      <div class="d-flex flex-wrap gap-1">
                        <span
                          v-for="(pos, pIdx) in level.positions"
                          :key="pIdx"
                          class="badge badge-light-primary fw-semibold"
                        >
                          {{ pos }}
                        </span>
                      </div>
                    </td>
                  </tr>
                </template>
              </template>
            </template>
          </tbody>
        </table>
      </template>
      <template v-else>
        <div class="text-muted">Location not found.</div>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { SummaryMaterialCategory } from "@/services/summary/type";

export default defineComponent({
  name: "summary-location-list",
  props: {
    payloads: {
      type: Object as () => SummaryMaterialCategory,
      required: true,
    },
  },
});
</script>
