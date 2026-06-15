<template>
  <div class="d-flex flex-column gap-5">
    <div :class="widgetClasses" class="card">
      <!-- CARD 1 -->
      <div class="card-header border-0 pt-6 row">
        <div class="col-12 col-lg-6"></div>
        <div class="col-12 col-lg-6">
          <div class="input-group">
            <input
              @keyup.enter="onSearchGroup"
              type="text"
              class="form-control border-end-0"
              placeholder="Search"
              aria-label="Search"
              aria-describedby="basic-addon2"
            />
            <span class="input-group-text bg-transparent">
              <i class="fas fa-search fs-4"></i>
            </span>
          </div>
        </div>
      </div>

      <div class="card-body pt-3">
        <h2 class="fs-2 fw-bold text-gray-800 mb-6">Group List</h2>
        <Datatable
          table-style="table-hover"
          header-style="bg-light border-0"
          :header="tableHeader"
          :data="groupList"
          :items-per-page="options.length"
          :sort-order="options.sort"
          :sort-label="options.sortColumn"
          :current-page="options.page"
          :total="totalData"
          :total-per-page="totalPerPage"
          @page-change="onPageChange"
          @on-items-per-page-change="onItemPerPageChange"
          @on-sort="onSort"
        >
          <template v-slot:name="{ row: data }">
            <span class="text-black ps-4">
              {{ data.name }}
            </span>
          </template>

          <template v-slot:is_active="{ row: data }">
            <div class="form-check form-switch form-check-custom form-check-solid justify-content-center">
              <input
                class="form-check-input"
                type="checkbox"
                :checked="data.is_active"
                @change="onChangeStatus(data)"
              />
            </div>
          </template>

          <template v-slot:actions="{ row: data }">
            <div class="d-flex align-items-center justify-content-center gap-3">

              <RouterLink
                :to="`/groups/${data.uuid}`"
                class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
              >
                <KTIcon icon-name="folder" icon-class="fs-3" />
              </RouterLink>

              <RouterLink
                :to="`/groups/${data.uuid}/edit`"
                class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
              >
                <KTIcon icon-name="pencil" icon-class="fs-3" />
              </RouterLink>
            </div>
          </template>
        </Datatable>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import Swal from "sweetalert2";
import errorHandler from "@/services/ErrorService";
import type { GroupProperties } from "@/services/organitation/type";
import { useGroupStore } from "@/services/organitation/organitation";

export default defineComponent({
  name: "group-list",
  components: { Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4 ",
      },
      {
        columnName: "Status",
        columnLabel: "is_active",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const onChangeStatus = async (data: any) => {
      const oldStatus = data.is_active;
      const newStatus = !oldStatus;
    
      const result = await Swal.fire({
        title: "Update Status",
        text: `Yakin ingin ${
          newStatus ? "mengaktifkan" : "menonaktifkan"
        } group ini?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Ya",
        cancelButtonText: "Batal",
      });
    
      if (!result.isConfirmed) {
        return;
      }
    
      try {
        await GroupStore.updateStatusGroup(data.uuid, newStatus);
    
        data.is_active = newStatus;
    
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: `Status berhasil ${
            newStatus ? "diaktifkan" : "dinonaktifkan"
          }`,
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (error: any) {
        errorHandler(error.response?.data?.message);
    
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: error.response?.data?.message || "Gagal mengubah status",
        });
    
        data.is_active = oldStatus;
      }
    };

    const GroupStore = useGroupStore();
    const groupList = ref<GroupProperties[]>([]);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const groupSearch = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });

    function fetchGroup() {
      GroupStore.fetchGroup(
        {
          q: groupSearch.value,
        },
        options.value
      )
        .then((response) => {
          groupList.value = response.data.data.records;

          totalData.value = response.data.data.metadata.total_count;

          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }


    const onPageChange = (pageNumber) => {
      options.value.page = pageNumber;
    };

    const onItemPerPageChange = (total) => {
      options.value.length = total;
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    const onSearchGroup = (event) => {
      groupSearch.value = event.target.value;
      fetchGroup();
    };

    watchEffect(fetchGroup);

    return {
      tableHeader,
      GroupStore,
      groupList,
      options,
      totalData,
      totalPerPage,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearchGroup,
      onChangeStatus
    };
  },
});
</script>
