<template>
  <Notivue v-slot="item">
    <Notification :item="item" :theme="pastelTheme" :style="{ width: '300px' }">
      <NotificationProgress :item="item" />
    </Notification>
  </Notivue>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import {
  Notification,
  NotificationProgress,
  Notivue,
  pastelTheme,
} from "notivue";
import "notivue/notification-progress.css";

export default defineComponent({
  name: "wms-notifications",
  components: { NotificationProgress, Notification, Notivue },
  setup() {
    return {
      pastelTheme,
    };
  },
});
</script>
