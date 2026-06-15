const mainURL = "customer-delivery-orders";
const mainModule = "customer-delivery-order";
const mainTitle = "Sales Order";

const customerDeliveryOrderRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `list`,
        name: `${mainModule}-index`,
        component: () => import("@/views/customer-delivery-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            create: {
              url: `/${mainURL}/add`,
              label: "Add New",
              roles: ["sales"],
            },
          },
        },
      },
      {
        path: `daily`,
        name: `${mainModule}-daily`,
        component: () => import("@/views/customer-delivery-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `weekly`,
        name: `${mainModule}-weekly`,
        component: () => import("@/views/customer-delivery-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `monthly`,
        name: `${mainModule}-monthly`,
        component: () => import("@/views/customer-delivery-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/customer-delivery-order/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/customer-delivery-order/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
    ],
  },
];

export default customerDeliveryOrderRoutes;
