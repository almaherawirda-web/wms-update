<template>
  <div class="card">
    <div class="card-body">
      <table class="table table-row-dashed">
        <thead>
          <tr class="text-center">
            <th class="w-50 text-start text-muted">Material SKU</th>
            <th class="bg-light-primary">Full Pallet</th>
            <th class="bg-light-primary">Half Pallet</th>
            <th class="bg-light-primary">Remaining</th>
            <th class="bg-light-primary">Qty (kg)</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in payloads.materials" :key="index">
            <tr>
              <td class="fw-bold">
                <div class="d-flex gap-2">
                  <span class="cursor-pointer" @click="onSelectMaterial(item)">
                    {{ item.name }}
                  </span>
                  <span class="text-muted"> ({{ item.sku_code }}) </span>
                </div>
              </td>
              <td class="text-center">
                {{ $numberFormat(item.full_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.half_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.remaining ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.quantity ?? 0) }}
              </td>
            </tr>
          </template>
          <tr v-if="payloads.materials && payloads.materials.length < 1">
            <td colspan="5">No data.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div v-if="selectedMaterial.name" class="card mt-5">
    <div class="card-body">
      <table class="table table-row-dashed">
        <tbody>
          <tr>
            <td>
              <div class="d-flex gap-2 align-items-center">
                <KTIcon icon-name="element-1" icon-class="fs-2x" />
                <span class="fw-bolder fs-2">{{ selectedMaterial.name }}</span>
              </div>
            </td>
            <td class="w-25">
              <CompanyDropdown :placeholder="`Select Asset`" />
            </td>
          </tr>
        </tbody>
      </table>

      <table class="table table-row-dashed">
        <thead>
          <tr class="text-center">
            <th class="w-50 text-start text-muted">Location</th>
            <th class="bg-light-primary">Full Pallet</th>
            <th class="bg-light-primary">Half Pallet</th>
            <th class="bg-light-primary">Remaining</th>
            <th class="bg-light-primary">Qty (kg)</th>
          </tr>
        </thead>
        <tbody>
          <template
            v-for="(item, index) in selectedMaterial.locations"
            :key="index"
          >
            <tr>
              <td>
                <div class="d-flex gap-2">
                  <span class="text-muted">{{ item.level }}</span>
                  <span class="fw-bolder">{{ item.position }}</span>
                </div>
              </td>
              <td class="text-center">
                <span
                  class="cursor-pointer"
                  @click="onShowFull(item.position, selectedMaterial.sku_code)"
                  >{{ $numberFormat(item.full_pallet ?? 0) }}</span
                >
              </td>
              <td class="text-center">
                <span
                  class="cursor-pointer"
                  @click="onShowHalf(item.position, selectedMaterial.sku_code)"
                  >{{ $numberFormat(item.half_pallet ?? 0) }}</span
                >
              </td>
              <td class="text-center">
                <span>{{ $numberFormat(item.remaining ?? 0) }}</span>
              </td>
              <td class="text-center">
                <span>{{ $numberFormat(item.quantity ?? 0) }}</span>
              </td>
            </tr>
          </template>
          <tr
            v-if="
              selectedMaterial.locations &&
              selectedMaterial.locations.length < 1
            "
          >
            <td colspan="5">No data.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <SummaryDummyModal1
    v-if="showFullModal"
    :show="showFullModal"
    :location="selectedLocation"
    :sku="selectedSku"
    @close-modal="onCloseModal"
  />
  <SummaryDummyModal2
    v-if="showHalfModal"
    :show="showHalfModal"
    :location="selectedLocation"
    :sku="selectedSku"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type {
  SummaryMaterial,
  SummaryMaterialCategory,
} from "@/services/summary/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import CompanyDropdown from "@/components/pages/company/CompanyDropdown.vue";
import SummaryDummyModal1 from "@/components/pages/summary/dummy/SummaryDummyModal1.vue";
import SummaryDummyModal2 from "@/components/pages/summary/dummy/SummaryDummyModal2.vue";

export default defineComponent({
  name: "summary-material-list",
  components: {
    SummaryDummyModal2,
    SummaryDummyModal1,
    CompanyDropdown,
    KTIcon,
  },
  props: {
    payloads: {
      type: Object as () => SummaryMaterialCategory,
      required: true,
    },
  },
  setup() {
    const selectedMaterial = ref<SummaryMaterial>({
      uuid: "",
      name: "",
      sku_code: "",
      full_pallet: 0,
      half_pallet: 0,
      remaining: 0,
      quantity: 0,
      locations: [],
    });

    const selectedLocation = ref<string>("");
    const selectedSku = ref<string>("");
    const showFullModal = ref<boolean>(false);
    const showHalfModal = ref<boolean>(false);

    const onSelectMaterial = (item: any) => {
      selectedMaterial.value = { ...item };
    };

    const onShowFull = (location: string, sku: string) => {
      selectedLocation.value = location;
      selectedSku.value = sku;
      showFullModal.value = true;
    };

    const onShowHalf = (location: string, sku: string) => {
      selectedLocation.value = location;
      selectedSku.value = sku;
      showHalfModal.value = true;
    };

    const onCloseModal = () => {
      showFullModal.value = false;
      showHalfModal.value = false;
    };

    return {
      selectedMaterial,
      showFullModal,
      showHalfModal,
      selectedLocation,
      selectedSku,
      onSelectMaterial,
      onShowFull,
      onShowHalf,
      onCloseModal,
    };
  },
});
</script>
