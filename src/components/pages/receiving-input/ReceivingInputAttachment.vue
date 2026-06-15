<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <div class="row">
        <div class="col-6">
          <h1 class="mb-10">Attachment</h1>
        </div>
        <div
          v-if="
            typeof payloads.utils === 'object' &&
            payloads.utils.btn_add_attachment
          "
          class="col-6 text-end"
        >
          <button
            v-if="!showForm && !loading"
            class="btn btn-primary btn-lg"
            @click="showForm = true"
          >
            Add Attachment
          </button>
        </div>
      </div>

      <template v-if="attachments.length > 0">
        <table class="table table-bordered table-striped">
          <thead>
            <tr>
              <th class="text-center w-50px">#</th>
              <th class="w-250px">File</th>
              <th>Remarks</th>
              <th class="w-200px"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(attachment, index) in attachments" :key="index">
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">
                <img
                  :alt="attachment.remarks"
                  :src="attachment.file_url"
                  class="w-100px"
                  @click="onShowModal(attachment.file_url)"
                />
              </td>
              <td>{{ attachment.remarks }}</td>
              <td class="text-center">
                {{ $dateFormat(attachment.created_at) }} -
                {{ $timeFormat(attachment.created_at) }}
              </td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="!showForm && attachments.length === 0 && !loading">
        <table class="table table-bordered">
          <tbody>
            <tr>
              <td colspan="3">No attachment.</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="showForm">
        <form @submit.prevent="onUpload" class="form-control">
          <div class="row">
            <div class="col-12 mb-5">
              <input
                type="file"
                class="form-control"
                @change="handleFileUpload"
              />
            </div>
            <div class="col-12 mb-5">
              <textarea
                class="form-control resize-none"
                rows="3"
                placeholder="Remarks"
                v-model="attachment.remarks"
              ></textarea>
            </div>
          </div>

          <div class="col-12 text-end">
            <button
              :disabled="loading"
              type="button"
              class="btn btn-secondary btn-lg me-3"
              @click="showForm = false"
            >
              Cancel
            </button>
            <button
              :disabled="loading"
              type="submit"
              class="btn btn-primary btn-lg"
            >
              {{ loading ? "Please wait..." : "Upload" }}
              <div v-if="loading" class="spinner-border spinner-border-sm" />
            </button>
          </div>
        </form>
      </template>
    </div>
  </div>
  <ViewPictureModal
    :show="showImgPreviewModal"
    :img="imageUrl"
    @close-modal="onCloseModal"
  ></ViewPictureModal>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import type {
  ReceivingFile,
  ReceivingFileForm,
} from "@/services/receiving-file/type";
import { push } from "notivue";
import { useReceivingFileStore } from "@/services/receiving-file/ReceivingFileService";
import errorHandler from "@/services/ErrorService";
import ViewPictureModal from "@/components/modals/ViewPictureModal.vue";

export default defineComponent({
  name: "receiving-input-attachment",
  components: { ViewPictureModal },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingFileStore = useReceivingFileStore();
    const attachment = ref<ReceivingFileForm>({
      file: "",
      remarks: "",
    });
    const attachments = ref<ReceivingFile[]>([]);
    const loading = ref<boolean>(false);
    const showForm = ref<boolean>(false);
    const imageUrl = ref<string>("");
    const showImgPreviewModal = ref<boolean>(false);

    const fetchAttachmentList = () => {
      loading.value = true;

      receivingFileStore
        .getAttachment(props.payloads.uuid)
        .then((response) => {
          attachments.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          showForm.value = false;
          loading.value = false;
        });
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          fetchAttachmentList();
        }
      },
      { immediate: true }
    );

    const handleFileUpload = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        attachment.value.file = target.files[0];
      }
    };

    const onUpload = async () => {
      if (!attachment.value.file) {
        push.error("Please select file to upload.");
        return;
      }

      if (
        attachment.value.file instanceof File &&
        attachment.value.file.size > 1e7
      ) {
        push.error("File size should be less than 10 MB!");
        return;
      }

      loading.value = true;

      const formData = new FormData();
      formData.append("file", attachment.value.file);
      formData.append("remarks", String(attachment.value.remarks));

      receivingFileStore
        .attachmentUpload(props.payloads.uuid, formData)
        .then(() => {
          push.success("Attachment has been added.");
          fetchAttachmentList();
          attachment.value.file = "";
          attachment.value.remarks = "";

          showForm.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onShowModal = (img) => {
      imageUrl.value = img;
      showImgPreviewModal.value = true;
    };

    const onCloseModal = () => {
      showImgPreviewModal.value = false;
    };

    return {
      attachment,
      attachments,
      loading,
      showForm,
      handleFileUpload,
      imageUrl,
      showImgPreviewModal,
      onUpload,
      onShowModal,
      onCloseModal,
    };
  },
});
</script>
