const mainURL = "finished-goods";
const mainModule = "finished-goods";
const mainTitle = "Finished Goods";

const finishedGoodsRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `list`,
        name: `${mainModule}-index`,
        component: () => import("@/views/finished-goods/Index.vue"),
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
        component: () => import("@/views/finished-goods/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/finished-goods/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `pallet`,
        name: `${mainModule}-pallet`,
        component: () => import("@/views/finished-goods/IndexPallet.vue"),
        meta: {
          pageTitle: `Pallet ${mainTitle}`,
        },
      },
      {
        path: `pallet-in`,
        name: `${mainModule}-pallet-in`,
        component: () => import("@/views/finished-goods/IndexPalletIn.vue"),
        meta: {
          pageTitle: `Pallet In ${mainTitle}`,
        },
      },
      {
        path: `booking`,
        name: `${mainModule}-booking`,
        component: () => import("@/views/finished-goods-booking/Index.vue"),
        meta: {
          pageTitle: `Warehouse Booking on ${mainTitle}`,
          tools: {
            create: {
              url: `/${mainURL}/booking/add`,
              label: "Add New",
            },
          },
        },
      },
      {
        path: `booking/:uuid`,
        name: `${mainModule}-booking-detail`,
        component: () => import("@/views/finished-goods-booking/Detail.vue"),
        meta: {
          pageTitle: `Detail Warehouse Booking`,
          tools: {
            back: {
              url: `/${mainURL}/booking`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `booking/add`,
        name: `${mainModule}-booking-add`,
        component: () => import("@/views/finished-goods-booking/Add.vue"),
        meta: {
          pageTitle: `Add New Booking`,
        },
      },
    ],
  },
];

export default finishedGoodsRoutes;
