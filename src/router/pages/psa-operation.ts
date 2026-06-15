const mainURL = "psa-operation";
const mainModule = "psa-operation";
const mainTitle = "PSA Operation";

const psaOperationRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: ``,
        name: `${mainModule}-index`,
        component: () => import("@/views/psa-operation/Monitoring.vue"),
        meta: {
          pageTitle: `Monitoring`,
        },
      },
      {
        path: `monitoring`,
        name: `${mainModule}-index`,
        component: () => import("@/views/psa-operation/Monitoring.vue"),
        meta: {
          pageTitle: `Monitoring`,
        },
      },
      {
        path: `delivery-order`,
        name: `${mainModule}-delivery-order`,
        component: () => import("@/views/psa-operation/DeliveryOrderList.vue"),
        meta: {
          pageTitle: `Delivery Order`,
        },
      },
      {
        path: `delivery-order/receive`,
        name: `${mainModule}-delivery-order-receive`,
        component: () =>
          import("@/views/psa-operation/DeliveryOrderListReceive.vue"),
        meta: {
          pageTitle: `Delivery Order Receive`,
        },
      },
    ],
  },
];

export default psaOperationRoutes;
