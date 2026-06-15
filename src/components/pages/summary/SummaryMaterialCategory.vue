<template>
  <div v-if="selectedCategory.name === ''" class="card">
    <div class="card-body">
      <table class="table table-row-dashed">
        <thead>
          <tr class="text-center">
            <th class="w-50 text-start text-muted">Category</th>
            <th class="bg-light-primary">Full Pallet</th>
            <th class="bg-light-primary">Half Pallet</th>
            <th class="bg-light-primary">Qty (kg)</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in categories" :key="index">
            <tr>
              <td class="fw-bold">
                <div class="d-flex align-items-center gap-0">
                  <div
                    class="flex-shrink-0 me-3 rounded-1"
                    :style="{
                      backgroundColor: item.color ?? '#99A1B7',
                      width: '4px',
                      height: '15px',
                    }"
                  ></div>
                  <span class="cursor-pointer" @click="onSelectCategory(item)">
                    {{ item.name }}
                  </span>
                </div>
              </td>
              <td class="text-center">
                {{ $numberFormat(item.full_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.half_pallet ?? 0) }}
              </td>
              <td class="text-center">
                {{ $numberFormat(item.quantity ?? 0) }}
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr class="text-muted">
            <th class="fw-bolder text-black text-end">Total</th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalCategory.full_pallet ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalCategory.half_pallet ?? 0) }}
            </th>
            <th class="fw-bolder text-black text-center">
              {{ $numberFormat(totalCategory.quantity ?? 0) }}
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>

  <template v-else>
    <div class="card mb-5">
      <div class="card-body">
        <div class="row">
          <div class="col-12 col-md-6">
            <div
              class="d-flex flex-column"
              @mouseenter="isCategoryHovered = true"
              @mouseleave="isCategoryHovered = false"
            >
              <small class="text-muted">Category:</small>
              <div class="d-flex align-items-center gap-2">
                <div
                  class="rounded-1 flex-shrink-0"
                  :style="{
                    backgroundColor: selectedCategory.color ?? '#99A1B7',
                    width: '5px',
                    height: '36px',
                  }"
                ></div>
                <span class="fs-1 fw-bolder">{{ selectedCategory.name }}</span>
                <button
                  v-show="isCategoryHovered"
                  type="button"
                  class="btn btn-icon btn-light-danger rounded-circle"
                  style="width: 22px; height: 22px; min-height: unset"
                  title="Clear selection"
                  @click="clearCategory"
                >
                  <KTIcon icon-name="cross" icon-class="fs-6" />
                </button>
              </div>
            </div>
          </div>
          <div class="col-12 col-md-6">
            <div class="d-flex justify-content-end gap-2">
              <div
                class="border bg-light-success border-gray-300 border-dashed rounded min-w-125px py-3 px-4"
              >
                <div class="d-flex align-items-center h-100">
                  <KTIcon
                    icon-name="delivery-2"
                    class="fs-2x text-success me-2"
                  />
                  <div>
                    <small class="text-muted d-block">Full Pallet</small>
                    <span class="fs-4 fw-bold d-block">
                      {{ $numberFormat(selectedCategory.full_pallet ?? 0) }}
                    </span>
                  </div>
                </div>
              </div>

              <div
                class="border bg-light-warning border-gray-300 border-dashed rounded min-w-125px py-3 px-4"
              >
                <div class="d-flex align-items-center h-100">
                  <KTIcon icon-name="parcel" class="fs-2x text-warning me-2" />
                  <div>
                    <small class="text-muted d-block">Half Pallet</small>
                    <span class="fs-4 fw-bold d-block">
                      {{ $numberFormat(selectedCategory.half_pallet ?? 0) }}
                    </span>
                  </div>
                </div>
              </div>

              <div
                class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4"
              >
                <div class="d-flex align-items-center h-100">
                  <KTIcon icon-name="basket" class="fs-2x text-info me-2" />
                  <div>
                    <small class="text-muted d-block">Available</small>
                    <span class="fs-4 fw-bold d-block">
                      {{
                        $numberFormat(
                          144 -
                            (selectedCategory.full_pallet +
                              selectedCategory.half_pallet)
                        )
                      }}
                    </span>
                  </div>
                </div>
              </div>

              <div
                class="border bg-light-primary border-gray-300 border-dashed rounded min-w-125px py-3 px-4"
              >
                <div class="d-flex align-items-center h-100">
                  <KTIcon
                    icon-name="element-equal"
                    class="fs-2x text-primary me-2"
                  />
                  <div>
                    <small class="text-muted d-block">Total Capacity</small>
                    <span class="fs-4 fw-bold d-block">
                      {{ $numberFormat(144) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <SummaryLocationList :payloads="selectedCategory" class="mb-5" />

    <SummaryMaterialList :payloads="selectedCategory" />
  </template>
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref } from "vue";
import { useSummaryStore } from "@/services/summary/SummaryService";
import type { SummaryMaterialCategory } from "@/services/summary/type";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import SummaryMaterialList from "@/components/pages/summary/item/SummaryMaterialList.vue";
import SummaryLocationList from "@/components/pages/summary/item/SummaryLocationList.vue";

export default defineComponent({
  name: "summary-material-category",
  components: { SummaryLocationList, SummaryMaterialList, KTIcon },
  setup() {
    const summaryStore = useSummaryStore();
    const categories = ref<SummaryMaterialCategory[]>([]);
    const totalCategory = computed(() => {
      return categories.value.reduce(
        (acc, item) => {
          acc.full_pallet += item.full_pallet ?? 0;
          acc.half_pallet += item.half_pallet ?? 0;
          acc.quantity += item.quantity ?? 0;
          return acc;
        },
        { full_pallet: 0, half_pallet: 0, quantity: 0 }
      );
    });
    const selectedCategory = ref<SummaryMaterialCategory>({
      uuid: "",
      name: "",
      color: "",
      full_pallet: 0,
      half_pallet: 0,
      remaining: 0,
      quantity: 0,
      materials: [],
      locations: [],
    });
    const isCategoryHovered = ref(false);

    const getMaterialCategory = () => {
      summaryStore
        .getMaterialCategory()
        .then((response) => {
          categories.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSelectCategory = (item: any) => {
      selectedCategory.value = { ...item };
    };

    const clearCategory = () => {
      selectedCategory.value = {
        uuid: "",
        name: "",
        color: "",
        full_pallet: 0,
        half_pallet: 0,
        remaining: 0,
        quantity: 0,
        materials: [],
        locations: [],
      };
    };

    onMounted(() => {
      getMaterialCategory();
    });

    return {
      categories,
      totalCategory,
      selectedCategory,
      isCategoryHovered,
      onSelectCategory,
      clearCategory,
    };
  },
});
</script>
