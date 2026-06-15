import type { MenuItem } from "@/layouts/default-layout/config/types";

const MainMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
        permission: "dashboard",
      },
      {
        heading: "rm_pm_dashboard",
        route: "/material-dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
        permission: "dashboard.material",
      },
      {
        heading: "fg_dashboard",
        route: "/finished-good-dashboard",
        keenthemesIcon: "element-11",
        bootstrapIcon: "bi-app-indicator",
        permission: "dashboard.finished_goods",
      },
      {
        heading: "incoming_transaction_today",
        route: "/incoming-transactions/daily",
        keenthemesIcon: "delivery-time",
        bootstrapIcon: "bi-app-indicator",
        permission: "dashboard.incoming_transaction.daily",
      },
      {
        heading: "incoming_truck_list",
        route: "/receiving-transactions/today",
        keenthemesIcon: "delivery",
        bootstrapIcon: "bi-app-indicator",
        permission: "receiving_transaction.today",
      },
      {
        heading: "order_task",
        route: "/forklift-operation",
        keenthemesIcon: "logistic",
        bootstrapIcon: "bi-app-indicator",
        permission: "forklift_operation",
      },
      {
        heading: "psa_monitoring",
        route: "/psa-operation/monitoring",
        keenthemesIcon: "graph-2",
        bootstrapIcon: "bi-app-indicator",
        permission: "psa_monitoring",
      },
      {
        heading: "delivery_order",
        route: "/psa-operation/delivery-order",
        keenthemesIcon: "delivery-2",
        bootstrapIcon: "bi-app-indicator",
        permission: "psa_delivery_order",
      },
      {
        heading: "pallet_in",
        route: "/palletizer-operation",
        keenthemesIcon: "delivery-2",
        bootstrapIcon: "bi-app-indicator",
        permission: "palletizer",
      },
    ],
  },

  // Form
  {
    heading: "form",
    route: "/",
    pages: [
      {
        heading: "receiving",
        route: "/receiving-input",
        keenthemesIcon: "delivery-3",
        bootstrapIcon: "bi-app-indicator",
        permission: "form.receiving",
      },
      {
        heading: "dispatch",
        route: "/dispatch-input",
        keenthemesIcon: "delivery-2",
        bootstrapIcon: "bi-app-indicator",
        permission: "form.dispatch",
      },
    ],
  },

  // Sampling
  {
    heading: "sampling",
    route: "/",
    pages: [
      {
        heading: "sampling_product",
        route: "/sampling-products",
        keenthemesIcon: "test-tubes",
        bootstrapIcon: "bi-app-indicator",
        permission: "sampling.product",
      },
      {
        heading: "isolation_pallet",
        route: "/isolation-pallets",
        keenthemesIcon: "parcel",
        bootstrapIcon: "bi-app-indicator",
        permission: "sampling.isolation_pallet",
      },
      {
        heading: "qc_pallet",
        route: "/quality-check-pallets",
        keenthemesIcon: "security-check",
        bootstrapIcon: "bi-app-indicator",
        permission: "sampling.check_pallet",
      },
    ],
  },

  // Transaction
  {
    heading: "transaction",
    route: "/",
    pages: [
      {
        sectionTitle: "purchase_order",
        route: "/purchase-orders",
        keenthemesIcon: "purchase",
        bootstrapIcon: "bi-app-indicator",
        permission: "purchase_order",
        sub: [
          {
            heading: "all",
            route: "/purchase-orders/list",
            permission: "purchase_order.list",
          },
          {
            heading: "month",
            route: "/purchase-orders/monthly",
            permission: "purchase_order.list.monthly",
          },
          {
            heading: "week",
            route: "/purchase-orders/weekly",
            permission: "purchase_order.list.weekly",
          },
          {
            heading: "today",
            route: "/purchase-orders/daily",
            permission: "purchase_order.list.daily",
          },
        ],
      },
      {
        sectionTitle: "incoming_transaction",
        route: "/incoming-transactions",
        keenthemesIcon: "delivery",
        bootstrapIcon: "bi-app-indicator",
        permission: "incoming_transaction",
        sub: [
          {
            heading: "all",
            route: "/incoming-transactions/list",
            permission: "incoming_transaction.list",
          },
          {
            heading: "month",
            route: "/incoming-transactions/monthly",
            permission: "incoming_transaction.list.monthly",
          },
          {
            heading: "week",
            route: "/incoming-transactions/weekly",
            permission: "incoming_transaction.list.weekly",
          },
          {
            heading: "today",
            route: "/incoming-transactions/daily",
            permission: "incoming_transaction.daily",
          },
          {
            heading: "multiple_po_delivery",
            route: "/incoming-transactions/multiple-po-delivery",
          },
        ],
      },
      {
        sectionTitle: "receiving_transaction",
        route: "/receiving-transactions",
        keenthemesIcon: "delivery-3",
        bootstrapIcon: "bi-app-indicator",
        permission: "receiving_transaction",
        sub: [
          {
            heading: "all",
            route: "/receiving-transactions/list",
            permission: "receiving_transaction.list",
          },
          {
            heading: "today",
            route: "/receiving-transactions/today",
            permission: "receiving_transaction.list.daily",
          },
          {
            heading: "scan_receiving",
            route: "/receiving-transactions/scan",
            permission: "receiving_transaction.scan",
          },
        ],
      },
    ],
  },

  // Production
  {
    heading: "production",
    route: "/",
    pages: [
      {
        sectionTitle: "production_order",
        route: "/production-orders",
        keenthemesIcon: "handcart",
        bootstrapIcon: "bi-app-indicator",
        permission: "production_order",
        sub: [
          {
            heading: "order_number",
            route: "/production-orders/number",
            permission: "production_order.order_number",
          },
          {
            heading: "material_request",
            route: "/production-orders/list",
            permission: "production_order.material_request",
          },
        ],
      },
      {
        heading: "production_area",
        route: "/prod/production-area",
        keenthemesIcon: "setting-2",
        bootstrapIcon: "bi-app-indicator",
        permission: "production_area",
      },
      {
        sectionTitle: "psa",
        route: "/production-staging-areas",
        keenthemesIcon: "package",
        bootstrapIcon: "bi-app-indicator",
        permission: "psa",
        sub: [
          {
            heading: "list",
            route: "/production-staging-areas/list",
            permission: "psa.list",
          },
          {
            heading: "material_type",
            route: "/production-staging-area-material-types",
            permission: "psa.material_type",
          },
        ],
      },
      {
        sectionTitle: "formula_room",
        route: "/formula-rooms",
        keenthemesIcon: "test-tubes",
        bootstrapIcon: "bi-app-indicator",
        permission: "formula_room",
        sub: [
          {
            heading: "list",
            route: "/formula-rooms/list",
            permission: "formula_room.list",
          },
        ],
      },
    ],
  },

  {
    heading: "Work Station",
    route: "/dashboard",
    pages: [
      {
        heading: "Work Station 2",
        route: "/workstation2",
        keenthemesIcon: "chart",
      },
    ],
  },

  {
    heading: "Organitation",
    route: "/organitation",
    pages: [
      {
        heading: "Organitation",
        route: "/organitation",
        keenthemesIcon: "element-11",
      },
    ],
  },

  // Finished Goods
  {
    heading: "finished_goods",
    route: "/",
    pages: [
      {
        sectionTitle: "production_list",
        route: "/finished-goods",
        keenthemesIcon: "purchase",
        bootstrapIcon: "bi-app-indicator",
        permission: "production_list",
        sub: [
          {
            heading: "warehouse_booking",
            route: "/finished-goods/booking",
            permission: "production_list.warehouse_booking",
          },
          {
            heading: "palletizer",
            route: "/finished-goods/list",
            permission: "production_list.palletizer",
          },
          {
            heading: "pallet_list",
            route: "/finished-goods/pallet",
            permission: "production_list.pallet_list",
          },
        ],
      },
      {
        sectionTitle: "sales_order",
        route: "/customer-delivery-order",
        keenthemesIcon: "delivery",
        bootstrapIcon: "bi-app-indicator",
        permission: "sales_order",
        sub: [
          {
            heading: "all",
            route: "/customer-delivery-orders/list",
            permission: "sales_order.list",
          },
          {
            heading: "month",
            route: "/customer-delivery-orders/monthly",
            permission: "sales_order.list.monthly",
          },
          {
            heading: "week",
            route: "/customer-delivery-orders/weekly",
            permission: "sales_order.list.weekly",
          },
          {
            heading: "today",
            route: "/customer-delivery-orders/daily",
            permission: "sales_order.list.daily",
          },
        ],
      },
      {
        sectionTitle: "dispatch_order",
        route: "/dispatch-order",
        keenthemesIcon: "delivery-3",
        bootstrapIcon: "bi-app-indicator",
        permission: "dispatch_order",
        sub: [
          {
            heading: "all",
            route: "/dispatch-orders/list",
            permission: "dispatch_order.list",
          },
          {
            heading: "month",
            route: "/dispatch-orders/monthly",
            permission: "dispatch_order.list.monthly",
          },
          {
            heading: "week",
            route: "/dispatch-orders/weekly",
            permission: "dispatch_order.list.weekly",
          },
          {
            heading: "today",
            route: "/dispatch-orders/daily",
            permission: "dispatch_order.list.daily",
          },
        ],
      },
      {
        sectionTitle: "staging_area",
        route: "/staging-area",
        keenthemesIcon: "lots-shopping",
        bootstrapIcon: "bi-app-indicator",
        permission: "staging_area",
        sub: [
          {
            heading: "all",
            route: "/staging-areas",
            permission: "staging_area.list",
          },
        ],
      },
    ],
  },

  // System
  {
    heading: "system",
    route: "/",
    pages: [
      {
        sectionTitle: "warehouse",
        route: "/warehouse",
        keenthemesIcon: "archive",
        bootstrapIcon: "bi-layers",
        permission: "warehouse",
        sub: [
          {
            heading: "summary",
            route: "/warehouse/summary",
            badgeText: "New",
            badgeColor: "badge-primary",
            permission: "warehouse.summary",
          },
          {
            heading: "location_raw_material",
            route: "/warehouse/locations",
            permission: "warehouse.raw_material_location",
          },
          {
            heading: "location_finished_goods",
            route: "/warehouse/location-finished-goods",
            permission: "warehouse.finished_goods_location",
          },
          {
            sectionTitle: "report",
            route: "/warehouse/report",
            permission: "warehouse.report",
            sub: [
              {
                heading: "fresh_milk",
                route: "/warehouse/report-fresh-milks",
                permission: "warehouse.report.fresh_milk",
              },
            ],
          },
          {
            sectionTitle: "receiving",
            route: "/warehouse/receiving",
            permission: "warehouse.receiving",
            sub: [
              {
                heading: "raw_material",
                route: "/warehouse/raw-materials",
                permission: "warehouse.receiving.raw_material",
              },
              {
                heading: "fresh_milk",
                route: "/warehouse/fresh-milks",
                permission: "warehouse.receiving.fresh_milk",
              },
            ],
          },
          {
            sectionTitle: "configuration",
            route: "/warehouse/configuration",
            permission: "warehouse.config",
            sub: [
              {
                heading: "list",
                route: "/warehouses",
                permission: "warehouse.config.list",
              },
              {
                heading: "type",
                route: "/warehouse/types",
                permission: "warehouse.config.type",
              },
              {
                heading: "grade",
                route: "/warehouse/grades",
                permission: "warehouse.config.grade",
              },
              {
                heading: "Special Location",
                route: "/warehouse/special-locations",
                permission: "warehouse.config.grade",
              },
            ],
          },
        ],
      },
      {
        sectionTitle: "pallet",
        route: "/pallet",
        keenthemesIcon: "delivery-2",
        bootstrapIcon: "bi-layers",
        permission: "pallet",
        sub: [
          {
            heading: "summary",
            route: "/pallets",
            permission: "pallet.summary",
          },
          {
            heading: "list",
            route: "/pallet/list",
            permission: "pallet.list",
          },
          {
            heading: "rm_pallet",
            route: "/pallet/list-rm",
            permission: "pallet.list.raw_material",
          },
          {
            heading: "pm_pallet",
            route: "/pallet/list-pm",
            permission: "pallet.list.packaging_material",
          },
          {
            heading: "fg_pallet",
            route: "/pallet/list-fg",
            permission: "pallet.list.finished_goods",
          },
          {
            sectionTitle: "configuration",
            route: "/pallet/configuration",
            permission: "pallet.list.config.category",
            sub: [
              {
                heading: "category",
                route: "/pallet/categories",
                permission: "pallet.list.config.category",
              },
            ],
          },
        ],
      },
      {
        sectionTitle: "material",
        route: "/material",
        keenthemesIcon: "abstract-26",
        bootstrapIcon: "bi-layers",
        permission: "material",
        sub: [
          {
            heading: "category",
            route: "/material/categories",
            permission: "material.category",
          },
          {
            heading: "sku",
            route: "/materials",
            permission: "material.list",
          },
          {
            heading: "type",
            route: "/material/types",
            permission: "material.type",
          },
          {
            heading: "specification",
            route: "/material/specifications",
            permission: "material.specification",
          },
          {
            heading: "form_type",
            route: "/material/form-types",
            permission: "material.form_type",
          },
        ],
      },
      {
        sectionTitle: "forklift",
        route: "/forklift",
        keenthemesIcon: "logistic",
        bootstrapIcon: "bi-layers",
        permission: "forklift",
        sub: [
          {
            heading: "list",
            route: "/forklifts",
            permission: "forklift.list",
          },
          {
            heading: "type",
            route: "/forklift/types",
            permission: "forklift.type",
          },
        ],
      },
      {
        sectionTitle: "supplier",
        route: "/supplier",
        keenthemesIcon: "crown",
        bootstrapIcon: "bi-layers",
        permission: "supplier",
        sub: [
          {
            heading: "list",
            route: "/suppliers",
            permission: "supplier.list",
          },
          {
            heading: "type",
            route: "/supplier/types",
            permission: "supplier.type",
          },
        ],
      },
      {
        sectionTitle: "organization",
        route: "/org",
        keenthemesIcon: "safe-home",
        bootstrapIcon: "bi-layers",
        permission: "organization",
        sub: [
          {
            heading: "group",
            route: "/org/groups",
            permission: "organization.group",
          },
          {
            heading: "company",
            route: "/org/companies",
            permission: "organization.company",
          },
          {
            heading: "factory",
            route: "/org/factories",
            permission: "organization.factory",
          },
          {
            heading: "customer",
            route: "/org/customers",
            permission: "organization.customer",
          },
        ],
      },
      {
        heading: "cargo_type",
        route: "/cargo-types",
        keenthemesIcon: "trailer",
        bootstrapIcon: "bi-printer",
        permission: "cargo_type",
      },
      {
        heading: "transport_vehicle",
        route: "/transport-vehicles",
        keenthemesIcon: "car-2",
        bootstrapIcon: "bi-printer",
        permission: "transport_vehicle",
      },
      {
        heading: "unit_of_measurement",
        route: "/uom",
        keenthemesIcon: "element-2",
        bootstrapIcon: "bi-printer",
        permission: "unit_of_measurement",
      },
      {
        heading: "receiving_config_flow",
        route: "/receiving-flow-configs",
        keenthemesIcon: "setting-4",
        bootstrapIcon: "bi-printer",
        permission: "unit_of_measurement",
      },

      {
        sectionTitle: "user_access",
        route: "/access",
        keenthemesIcon: "user-square",
        bootstrapIcon: "bi-layers",
        permission: "organization",
        sub: [
          {
            heading: "user",
            route: "/access/users",
            permission: "organization.group",
          },
          {
            heading: "role",
            route: "/access/roles",
            permission: "organization.group",
          },
          {
            heading: "permission",
            route: "/access/permissions",
            permission: "organization.group",
          },
          {
            heading: "role_permission",
            route: "/access/role-permissions",
            permission: "organization.group",
          },
        ],
      },
    ],
  },

  // Configuration
  {
    heading: "configuration",
    route: "/",
    pages: [
      {
        sectionTitle: "website",
        route: "/website",
        keenthemesIcon: "setting-3",
        bootstrapIcon: "bi-layers",
        permission: "website",
        sub: [
          {
            heading: "general",
            route: "/config/website/general",
            permission: "website.general",
          },
          {
            heading: "appearance",
            route: "/config/website/appearance",
            permission: "website.appearance",
          },
        ],
      },
      {
        sectionTitle: "data_import",
        route: "/import",
        keenthemesIcon: "note-2",
        bootstrapIcon: "bi-layers",
        permission: "data_import",
        sub: [
          {
            heading: "material_sku",
            route: "/import/material",
            permission: "data_import.material_sku",
          },
        ],
      },
    ],
  },
];

export default MainMenuConfig;
