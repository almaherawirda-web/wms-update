<template>
  <div class="row g-5 g-xl-10 mb-5 mb-xl-10">
    <!-- Welcome message -->
    <div v-if="dashboardAccess.welcome_message" class="col-12">
      <div class="card h-md-100" dir="ltr">
        <div class="card-body d-flex flex-column flex-center">
          <div class="mb-2">
            <h1 class="fw-semibold text-gray-800 text-center lh-lg">
              Welcome to<br />
              <span class="fw-bolder"> Warehouse Management System</span>
            </h1>
            <div class="py-10 text-center">
              <KTIcon icon-name="truck" icon-class="fs-5tx text-primary" />
              <KTIcon icon-name="delivery-2" icon-class="fs-5tx text-info" />
              <KTIcon icon-name="delivery-3" icon-class="fs-5tx text-warning" />
              <KTIcon icon-name="element-11" icon-class="fs-5tx text-success" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- End -->

    <!-- Todo list -->
    <div v-if="dashboardAccess.todo" class="col-12 col-md-4">
      <ListsWidget3 widget-classes="mb-5 mb-xl-8"></ListsWidget3>
    </div>
    <!-- End -->

    <div class="col-12 col-md-8">
      <div class="row">
        <!-- Statisctic card -->
        <template v-if="dashboardAccess.statistic">
          <div class="col-12 col-md-6 mb-6">
            <div class="card">
              <div class="card-body">
                <div class="d-flex flex-stack">
                  <div class="d-flex align-items-center">
                    <div
                      class="d-flex flex-column flex-grow-1 my-lg-0 my-2 pr-3"
                    >
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary fs-1"
                        >0</a
                      >
                      <span class="text-muted fw-bold"
                        >Total Inventory Items</span
                      >
                    </div>
                  </div>
                  <div class="ms-1">
                    <div class="symbol symbol-40px">
                      <div class="symbol-label bg-primary">
                        <KTIcon
                          icon-name="abstract-42"
                          icon-class="fs-1 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 mb-6">
            <div class="card">
              <div class="card-body">
                <div class="d-flex flex-stack">
                  <div class="d-flex align-items-center">
                    <div
                      class="d-flex flex-column flex-grow-1 my-lg-0 my-2 pr-3"
                    >
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary fs-1"
                        >{{ incomingToday.total }}</a
                      >
                      <span class="text-muted fw-bold">Incoming Today</span>
                    </div>
                  </div>
                  <div class="ms-1">
                    <div class="symbol symbol-40px">
                      <div class="symbol-label bg-success">
                        <KTIcon
                          icon-name="truck"
                          icon-class="fs-1 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 mb-6">
            <div class="card">
              <div class="card-body">
                <div class="d-flex flex-stack">
                  <div class="d-flex align-items-center">
                    <div
                      class="d-flex flex-column flex-grow-1 my-lg-0 my-2 pr-3"
                    >
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary fs-1"
                        >100%</a
                      >
                      <span class="text-muted fw-bold">Warehouse Capacity</span>
                    </div>
                  </div>
                  <div class="ms-1">
                    <div class="symbol symbol-40px">
                      <div class="symbol-label bg-info">
                        <KTIcon
                          icon-name="home-3"
                          icon-class="fs-1 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6 mb-6">
            <div class="card">
              <div class="card-body">
                <div class="d-flex flex-stack">
                  <div class="d-flex align-items-center">
                    <div
                      class="d-flex flex-column flex-grow-1 my-lg-0 my-2 pr-3"
                    >
                      <a
                        href="#"
                        class="text-gray-900 fw-bold text-hover-primary fs-1"
                        >0</a
                      >
                      <span class="text-muted fw-bold">Low Stock Items</span>
                    </div>
                  </div>
                  <div class="ms-1">
                    <div class="symbol symbol-40px">
                      <div class="symbol-label bg-danger">
                        <KTIcon
                          icon-name="graph"
                          icon-class="fs-1 text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
        <!-- End -->

        <!-- Latest activity -->
        <div v-if="dashboardAccess.latest_activity" class="col-12">
          <LatestIncomingList
            widget-classes="mb-5 mb-xl-8"
            :latest-incoming-list="latestIncoming"
          />
        </div>
        <!-- End -->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import ListsWidget3 from "@/components/widgets/lists/Widget3.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useDashboardStore } from "@/services/dashboard/DashboardService";
import type {
  DashboardAccess,
  DashboardIncomingToday,
  DashboardLatestIncoming,
} from "@/services/dashboard/type";
import errorHandler from "@/services/ErrorService";
import LatestIncomingList from "@/components/widgets/tables/LatestIncomingList.vue";

export default defineComponent({
  name: "main-dashboard",
  components: {
    LatestIncomingList,
    KTIcon,
    ListsWidget3,
  },
  setup() {
    const dashboardStore = useDashboardStore();
    const dashboardAccess = ref<DashboardAccess>({
      welcome_message: false,
      todo: false,
      statistic: false,
      latest_activity: false,
    });
    const incomingToday = ref<DashboardIncomingToday>({
      total: 0,
    });
    const latestIncoming = ref<DashboardLatestIncoming[]>([]);

    const getDashboardAccess = () => {
      dashboardStore
        .getAccess()
        .then((response) => {
          dashboardAccess.value = response.data.data;

          if (dashboardAccess.value.statistic) {
            getIncomingToday();
            getLatestIncoming();
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getIncomingToday = () => {
      dashboardStore
        .getTotalIncomingToday()
        .then((response) => {
          incomingToday.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getLatestIncoming = () => {
      dashboardStore
        .getLatestIncoming()
        .then((response) => {
          latestIncoming.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDashboardAccess();
    });

    return {
      dashboardAccess,
      incomingToday,
      latestIncoming,
    };
  },
});
</script>
