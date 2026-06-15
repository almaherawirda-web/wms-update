const mainURL = "material/types";
const mainModule = "material-type";
const mainTitle = "Material Type";

const materialTypeRoutes = [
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
        component: () => import("@/views/material-type/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            create: {
              url: `/${mainURL}/add`,
              label: "Add New",
            },
          },
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/material-type/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
            edit: {
              url: `/${mainURL}`,
              label: "Edit",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/material-type/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/material-type/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
    ],
  },
];

export default materialTypeRoutes;
