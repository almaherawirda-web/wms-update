const mainURL = "receiving-input";
const mainModule = "receiving-input";
const mainTitle = "Receiving";

const receivingInputRoutes = [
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
        component: () => import("@/views/receiving-input/Dashboard.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `truck`,
        name: `${mainModule}-truck`,
        component: () => import("@/views/receiving-input/Truck.vue"),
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
        component: () => import("@/views/receiving-input/QRCode.vue"),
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
        path: `document`,
        name: `${mainModule}-document`,
        component: () => import("@/views/receiving-input/Document.vue"),
        meta: {
          pageTitle: `${mainTitle} - Scan Incoming Document`,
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
        component: () => import("@/views/receiving-input/Detail.vue"),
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

export default receivingInputRoutes;
