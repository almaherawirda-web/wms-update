import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useConfigStore } from "@/stores/config";
import uomRoutes from "@/router/pages/uom";
import temperatureRoutes from "@/router/pages/temperature";
import zoneTypeRoutes from "@/router/pages/zone-type";
import warehouseGradeRoutes from "@/router/pages/warehouse-grade";
import warehouseTypeRoutes from "@/router/pages/warehouse-type";
import supplierRoutes from "@/router/pages/supplier";
import materialCategoryRoutes from "@/router/pages/material-category";
import groupRoutes from "@/router/pages/group";
import companyRoutes from "@/router/pages/company";
import factoryRoutes from "@/router/pages/factory";
import materialSpecificationRoutes from "@/router/pages/material-specification";
import warehouseRoutes from "@/router/pages/warehouse";
import palletRoutes from "@/router/pages/pallet";
import palletTransactionRoutes from "@/router/pages/pallet-transactions";
import supplierTypeRoutes from "@/router/pages/supplier-type";
import materialRoutes from "@/router/pages/material";
import purchaseOrderRoutes from "@/router/pages/purchase-order";
import receivingTransactionRoutes from "@/router/pages/receiving-transaction";
import receivingInputRoutes from "@/router/pages/receiving-input";
import incomingTransactionRoutes from "@/router/pages/incoming-transaction";
import warehouseLocationRoutes from "@/router/pages/warehouse-location";
import forkliftOperation from "@/router/pages/forklift-operation";
import productionStagingAreaRoutes from "@/router/pages/production-staging-area";
import forkliftRoutes from "@/router/pages/forklift";
import productionOrderRoutes from "@/router/pages/production-order";
import psaOperationRoutes from "@/router/pages/psa-operation";
import palletCategoryRoutes from "@/router/pages/pallet-category";
import warehouseFreshMilkRoutes from "@/router/pages/warehouse-fresh-milk";
import finishedGoodsRoutes from "@/router/pages/finished-goods";
import dispatchOrderRoutes from "@/router/pages/dispatch-order";
import palletizerOperationRoutes from "@/router/pages/palletizer-operation";
import forkliftTypeRoutes from "@/router/pages/forklift-type";
import warehouseLocationFinishedGoodsRoutes from "@/router/pages/warehouse-location-finished-goods";
import warehouseRawMaterialRoutes from "@/router/pages/warehouse-raw-material";
import samplingProductRoutes from "@/router/pages/sampling-product";
import isolationPalletRoutes from "@/router/pages/isolation-pallet";
import qualityCheckPalletRoutes from "@/router/pages/quality-check-pallet";
import customerDeliveryOrderRoutes from "@/router/pages/customer-delivery-order";
import dispatchInputRoutes from "@/router/pages/dispatch-input";
import customerCompanyRoutes from "@/router/pages/customer-company";
import cargoTypeRoutes from "@/router/pages/cargo-type";
import group2Routes from "@/router/pages/group2";
import company2Routes from "@/router/pages/company2";
import factory2Routes from "@/router/pages/factory2";
import transportVehicleRoutes from "@/router/pages/transport-vehicle";
import materialFormTypeRoutes from "@/router/pages/material-form-type";
import stagingAreaRoutes from "@/router/pages/staging-area";
import materialTypeRoutes from "@/router/pages/material-type";
import formulaRoomRoutes from "@/router/pages/formula-room";
import warehouseReportFreshMilkRoutes from "@/router/pages/warehouse-report-fresh-milk";
import warehouseSummaryRoutes from "@/router/pages/warehouse-summary";
import prodGcsRoutes from "@/router/pages/prod-gcs";
import configurationRoutes from "@/router/pages/configuration";
import receivingFlowConfigRoutes from "@/router/pages/receiving-flow-config";
import specialLocationRoutes from "@/router/pages/special-location";
import vendorRoutes from "@/router/pages/vendor";
import printRoutes from "@/router/pages/print";
import i18n from "@/core/plugins/i18n";
import userRoutes from "@/router/pages/user";
import roleRoutes from "@/router/pages/role";
import permissionRoutes from "@/router/pages/permission";
import rolePermissionRoutes from "@/router/pages/role-permission";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/dashboard",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
      roles: [
        "root",
        "admin",
        "factory_operator",
        "factory_security",
        "factory_weighbridge",
        "factory_quality_check",
        "factory_receiving",
        "factory_psa",
        "factory_spv",
        "factory_forklift",
        "factory_palletizer",
        "factory_finished_goods_quality_check",
        "factory_loading",
        "sales",
        "ppic",
        "factory_ppic",
      ],
    },
    children: [
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard",
          breadcrumbs: ["Dashboards"],
        },
      },
      ...uomRoutes,
      ...temperatureRoutes,
      ...zoneTypeRoutes,
      ...warehouseGradeRoutes,
      ...warehouseTypeRoutes,
      ...supplierRoutes,
      ...materialCategoryRoutes,
      ...groupRoutes,
      ...companyRoutes,
      ...factoryRoutes,
      ...materialSpecificationRoutes,
      ...warehouseRoutes,
      ...palletRoutes,
      ...palletTransactionRoutes,
      ...supplierTypeRoutes,
      ...materialRoutes,
      ...purchaseOrderRoutes,
      ...incomingTransactionRoutes,
      ...receivingTransactionRoutes,
      ...warehouseLocationRoutes,
      ...productionStagingAreaRoutes,
      ...forkliftRoutes,
      ...productionOrderRoutes,
      ...palletCategoryRoutes,
      ...warehouseFreshMilkRoutes,
      ...finishedGoodsRoutes,
      ...dispatchOrderRoutes,
      ...forkliftTypeRoutes,
      ...warehouseLocationFinishedGoodsRoutes,
      ...warehouseRawMaterialRoutes,
      ...samplingProductRoutes,
      ...isolationPalletRoutes,
      ...qualityCheckPalletRoutes,
      ...customerDeliveryOrderRoutes,
      ...customerCompanyRoutes,
      ...cargoTypeRoutes,
      ...transportVehicleRoutes,
      ...materialFormTypeRoutes,
      ...stagingAreaRoutes,
      ...materialTypeRoutes,
      ...formulaRoomRoutes,
      ...warehouseReportFreshMilkRoutes,
      ...warehouseSummaryRoutes,
      ...prodGcsRoutes,
      ...configurationRoutes,
      ...receivingFlowConfigRoutes,
      ...specialLocationRoutes,
      ...userRoutes,
      ...roleRoutes,
      ...permissionRoutes,
      ...rolePermissionRoutes,
      ...group2Routes,
      ...company2Routes,
      ...factory2Routes,

    ],
  },
  {
    path: "/",
    redirect: "/material-dashboard",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
      roles: ["root", "admin"],
    },
    children: [
      {
        path: "/material-dashboard",
        name: "material-dashboard",
        component: () => import("@/views/MaterialDashboard.vue"),
        meta: {
          pageTitle: "rm_pm_dashboard",
          breadcrumbs: ["RM & PM Dashboards"],
        },
      },
    ],
  },
  {
    path: "/",
    redirect: "/finished-good-dashboard",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
      roles: ["root", "admin"],
    },
    children: [
      {
        path: "/finished-good-dashboard",
        name: "finished-good-dashboard",
        component: () => import("@/views/FinishedGoodDashboard.vue"),
        meta: {
          pageTitle: "fg_dashboard",
          breadcrumbs: ["Finished Good Dashboards"],
        },
      },
    ],
  },

  {
    path: "/",
    redirect: "/vendor/form",
    component: () => import("@/layouts/vendor/Layout.vue"),
    children: [...vendorRoutes],
  },

  {
    path: "/",
    redirect: "/print",
    component: () => import("@/layouts/print/Layout.vue"),
    children: [...printRoutes],
  },
  {
    path: "/",
    redirect: "/dispatch-input",
    component: () => import("@/layouts/receiving/Layout.vue"),
    meta: {
      middleware: "auth",
      roles: ["factory_security", "factory_weighbridge", "factory_loading"],
    },
    children: [...dispatchInputRoutes],
  },
  {
    path: "/",
    redirect: "/forklift-operation",
    component: () => import("@/layouts/receiving/Layout.vue"),
    meta: {
      middleware: "auth",
      roles: ["factory_forklift"],
    },
    children: [...forkliftOperation],
  },
  {
    path: "/",
    redirect: "/psa-operation",
    component: () => import("@/layouts/receiving/Layout.vue"),
    meta: {
      middleware: "auth",
      roles: ["factory_psa"],
    },
    children: [...psaOperationRoutes],
  },
  {
    path: "/",
    redirect: "/palletizer-operation",
    component: () => import("@/layouts/workstation/Layout.vue"),
    meta: {
      middleware: "auth",
      roles: ["factory_palletizer"],
    },
    children: [...palletizerOperationRoutes],
  },

  {
    path: "/",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
      roles: ["root", "admin"],
    },
    children: [
      {
        path: "/workstation2",
        name: "workstation",
        component: () => import("@/views/workstation/Workstation2.vue"),
        meta: {
          pageTitle: "Workstation 2",
          breadcrumbs: ["Workstation"],
          hideSidebar: true,
          sidebarGroup: "workstation",
        },
      },
    ],
  },

  {
    path: "/",
    component: () => import("@/layouts/default-layout/DefaultLayout.vue"),
    meta: {
      middleware: "auth",
      roles: ["root", "admin"],
    },
    children: [
      {
        path: "/organitation",
        name: "organitation",
        component: () => import("@/views/organitation/Index.vue"),
        meta: {
          pageTitle: "Organitation",
          breadcrumbs: ["Organitation"],
        },
      },
    ],
  },

  {
        path: "/group-detail",
        name: "group-detail",
        component: () => import("@/components/pages/organitation/group/Detail.vue"),
        meta: {
          pageTitle: "Group Detail",
        },
      },

  {
    path: "/",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "/login",
        name: "login",
        component: () => import("@/views/auth/Login.vue"),
        meta: {
          pageTitle: "Login WMS",
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/SystemLayout.vue"),
    children: [
      {
        // the 404 route, when none of the above matches
        path: "/404",
        name: "404",
        component: () => import("@/views/error/Error404.vue"),
        meta: {
          pageTitle: "Error 404",
        },
      },
      {
        path: "/500",
        name: "500",
        component: () => import("@/views/error/Error500.vue"),
        meta: {
          pageTitle: "Error 500",
        },
      },
    ],
  },

  {
    path: "/",
    redirect: "/receiving-input",
    component: () => import("@/layouts/receiving/Layout.vue"),
    meta: {
      middleware: "auth",
      roles: [
        "factory_operator",
        "factory_security",
        "factory_weighbridge",
        "factory_quality_check",
        "factory_receiving",
      ],
    },
    children: [...receivingInputRoutes],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    // If the route has a hash, scroll to the section with the specified ID; otherwise, scroll to the top of the page.
    if (to.hash) {
      return {
        el: to.hash,
        top: 80,
        behavior: "smooth",
      };
    } else {
      return {
        top: 0,
        left: 0,
        behavior: "smooth",
      };
    }
  },
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const configStore = useConfigStore();
  const { t, te } = i18n.global;

  const translate = (text: string) => {
    if (te(text)) {
      return t(text);
    } else {
      return text;
    }
  };

  // current page view title
  document.title = `${translate(String(to.meta.pageTitle ?? ""))} - ${
    import.meta.env.VITE_APP_NAME
  }`;

  // reset config to initial state
  configStore.resetLayoutConfig();

  // verify auth token before each page change on the different path
  if (to.path !== from.path) {
    if (from.path !== "/login") {
      authStore.me();
    }
  }

  // before page access check if page requires authentication
  if (to.meta.middleware == "auth") {
    if (authStore.isAuthenticated) {
      const storedUser = authStore.getUserInformation();
      if (storedUser) {
        const userInformation = JSON.parse(storedUser);
        const userRole = userInformation.role;

        if (to.meta.roles && !(to.meta.roles as string[]).includes(userRole)) {
          return next({ name: "404" });
        }
      }

      next();
    } else {
      next({ name: "login" });
    }
  } else {
    next();
  }
});

export default router;
