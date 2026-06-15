<template>
  <div class="card mb-5 mb-xxl-8">
    <div class="card-body pb-0 pt-1">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-3 pt-5">
        <div class="flex-grow-1">
          <div
            class="d-flex justify-content-between align-items-start flex-wrap mb-2"
          >
            <div class="d-flex flex-column">
              <div class="d-flex align-items-center mb-2">
                <a
                  href="#"
                  class="text-gray-800 text-hover-primary fs-2 fw-bold me-1"
                  >{{ supplier.name }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="address-book" icon-class="fs-4 me-1" />
                  {{ supplier.contact_number }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="fasten" icon-class="fs-4 me-1" />
                  {{ supplier.contact_email }}
                </a>
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="shop" icon-class="fs-4 me-1" />
                  Manufacturer
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1 pe-8">
              <div class="d-flex flex-wrap">
                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <div class="fs-2 fw-bold">{{ supplierGrade }}</div>
                  </div>

                  <div class="fw-semibold fs-6 text-gray-500">Grade</div>
                </div>

                <div
                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center">
                    <div class="fs-2 fw-bold">{{ totalPurchaseOrder }}</div>
                  </div>

                  <div class="fw-semibold fs-6 text-gray-500">
                    Purchase Order
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="d-flex overflow-auto pt-3">
        <ul
          class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap"
        >
          <li v-for="tab in tabList" v-bind:key="tab.id" class="nav-item">
            <a
              :id="`${tab.id}`"
              href="#"
              class="nav-link text-active-primary me-6 pb-5"
              :class="[activeTab === tab.name ? 'active' : '']"
              @click.prevent="onSetActiveTab(tab.name)"
            >
              {{ tab.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <SupplierData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="supplier"
  />
  <SupplierSource
    v-if="activeTab === 'source'"
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  />
  <SupplierHistory
    v-if="activeTab === 'history'"
    widget-classes="mb-5 mb-xl-8"
    :data-id="id"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useSupplierStore } from "@/services/supplier/SupplierService";
import type { Supplier } from "@/services/supplier/type";
import SupplierData from "@/components/pages/supplier/SupplierData.vue";
import SupplierSource from "@/components/pages/supplier/SupplierSource.vue";
import SupplierHistory from "@/components/pages/supplier/SupplierHistory.vue";
import { getAssetPath } from "@/core/helpers/assets";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "supplier-detail",
  components: {
    SupplierData,
    SupplierSource,
    SupplierHistory,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;
    const activeTab = ref<string>("detail");
    const tabList = [
      {
        id: 1,
        classId: "supplier-detail",
        name: "detail",
        label: "Detail",
      },
      {
        id: 2,
        classId: "supplier-detail-source",
        name: "source",
        label: "Source",
      },
      {
        id: 3,
        classId: "supplier-detail-history",
        name: "history",
        label: "History",
      },
    ];
    const totalPurchaseOrder = ref(0);
    const supplierGrade = ref("-");

    const supplierStore = useSupplierStore();
    const supplier = ref<Supplier>({
      name: "",
      address: "",
      city: "",
      state: "",
      postal_code: "",
      capital_currency: "",
      capital_value: 0.0,
      worker: "",
      lead_time: "",
      business_scope: "",
      contact_number: "",
      contact_person: "",
      contact_email: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const onSetActiveTab = (tab: string) => {
      if (tab !== activeTab.value) {
        activeTab.value = tab;
        router.push({ query: { ...route.query, tab } });
      }
    };

    onMounted(() => {
      supplierStore
        .detailSupplier(id.toString())
        .then((response) => {
          supplier.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    });

    watch(
      () => route.query.tab,
      (newTab) => {
        if (newTab && tabList.some((tab) => tab.name === newTab)) {
          activeTab.value = newTab as string;
        }
      },
      { immediate: true }
    );

    return {
      id,
      supplier,
      totalPurchaseOrder,
      supplierGrade,
      getAssetPath,
      activeTab,
      tabList,
      onSetActiveTab,
    };
  },
});
</script>
