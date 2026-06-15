const mainURL = "vendor";
const mainModule = "vendor";
const mainTitle = "Vendor";

const vendorRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `form`,
        name: `${mainModule}-form`,
        component: () => import("@/views/vendor/Form.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default vendorRoutes;
