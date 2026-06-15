<template>
  <div class="rounded border border-dashed border-grey-300 px-7 py-3 row">
    <div class="col-12 col-lg-3">
      <h5>Icon</h5>
      <table>
        <tr>
          <td style="width: 30px"><i class="fas fa-truck"></i></td>
          <td>Estimated Arrival Time</td>
        </tr>
        <tr>
          <td><i class="fas fa-check"></i></td>
          <td>Actual Arrival Time</td>
        </tr>
      </table>
    </div>
    <div class="col-12 col-lg-3">
      <h5>Color Status</h5>
      <table>
        <tr>
          <td style="width: 70px">
            <span class="badge badge-primary" style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>PO on progress</td>
        </tr>
        <tr>
          <td>
            <span class="badge badge-success" style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>PO done</td>
        </tr>
        <tr>
          <td>
            <span class="badge badge-danger" style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>PO over / cancel</td>
        </tr>
        <!--        <tr>-->
        <!--          <td>-->
        <!--            <span-->
        <!--              class="badge bg-light-info border border-dashed border-info"-->
        <!--              style="width: 60px; height: 15px"-->
        <!--              >&nbsp;</span-->
        <!--            >-->
        <!--          </td>-->
        <!--          <td>PO without delivery info</td>-->
        <!--        </tr>-->
        <!--
        <tr>
          <td>
            <span
              class="badge bg-light-primary border border-dashed border-primary"
              style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>Delivery progress</td>
        </tr>
        -->
        <tr>
          <td>
            <span
              class="badge bg-light-warning border border-dashed border-warning"
              style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>Delivery</td>
        </tr>
        <tr>
          <td>
            <span
              class="badge bg-light-success border border-dashed border-success"
              style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>Delivery done</td>
        </tr>
        <tr>
          <td>
            <span
              class="badge bg-light-danger border border-dashed border-danger"
              style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>Delivery over / cancel</td>
        </tr>
        <tr>
          <td>
            <span
              class="badge bg-light-secondary border border-dashed border-secondary"
              style="width: 60px; height: 15px"
              >&nbsp;</span
            >
          </td>
          <td>Delivery Adjusted</td>
        </tr>
      </table>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "purchase-order-footer",
});
</script>
