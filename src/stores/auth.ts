import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import JwtService from "@/core/services/JwtService";
import UserInformationService from "@/services/UserInformationService";
import WebSettingService from "@/services/WebSettingService";
import type {
  ApiResponse,
  LoginCredentials,
  LoginDetailInformation,
  SystemPreferences,
} from "@/stores/types/auth";
import PermissionService from "@/services/PermissionService";
import i18n from "@/core/plugins/i18n";

export const useAuthStore = defineStore("auth", () => {
  const errors = ref<Record<string, any>>({});
  const user = ref<LoginCredentials>({} as LoginCredentials);
  const isAuthenticated = ref(!!JwtService.getToken());
  const apiResponse = ref<ApiResponse>({
    data: {
      uuid: "",
      username: "",
      timezone: "",
      verified_at: "",
      is_active: false,
      last_login: "",
      roles: [],
      permissions: [],
    },
    authorization: {
      token: JwtService.getToken() || "",
      token_type: "",
    },
  });
  const userInformation = ref<LoginDetailInformation>(
    {} as LoginDetailInformation
  );
  const webSettings = ref<SystemPreferences>({
    app_name: "Warehouse Management System",
    app_description: "Warehouse Management System",
    app_logo: "wms-logo.png",
    app_favicon: "wms-logo.png",
  });

  function setAuth() {
    isAuthenticated.value = true;
    JwtService.saveToken(apiResponse.value.authorization.token);
    user.value.username = apiResponse.value.data.username;
    user.value.api_token = apiResponse.value.authorization.token;
    errors.value = {};
  }

  function setError(error: any) {
    errors.value = { ...error };
  }

  function purgeAuth() {
    isAuthenticated.value = false;
    user.value = {} as LoginCredentials;
    errors.value = {};
    JwtService.destroyToken();
    UserInformationService.destroyUserInformation();
    WebSettingService.destroyWebSetting();
    PermissionService.destroyPermission();
  }

  function login(credentials: LoginCredentials) {
    return ApiService.post("login", credentials)
      .then(({ data }) => {
        apiResponse.value = data;
        webSettings.value = data.setting;

        WebSettingService.saveWebSetting(JSON.stringify(webSettings.value));
        PermissionService.savePermission(
          JSON.stringify(apiResponse.value.data.permissions)
        );

        setAuth();
      })
      .catch(({ response }) => {
        setError(response.data);
      });
  }

  function me() {
    if (JwtService.getToken()) {
      ApiService.setHeader();
      return ApiService.get("me")
        .then(({ data }) => {
          userInformation.value = data.data.user_information;
          userInformation.value.role = data.data.role.name;
          userInformation.value.office = data.data.user_office?.office_name;

          user.value.full_name = userInformation.value.full_name;
          user.value.email = userInformation.value.email;

          UserInformationService.saveUserInformation(
            JSON.stringify(userInformation.value)
          );

          if (data.data.language_code) {
            localStorage.setItem("lang", data.data.language_code);
            i18n.global.locale.value = data.data.language_code;
          }

          setAuth();
        })
        .catch(({ response }) => {
          if (response) {
            setError(response.data.errors);
          } else {
            setError({ message: "Network error." });
          }

          purgeAuth();
          setTimeout(() => {
            document.location = "/login";
          }, 2000);
        });
    }

    purgeAuth();
    return Promise.resolve();
  }

  function getUserInformation() {
    return UserInformationService.getUserInformation();
  }

  function getWebSetting() {
    return WebSettingService.getWebSetting();
  }

  function logout() {
    purgeAuth();
  }

  return {
    errors,
    user,
    isAuthenticated,
    login,
    logout,
    me,
    getUserInformation,
    getWebSetting,
  };
});
