const mainURL = "access/permissions";
const mainModule = "permission";
const mainTitle = "Permission";

const permissionRoutes = [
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
        component: () => import("@/views/permission/Index.vue"),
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
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/permission/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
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
        component: () => import("@/views/permission/Detail.vue"),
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
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/permission/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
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

export default permissionRoutes;
