const mainURL = "receiving-flow-configs";
const mainModule = "receiving-flow-config";
const mainTitle = "Receiving Flow Config";

const receivingFlowConfigRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: "",
        name: `${mainModule}-index`,
        component: () => import("@/views/receiving-flow-config/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: ":uuid",
        name: `${mainModule}-detail`,
        component: () => import("@/views/receiving-flow-config/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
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

export default receivingFlowConfigRoutes;
