<template>
  <!-- General information -->
  <div class="mb-5 mb-xl-8 card">
    <div class="card-body">
      <div class="row">
        <div class="col-12">
          <div class="row mb-4">
            <label class="col-5 col-form-label required fw-semibold fs-6">
              Production Number
            </label>
            <div class="col-7 fv-row">
              <FinishedGoodsDropdown
                @set-finished-goods-value="onSetFinishedGoodsValue"
              />
            </div>
          </div>
        </div>

        <div v-if="selectedFinishedGoods && !loadingDetail" class="col-12">
          <div class="bg-secondary rounded border border-dashed p-6">
            <div class="row mb-5">
              <div class="col-12 col-md-5">
                Production Number (Order Number)
              </div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ finishedGoods.production_number }}
              </div>
            </div>

            <div class="row mb-5">
              <div class="col-12 col-md-5">Factory</div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ finishedGoods.factory }}
              </div>
            </div>

            <div class="row mb-5">
              <div class="col-12 col-md-5">SKU</div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ finishedGoods.sku_code }}
              </div>
            </div>

            <div class="row mb-5">
              <div class="col-12 col-md-5">Total Pallet</div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ $numberFormat(finishedGoods.total_pallet ?? 0) }}
              </div>
            </div>

            <div class="row mb-5">
              <div class="col-12 col-md-5">Total Carton</div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ $numberFormat(finishedGoods.total_carton ?? 0) }}
              </div>
            </div>

            <div class="row">
              <div class="col-12 col-md-5">Total Pack</div>
              <div class="col-12 col-md-7 fw-bolder">
                {{ $numberFormat(finishedGoods.total_pack ?? 0) }}
              </div>
            </div>
          </div>
        </div>
        <div v-if="selectedFinishedGoods && loadingDetail" class="col-12">
          <span>Loading detail...</span>
        </div>
      </div>
    </div>
  </div>
  <!-- End -->

  <template v-if="productIds.length > 0">
    <div class="mb-5 mb-xl-8 card">
      <div class="card-body">
        <h1 class="mb-10">Sample List</h1>
        <table class="table table-bordered">
          <thead>
            <tr class="bg-light-primary">
              <th class="w-50px text-center">No.</th>
              <th class="w-250px text-center">Product ID</th>
              <th class="w-150px text-center">Status</th>
              <th class="w-150px text-center">Remarks</th>
              <th class="w-50px text-center"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="form.items && form.items.length === 0">
              <td colspan="5">Please add Product ID to create the sampling.</td>
            </tr>

            <template v-for="(item, index) in form.items" :key="index">
              <tr>
                <td class="text-center align-middle">{{ index + 1 }}</td>
                <td>
                  <select
                    :disabled="loading"
                    class="form-control"
                    v-model="item.product_id"
                  >
                    <template
                      v-for="(product, indexProduct) in productIds"
                      :key="indexProduct"
                    >
                      <option :value="product.uuid">
                        {{ product.product_id }}
                      </option>
                    </template>
                  </select>
                </td>
                <td>
                  <select
                    :disabled="loading"
                    class="form-control"
                    v-model="item.status"
                  >
                    <option value="3">Isolation</option>
                    <option value="4">Buffer Stock</option>
                  </select>
                </td>
                <td>
                  <input
                    :disabled="loading"
                    class="form-control"
                    v-model="item.remarks"
                  />
                </td>
                <td class="text-center">
                  <button
                    :disabled="loading"
                    type="button"
                    class="btn btn-danger btn-icon"
                    @click="onRemoveSampling(index)"
                  >
                    <KTIcon icon-name="trash" icon-class="fs-3" />
                  </button>
                </td>
              </tr>
            </template>

            <tr>
              <td colspan="5">
                <button
                  :disabled="loading"
                  class="btn btn-secondary btn-sm"
                  @click="onAddSample"
                >
                  Add Sample
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="mb-5 mb-xl-8 card">
      <div class="card-body">
        <SamplingAttachment :random-id="randomId" />
      </div>
    </div>

    <div class="mb-5 mb-xl-8 card">
      <div class="card-body">
        <SamplingProductSignature
          :uuid="uuid"
          :random-id="randomId"
          :is-need-action-back="true"
          :loading="loading"
          :process-signature-upload="processSignatureUpload"
          @callback="onSave"
          @router-go-back="onRouterGoBack"
        />
      </div>
    </div>
  </template>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type {
  FinishedGoods,
  FinishedGoodsProductIdForm,
} from "@/services/finished-goods/type";
import type { FinishedGoodsSamplingForm } from "@/services/sampling-product/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useSamplingProductStore } from "@/services/sampling-product/SamplingProductService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import FinishedGoodsDropdown from "@/components/pages/finished-goods/FinishedGoodsDropdown.vue";
import SamplingProductSignature from "@/components/pages/sampling-product/SamplingProductSignature.vue";
import SamplingAttachment from "@/components/pages/sampling-product/SamplingAttachment.vue";

export default defineComponent({
  name: "sampling-product-form",
  components: {
    SamplingAttachment,
    SamplingProductSignature,
    FinishedGoodsDropdown,
    KTIcon,
  },
  props: {
    randomId: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const router = useRouter();
    const loading = ref<boolean>(false);
    const loadingDetail = ref<boolean>(false);
    const selectedFinishedGoods = ref<string>("");
    const finishedGoodsStore = useFinishedGoodsStore();
    const samplingProductStore = useSamplingProductStore();
    const processSignatureUpload = ref<boolean>(false);

    const finishedGoods = ref<FinishedGoods>({
      production_number: "",
      factory: "",
      sku_code: "",
      total_pallet: 0,
      total_pack: 0,
      total_carton: 0,
    });
    const productIds = ref<FinishedGoodsProductIdForm[]>([]);
    const form = ref<FinishedGoodsSamplingForm>({
      production_number: "",
      items: [],
    });
    const uuid = ref<string>("");

    const onSetFinishedGoodsValue = (val) => {
      selectedFinishedGoods.value = val;
      form.value.production_number = val;
      productIds.value = [];

      if (val) {
        getProductIdList();
        getFinishedGoodsDetail();
      }
    };

    const getFinishedGoodsDetail = () => {
      loadingDetail.value = true;

      finishedGoodsStore
        .detailFinishedGoods(selectedFinishedGoods.value)
        .then((response) => {
          finishedGoods.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingDetail.value = false;
        });
    };

    const getProductIdList = () => {
      loading.value = true;

      finishedGoodsStore
        .getProductIdList(selectedFinishedGoods.value)
        .then((response) => {
          productIds.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onAddSample = () => {
      form.value.items?.push({
        product_id: "",
        status: "3",
        remarks: "",
      });
    };

    const onRemoveSampling = (index) => {
      form.value.items?.splice(index, 1);
    };

    const onSave = () => {
      loading.value = true;

      form.value.random_id = props.randomId;

      samplingProductStore
        .addSamplingProduct(form.value)
        .then((response) => {
          uuid.value = response.data.data.uuid;
          push.success("New Pallet has been added.");
          processSignatureUpload.value = true;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onRouterGoBack = () => {
      router.go(-1);
    };

    return {
      loading,
      loadingDetail,
      selectedFinishedGoods,
      finishedGoods,
      uuid,
      productIds,
      form,
      processSignatureUpload,
      onSetFinishedGoodsValue,
      onAddSample,
      onRemoveSampling,
      onSave,
      onRouterGoBack,
    };
  },
});
</script>
