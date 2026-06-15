const mainURL = "dispatch-input";
const mainModule = "dispatch-input";
const mainTitle = "Dispatch";

const dispatchInputRoutes = [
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
        component: () => import("@/views/dispatch-input/Dashboard.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `truck`,
        name: `${mainModule}-truck`,
        component: () => import("@/views/dispatch-input/Truck.vue"),
        meta: {
          pageTitle: `${mainTitle} - Scan Truck`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `qrcode`,
        name: `${mainModule}-qrcode`,
        component: () => import("@/views/dispatch-input/QRCode.vue"),
        meta: {
          pageTitle: `${mainTitle} - Scan QRCode`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/dispatch-input/Detail.vue"),
        meta: {
          pageTitle: `${mainTitle} - Detail`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
          },
        },
      },
    ],
  },
];

export default dispatchInputRoutes;
