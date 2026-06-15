const mainURL = "staging-areas";
const mainModule = "staging-area";
const mainTitle = "Staging Area";

const stagingAreaRoutes = [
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
        component: () =>
          import(`@/views/staging-area/finished-goods/Index.vue`),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
    ],
  },
];

export default stagingAreaRoutes;
