const mainURL = "print";
const mainModule = "print";
const mainTitle = "Print";

const printRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `preview`,
        name: `${mainModule}-preview`,
        component: () => import("@/views/incoming-transaction/Print.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default printRoutes;
