<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Latest Activity</span>
      </h3>
      <div class="card-toolbar"></div>
    </div>

    <div class="card-body pt-3">
      <div class="table-responsive">
        <table
          class="table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4"
        >
          <thead>
            <tr class="border-0">
              <th class="p-0"></th>
              <th class="p-0 min-w-150px"></th>
              <th class="p-0 min-w-200px"></th>
              <th class="p-0"></th>
              <th class="p-0 text-end"></th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(item, index) in latestIncomingList" :key="index">
              <tr>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="d-flex justify-content-start flex-column">
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary mb-1 fs-6"
                        >{{ item.raw_material_number }}</a
                      >

                      <a
                        href="#"
                        class="text-muted text-hover-primary fw-semibold text-muted d-block fs-7"
                      >
                        {{ item.purchase_order }}
                      </a>
                    </div>
                  </div>
                </td>

                <td class="text-muted fw-semibold text-end">
                  {{ item.material }}
                </td>

                <td class="text-center">
                  <span
                    :class="`badge-light-${item.status_color}`"
                    class="badge"
                    >{{ item.status }}</span
                  >
                </td>

                <td class="text-end">
                  <RouterLink
                    :to="`/receiving-transactions/${item.uuid}`"
                    class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                  >
                    <KTIcon icon-name="folder" icon-class="fs-3" />
                  </RouterLink>
                </td>
              </tr>
            </template>

            <tr v-if="latestIncomingList.length === 0">
              <td colspan="5">No activity.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { DashboardLatestIncoming } from "@/services/dashboard/type";

export default defineComponent({
  name: "latest-incoming-list",
  components: {},
  props: {
    widgetClasses: String,
    latestIncomingList: {
      type: Array as () => Array<DashboardLatestIncoming>,
      required: true,
    },
  },
  setup() {
    return {};
  },
});
</script>
