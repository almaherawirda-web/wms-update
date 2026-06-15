const mainURL = "pallets";
const mainModule = "pallet";
const mainTitle = "Pallet";

const palletRoutes = [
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
        component: () => import("@/views/pallet/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `summary`,
        name: `${mainModule}-summary`,
        component: () => import("@/views/pallet/Summary.vue"),
        meta: {
          pageTitle: `Detail Pallet on Material`,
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
        component: () => import("@/views/pallet/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
          tools: {
            back: {
              url: `/pallet/list`,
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
        component: () => import("@/views/pallet/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/pallet/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
    ],
  },
  {
    path: `/pallet`,
    name: `${mainModule}-list`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `list`,
        name: `${mainModule}-list-all`,
        component: () => import("@/views/pallet/List.vue"),
        meta: {
          pageTitle: `All Pallet List`,
          tools: {
            create: {
              url: `/${mainURL}/add`,
              label: "Add New",
            },
          },
        },
      },
      {
        path: `list-rm`,
        name: `${mainModule}-list-rm`,
        component: () => import("@/views/pallet/ListType.vue"),
        meta: {
          pageTitle: `Raw Material Pallet List`,
        },
      },
      {
        path: `list-pm`,
        name: `${mainModule}-list-pm`,
        component: () => import("@/views/pallet/ListType.vue"),
        meta: {
          pageTitle: `Packaging Material Pallet List`,
        },
      },
      {
        path: `list-fg`,
        name: `${mainModule}-list-fg`,
        component: () => import("@/views/pallet/ListType.vue"),
        meta: {
          pageTitle: `Finished Good Pallet List`,
        },
      },
    ],
  },
];

export default palletRoutes;
