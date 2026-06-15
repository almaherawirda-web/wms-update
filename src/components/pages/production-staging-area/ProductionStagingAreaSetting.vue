<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="mb-10 d-flex gap-1 align-items-center">
        <KTIcon icon-name="cube-3" icon-class="fs-1 me-1" />
        <span>Material Type Stock</span>
      </h3>

      <table class="table table-row-dashed">
        <thead>
          <tr class="text-black text-center fw-bold">
            <th class="w-50px">No.</th>
            <th>Material Type</th>
            <th class="w-100px">Availability</th>
            <th class="w-100px"></th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in materialSettings" :key="index">
            <tr class="align-middle">
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ item.material_type_name }}</td>
              <td class="text-center">
                <template v-if="item.is_on_edit">
                  <input
                    type="number"
                    class="form-control form-control-sm"
                    v-model="item.availability"
                  />
                </template>
                <template v-else>
                  <span>{{ item.availability }}</span>
                </template>
              </td>
              <td class="text-center">
                <template v-if="item.is_on_edit">
                  <div class="d-flex gap-2">
                    <button
                      type="button"
                      class="btn btn-primary btn-icon btn-sm"
                      @click="onUpdateItem(item)"
                    >
                      <KTIcon icon-name="check" class="fs-2" />
                    </button>
                    <button
                      type="button"
                      class="btn btn-danger btn-icon btn-sm"
                      @click="item.is_on_edit = !item.is_on_edit"
                    >
                      <KTIcon icon-name="cross" icon-class="fs-2" />
                    </button>
                  </div>
                </template>
                <template v-else>
                  <button
                    type="button"
                    class="btn btn-secondary btn-icon btn-sm"
                    @click="item.is_on_edit = !item.is_on_edit"
                  >
                    <KTIcon icon-name="pencil" />
                  </button>
                </template>
              </td>
            </tr>
          </template>

          <tr v-if="materialSettings.length < 1">
            <td colspan="4">No data found.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  ProductionStagingArea,
  ProductionStagingAreaMaterialSetting,
  ProductionStagingAreaMaterialSettingForm,
} from "@/services/production-staging-area/type";
import { useProductionStagingAreaStore } from "@/services/production-staging-area/ProductionStagingArea";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";

export default defineComponent({
  name: "production-staging-area-setting",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionStagingArea,
      required: true,
    },
  },
  setup(props) {
    const productionStagingAreaStore = useProductionStagingAreaStore();
    const materialSettings = ref<ProductionStagingAreaMaterialSetting[]>([]);
    const form = ref<ProductionStagingAreaMaterialSettingForm>({
      material_type: "",
      availability: 0,
    });

    const getMaterialSettingList = () => {
      productionStagingAreaStore
        .getMaterialSettingList(String(props.payloads.uuid))
        .then((response) => {
          materialSettings.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onUpdateItem = (item: ProductionStagingAreaMaterialSetting) => {
      form.value.material_type = item.material_type_uuid;
      form.value.availability = item.availability;

      productionStagingAreaStore
        .updateMaterialSettingAvailability(
          String(props.payloads.uuid),
          form.value
        )
        .then(() => {
          push.success("Data has updated successfully.");
          item.is_on_edit = false;
          form.value.material_type = "";
          form.value.availability = 0;

          getMaterialSettingList();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) getMaterialSettingList();
      },
      { immediate: true }
    );

    return {
      materialSettings,
      onUpdateItem,
    };
  },
});
</script>
