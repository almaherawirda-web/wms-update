<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <div>
        <h2 class="mb-5 d-flex align-items-center gap-1">
          <KTIcon icon-name="information-4" icon-class="fs-2" />
          <span>Information</span>
        </h2>

        <div class="row mb-5">
          <label class="col-12 col-md-4 fw-semibold text-muted"
            >Sampling Number</label
          >
          <div class="col-12 col-md-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              detail.sampling_number
            }}</span>
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-12 col-md-4 fw-semibold text-muted"
            >Sampling By</label
          >
          <div class="col-12 col-md-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              detail.created_by
            }}</span>
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-12 col-md-4 fw-semibold text-muted">Date</label>
          <div class="col-12 col-md-8">
            <span class="fw-bold fs-6 text-gray-900"
              >{{ $dateFormat(detail.created_at) }}
              {{ $timeFormat(detail.created_at) }}</span
            >
          </div>
        </div>

        <table class="table table-bordered mt-7">
          <thead>
            <tr class="bg-light-primary">
              <th class="w-20px text-center">No.</th>
              <th class="w-200px text-center">Product ID</th>
              <th class="w-150px text-center">Remarks</th>
              <th class="w-150px text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(item, index) in detail.items" :key="index">
              <tr>
                <td class="text-center">{{ index + 1 }}</td>
                <td>{{ item.product_id }}</td>
                <td class="text-center">{{ item.remarks }}</td>
                <td class="text-center">
                  <span class="badge" :class="`badge-${item.status_color}`">{{
                    item.status_label
                  }}</span>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <div class="mt-10">
        <h2 class="mb-5 d-flex align-items-center gap-1">
          <KTIcon icon-name="paper-clip" icon-class="fs-2" />
          <span>Attachment</span>
        </h2>

        <template v-if="detail.attachments && detail.attachments.length > 0">
          <table class="table table-bordered table-striped">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center w-50px">#</th>
                <th class="w-250px">File</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(attachment, index) in detail.attachments"
                :key="index"
              >
                <td class="text-center">{{ index + 1 }}</td>
                <td class="text-center">
                  <img
                    :alt="attachment.remarks"
                    :src="attachment.file_url"
                    class="w-100px"
                    @click="onPreviewImage(attachment.file_url)"
                  />
                </td>
                <td>{{ attachment.remarks }}</td>
              </tr>
            </tbody>
          </table>
        </template>
      </div>

      <div class="mt-10">
        <h2 class="mb-5 d-flex align-items-center gap-1">
          <KTIcon icon-name="feather" icon-class="fs-2" />
          <span>Signature</span>
        </h2>

        <div
          v-if="detail.signature"
          class="border border-secondary text-center"
        >
          <img
            :alt="detail.signature.remarks"
            :src="detail.signature.file_url"
            class="w-50"
            @click="onPreviewImage(detail.signature.file_url)"
          />
        </div>
      </div>
    </div>
  </div>

  <ViewPictureModal
    :show="showImgPreviewModal"
    :img="imageUrl"
    @close-modal="onClosePreviewImage"
  ></ViewPictureModal>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type { FinishedGoodsSamplingDetail } from "@/services/sampling-product/type";
import { useSamplingProductStore } from "@/services/sampling-product/SamplingProductService";
import { useRoute } from "vue-router";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ViewPictureModal from "@/components/modals/ViewPictureModal.vue";

export default defineComponent({
  name: "sampling-product-data",
  components: { ViewPictureModal, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    const detail = ref<FinishedGoodsSamplingDetail>({});
    const samplingProductStore = useSamplingProductStore();
    const imageUrl = ref<string>("");
    const showImgPreviewModal = ref<boolean>(false);

    const getSampling = () => {
      samplingProductStore
        .detailSamplingProduct(id.toString())
        .then((response) => {
          detail.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onPreviewImage = (img) => {
      imageUrl.value = img;
      showImgPreviewModal.value = true;
    };

    const onClosePreviewImage = () => {
      showImgPreviewModal.value = false;
    };

    onMounted(() => {
      getSampling();
    });

    return {
      detail,
      showImgPreviewModal,
      imageUrl,
      onPreviewImage,
      onClosePreviewImage,
    };
  },
});
</script>
