<template>
  <!--begin::Tables Widget 10-->
  <div :class="widgetClasses" class="card">
    <!--begin::Header-->
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Latest Activity</span>
      </h3>
      <div class="card-toolbar"></div>
    </div>
    <!--end::Header-->

    <!--begin::Body-->
    <div class="card-body pt-3">
      <!--begin::Table container-->
      <div class="table-responsive">
        <!--begin::Table-->
        <table
          class="table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4"
        >
          <!--begin::Table head-->
          <thead>
            <tr class="border-0">
              <th class="p-0"></th>
              <th class="p-0 min-w-150px"></th>
              <th class="p-0 min-w-200px"></th>
              <th class="p-0"></th>
              <th class="p-0 text-end"></th>
            </tr>
          </thead>
          <!--end::Table head-->

          <!--begin::Table body-->
          <tbody>
            <template v-for="(item, index) in list" :key="index">
              <tr>
                <td>
                  <div class="d-flex align-items-center">
                    <!--begin::Name-->
                    <div class="d-flex justify-content-start flex-column">
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary mb-1 fs-6"
                        >{{ item.user.name }}</a
                      >

                      <a
                        href="#"
                        class="text-muted text-hover-primary fw-semibold text-muted d-block fs-7"
                      >
                        {{ item.user.email }}
                      </a>
                    </div>
                    <!--end::Name-->
                  </div>
                </td>

                <td class="text-muted fw-semibold text-end">
                  {{ item.technologies }}
                </td>

                <td class="text-center">
                  <span
                    :class="`badge-light-${item.status.color}`"
                    class="badge"
                    >{{ item.status.label }}</span
                  >
                </td>

                <td class="text-end">
                  <a
                    href="#"
                    class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
                  >
                    <KTIcon icon-name="folder" icon-class="fs-3" />
                  </a>
                </td>
              </tr>
            </template>
          </tbody>
          <!--end::Table body-->
        </table>
        <!--end::Table-->
      </div>
      <!--end::Table container-->
    </div>
    <!--begin::Body-->
  </div>
  <!--end::Tables Widget 10-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";

export default defineComponent({
  name: "kt-widget-10",
  components: {},
  props: {
    widgetClasses: String,
  },
  setup() {
    const list = [
      {
        user: {
          avatar: getAssetPath("media/avatars/300-6.jpg"),
          name: "RM-02-20250204-001",
          email: "2505-11103-2505-4358",
        },
        price: "$560,000",
        technologies: "Security 1",
        status: {
          label: "Incoming",
          color: "primary",
        },
      },
      {
        user: {
          state: "danger",
          name: "RM-03-20250204-001",
          email: "2505-11103-2505-4358",
        },
        price: "$2,000,000",
        technologies: "PIC Weighbridge",
        status: {
          label: "Weigh In",
          color: "primary",
        },
      },
      {
        user: {
          avatar: getAssetPath("media/avatars/300-1.jpg"),
          name: "RM-03-20250203-012",
          email: "2505-11103-2522-4358",
        },
        price: "$760,000",
        technologies: "PIC QC",
        status: {
          label: "Quality Check",
          color: "warning",
        },
      },
      {
        user: {
          avatar: getAssetPath("media/avatars/300-5.jpg"),
          name: "RM-02-20250101-012",
          email: "2505-11122-2522-4358",
        },
        price: "$257,000",
        technologies: "PIC Receiving",
        status: {
          label: "Receiving",
          color: "info",
        },
      },
      {
        user: {
          avatar: getAssetPath("media/avatars/300-5.jpg"),
          name: "RM-02-20250101-013",
          email: "2505-11122-2522-4348",
        },
        price: "$257,000",
        technologies: "PIC Receiving",
        status: {
          label: "Receiving",
          color: "info",
        },
      },
    ];

    return {
      list,
      getAssetPath,
    };
  },
});
</script>
