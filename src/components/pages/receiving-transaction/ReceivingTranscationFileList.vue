<template>
  <div class="accordion" :id="`file-${index}`">
    <div class="accordion-item">
      <h2 class="accordion-header" :id="`file-header-${index}`">
        <button
          class="accordion-button fs-4 fw-semibold collapsed"
          type="button"
          data-bs-toggle="collapse"
          :data-bs-target="`#file-body-${index}`"
          aria-expanded="true"
          :aria-controls="`file-body-${index}`"
        >
          File
        </button>
      </h2>
      <div
        :id="`file-body-${index}`"
        class="accordion-collapse collapse"
        :aria-labelledby="`file-header-${index}`"
        :data-bs-parent="`#file-${index}`"
      >
        <div class="accordion-body">
          <table class="table table-bordered">
            <thead class="bg-light-primary">
              <tr>
                <th></th>
                <th>Remarks</th>
                <th class="text-center">Type</th>
                <th class="text-center">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(attachment, index) in attachments" :key="index">
                <tr>
                  <td class="w-50px text-center">
                    <KTIcon
                      icon-name="picture"
                      icon-class="fs-3"
                      role="button"
                      @click="onShowModal(attachment.file_url)"
                    />
                  </td>
                  <td>
                    <small
                      class="mb-0 d-block"
                      role="button"
                      @click="onShowModal(attachment.file_url)"
                      >{{ attachment.file_name }}</small
                    >
                    <small class="text-muted"
                      >Remarks: {{ attachment.remarks }}</small
                    >
                  </td>
                  <td class="w-150px text-center">
                    <small>{{
                      attachment.is_signature ? "Signature" : "Attachment"
                    }}</small>
                  </td>
                  <td class="w-200px text-center">
                    <small
                      >{{ $dateFormat(attachment.created_at) }} -
                      {{ $timeFormat(attachment.created_at) }}</small
                    >
                  </td>
                </tr>
              </template>

              <template v-if="isArraySignature">
                <template v-if="signatureArray.length > 0">
                  <tr v-for="(item, i) in signatureArray" :key="i">
                    <td class="w-50px text-center">
                      <KTIcon
                        icon-name="picture"
                        icon-class="fs-3"
                        role="button"
                        @click="onShowModal(item.file_url ?? '')"
                      />
                    </td>
                    <td>
                      <small
                        class="mb-0 d-block"
                        role="button"
                        @click="onShowModal(item.file_url ?? '')"
                        >Signature</small
                      >
                      <small class="text-muted"
                        >Remarks: {{ item.remarks ?? "" }}</small
                      >
                    </td>
                    <td class="w-150px text-center">
                      <small>{{
                        item.is_signature ? "Signature" : "Attachment"
                      }}</small>
                    </td>
                    <td class="w-200px text-center">
                      <small
                        >{{ $dateFormat(item.created_at ?? "") }} -
                        {{ $timeFormat(item.created_at ?? "") }}</small
                      >
                    </td>
                  </tr>
                </template>
              </template>
              <template v-else-if="signatureObject">
                <tr>
                  <td class="w-50px text-center">
                    <KTIcon
                      icon-name="picture"
                      icon-class="fs-3"
                      role="button"
                      @click="onShowModal(signatureObject.file_url ?? '')"
                    />
                  </td>
                  <td>
                    <small
                      class="mb-0 d-block"
                      role="button"
                      @click="onShowModal(signatureObject.file_url ?? '')"
                      >Signature</small
                    >
                    <small class="text-muted"
                      >Remarks: {{ signatureObject.remarks ?? "" }}</small
                    >
                  </td>
                  <td class="w-150px text-center">
                    <small>{{
                      signatureObject.is_signature ? "Signature" : "Attachment"
                    }}</small>
                  </td>
                  <td class="w-200px text-center">
                    <small
                      >{{ $dateFormat(signatureObject.created_at ?? "") }} -
                      {{ $timeFormat(signatureObject.created_at ?? "") }}</small
                    >
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  <ViewPictureModal
    :show="showImgPreviewModal"
    :img="imageUrl"
    @close-modal="onCloseModal"
  ></ViewPictureModal>
</template>
<script lang="ts">
import { defineComponent, ref, computed } from "vue";
import type { ReceivingFile } from "@/services/receiving-file/type";
import ViewPictureModal from "@/components/modals/ViewPictureModal.vue";

export default defineComponent({
  name: "receiving-transaction-file-list",
  components: { ViewPictureModal },
  props: {
    attachments: {
      type: Array as () => ReceivingFile[],
      required: false,
    },
    signature: {
      type: [Object as () => ReceivingFile, Array as () => ReceivingFile[]],
      required: false,
    },
    index: {
      type: Number,
      required: false,
      default: 0,
    },
  },
  setup(props) {
    const imageUrl = ref<string>("");
    const showImgPreviewModal = ref<boolean>(false);

    const isArraySignature = computed(() => Array.isArray(props.signature));
    const signatureArray = computed(() =>
      isArraySignature.value ? (props.signature as ReceivingFile[]) : []
    );
    const signatureObject = computed(() =>
      !isArraySignature.value ? (props.signature as ReceivingFile) : null
    );

    const onShowModal = (img) => {
      imageUrl.value = img;
      showImgPreviewModal.value = true;
    };

    const onCloseModal = () => {
      showImgPreviewModal.value = false;
    };

    return {
      imageUrl,
      showImgPreviewModal,
      isArraySignature,
      signatureArray,
      signatureObject,
      onShowModal,
      onCloseModal,
    };
  },
});
</script>
