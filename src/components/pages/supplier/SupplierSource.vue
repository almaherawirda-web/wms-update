<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div
        v-for="source in supplierSources"
        :key="source.uuid"
        class="row mb-6"
      >
        <div class="col-12 col-lg-8 fv-row">
          <input
            :disabled="!source.is_edited"
            type="text"
            class="form-control"
            placeholder="Source name"
            v-model="source.name"
          />
        </div>
        <div class="col-6 col-lg-4 d-flex pt-2">
          <template v-if="source.is_edited">
            <a
              href="#"
              class="btn btn-icon btn-secondary btn-sm me-3"
              @click="source.is_edited = false"
            >
              <i class="fas fa-times fs-3"></i>
            </a>
            <a
              href="#"
              class="btn btn-icon btn-primary btn-sm"
              @click="onUpdate(source)"
            >
              <KTIcon icon-name="check" icon-class="fs-3" />
            </a>
          </template>
          <template v-else>
            <div
              class="form-check form-switch form-check-custom form-check-solid me-5"
            >
              <input
                class="form-check-input"
                type="checkbox"
                :value="source.uuid"
                :checked="source.is_active"
                @click="onChangeStatus"
              />
            </div>

            <a
              href="#"
              class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-3"
              @click="source.is_edited = true"
            >
              <KTIcon icon-name="pencil" icon-class="fs-3" />
            </a>

            <a
              href="#"
              class="btn btn-icon btn-danger btn-sm"
              @click="onDelete(source)"
            >
              <KTIcon icon-name="trash" icon-class="fs-3" />
            </a>
          </template>
        </div>
      </div>

      <a
        v-if="!isNewSource"
        class="btn btn-primary btn-sm"
        @click="isNewSource = true"
      >
        New Source
      </a>
      <div v-else class="row">
        <div class="col-12 col-lg-8 fv-row">
          <input
            type="text"
            class="form-control"
            placeholder="Source name"
            v-model="newSource.name"
          />
        </div>
        <div class="col-6 col-lg-4 d-flex pt-2">
          <a
            href="#"
            class="btn btn-icon btn-secondary btn-sm me-3"
            @click="isNewSource = false"
          >
            <i class="fas fa-times fs-3"></i>
          </a>
          <a
            href="#"
            class="btn btn-icon btn-primary btn-sm"
            @click="onCreate(newSource)"
          >
            <KTIcon icon-name="check" icon-class="fs-3" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref, watchEffect } from "vue";
import { useSupplierSourceStore } from "@/services/supplier-source/SupplierSourceService";
import errorHandler from "@/services/ErrorService";
import type { SupplierSourceProperties } from "@/services/supplier-source/type";
import { push } from "notivue";
import deleteHandler from "@/services/DeleteService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "supplier-detail-source",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const supplierSourceStore = useSupplierSourceStore();
    const supplierSources = ref<SupplierSourceProperties[]>([]);
    const isNewSource = ref(false);
    const newSource = ref<SupplierSourceProperties>({
      name: "",
    });

    function getSource() {
      supplierSourceStore
        .getSupplierSource(props.dataId)
        .then((response) => {
          const sources = response.data.data;

          for (const source of sources) {
            source.is_edited = false;
          }

          supplierSources.value = sources;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    const onCreate = (supplierSource: SupplierSourceProperties) => {
      const submittedData = {
        name: supplierSource.name,
      };

      supplierSourceStore
        .addSupplierSource(props.dataId.toString(), submittedData)
        .then(() => {
          push.success("New Source has been added.");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          isNewSource.value = false;
          getSource();
        });
    };

    const onUpdate = (supplierSource: SupplierSourceProperties) => {
      const submittedData = {
        name: supplierSource.name,
      };

      supplierSourceStore
        .updateSupplierSource(
          props.dataId.toString(),
          supplierSource.uuid,
          submittedData
        )
        .then(() => {
          push.success(`${supplierSource.name} has been updated`);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          supplierSource.is_edited = false;
        });
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      supplierSourceStore
        .updateStatusSupplierSource(props.dataId.toString(), uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onDelete = (supplierSource: SupplierSourceProperties) => {
      deleteHandler("Deleting Source").then((result) => {
        if (result.isConfirmed) {
          supplierSourceStore
            .deleteSupplierSource(props.dataId.toString(), supplierSource.uuid)
            .then(() => {
              push.success(`${supplierSource.name} has been deleted`);
              getSource();
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    watchEffect(getSource);

    return {
      supplierSources,
      isNewSource,
      newSource,
      onCreate,
      onUpdate,
      onChangeStatus,
      onDelete,
    };
  },
});
</script>
