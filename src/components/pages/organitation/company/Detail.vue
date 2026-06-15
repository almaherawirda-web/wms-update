<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ companyList.name }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Adress</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ companyList.address }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">City</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ companyList.city }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Email</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ companyList.contact_number }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="companyList.is_active" class="badge badge-success"
            >Active</span
          >
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong
            >{{ $dateFormat(companyList.created_at) }}
            {{ $timeFormat(companyList.created_at) }}</strong
          ></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong
            >{{ $dateFormat(companyList.updated_at) }}
            {{ $timeFormat(companyList.updated_at) }}</strong
          ></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, type PropType, ref } from "vue";
import { useGroupStore } from "@/services/organitation/organitation";
import type { Company } from "@/services/organitation/type";
import { useRoute } from "vue-router";

export default defineComponent({
  name: "group-list",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup() {
    const route = useRoute();
    const groupStore = useGroupStore();

    const companyList = ref<Company>({
      name: "",
      address: "",
      city: "",
      contact_number: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    const getDetail = () => {
      console.log("UUID:", route.params.uuid);

      groupStore
        .detailCompany(route.params.uuid as string)
        .then((response) => {
          console.log(response.data);
          companyList.value = response.data.data;
        });
    };

    onMounted(() => {
      getDetail();
    });

    return {
      companyList,
    };
  },
});
</script>


