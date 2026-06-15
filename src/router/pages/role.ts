const mainURL = "access/roles";
const mainModule = "role";
const mainTitle = "Role";

const roleRoutes = [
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
        component: () => import("@/views/role/Index.vue"),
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
        component: () => import("@/views/role/Add.vue"),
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
        component: () => import("@/views/role/Detail.vue"),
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
        component: () => import("@/views/role/Edit.vue"),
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

export default roleRoutes;
