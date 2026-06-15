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
                  >{{ company.name }}</a
                >
              </div>

              <div class="d-flex flex-wrap fw-semibold fs-6 mb-4 pe-2">
                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="address-book" icon-class="fs-4 me-1" />
                  {{ company.contact_number }}
                </a>

                <a
                  href="#"
                  class="d-flex align-items-center text-gray-500 text-hover-primary me-5 mb-2"
                >
                  <KTIcon icon-name="fasten" icon-class="fs-4 me-1" />
                  {{ company.contact_email }}
                </a>
              </div>
            </div>
          </div>

          <div class="d-flex flex-wrap flex-stack">
            <div class="d-flex flex-column flex-grow-1 pe-8">
              <div class="d-flex flex-wrap">
                <!--                <div-->
                <!--                  class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"-->
                <!--                >-->
                <!--                  <div class="d-flex align-items-center">-->
                <!--                    <div class="fs-2 fw-bold">{{ totalPurchaseOrder }}</div>-->
                <!--                  </div>-->

                <!--                  <div class="fw-semibold fs-6 text-gray-500">-->
                <!--                    Purchase Order-->
                <!--                  </div>-->
                <!--                </div>-->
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
              @click="activeTab = tab.name"
            >
              {{ tab.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  <CompanyData
    v-if="activeTab === 'detail'"
    widget-classes="mb-5 mb-xl-8"
    :payloads="company"
  />
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { useRoute } from "vue-router";
import CompanyData from "@/components/pages/company/CompanyData.vue";
import errorHandler from "@/services/ErrorService";
import { useCompanyStore } from "@/services/company/CompanyService";
import type { Company } from "@/services/company/type";

export default defineComponent({
  name: "company-detail",
  components: { CompanyData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    const activeTab = ref("detail");
    const tabList = [
      {
        id: 1,
        classId: "company-detail",
        name: "detail",
        label: "Detail",
      },
    ];

    const companyStore = useCompanyStore();
    const company = ref<Company>({
      name: "",
      address: "",
      city: "",
      state: "",
      postal_code: "",
      contact_number: "",
      contact_person: "",
      contact_email: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    companyStore
      .detailCompany(id.toString())
      .then((response) => {
        company.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    return {
      id,
      company,
      activeTab,
      tabList,
    };
  },
});
</script>
