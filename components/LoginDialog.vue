<template>
  <Dialog
    v-model:visible="visible"
    :header="'Đăng nhập'"
    :closable="true"
    :modal="true"
    :draggable="false"
    :style="{ width: '450px' }"
    @hide="$emit('hide')"
  >
    <!-- Facebook Login -->
    <Button
      label="Đăng nhập bằng facebook"
      icon="pi pi-facebook"
      class="w-full mb-3 bg-blue-600 hover:bg-blue-700 text-white"
      @click="loginWithFacebook"
    />

    <!-- Google Login -->
    <Button
      label="Đăng nhập bằng Google"
      icon="pi pi-google"
      class="w-full mb-3 bg-red-500 hover:bg-red-600 text-white"
      @click="loginWithGoogle"
    />

    <!-- Email -->
    <CommonInput
      v-model="form.email"
      label="Email"
      placeholder="Email"
      type="email"
      icon="pi-envelope"
      :error="errors.email"
      class="mb-3"
    />

    <!-- Password -->
    <CommonInput
      v-model="form.password"
      label="Mật khẩu"
      placeholder="••••••••"
      type="password"
      icon="pi-lock"
      :error="errors.password"
      class="mb-3"
    />

    <!-- Submit Button -->
    <CommonButton label="Đăng nhập" @click="onLogin" />

    <!-- Forgot Password -->
    <div class="text-center mb-3">
      <a href="#" class="text-blue-600 text-sm hover:underline">Khôi phục mật khẩu</a>
    </div>

    <!-- Register Link -->
    <div class="text-center">
      <span class="text-sm text-gray-600">Chưa có tài khoản? </span>
      <a
        href="#"
        class="text-blue-600 font-medium hover:underline"
        @click="$emit('switchToRegister')"
      >
        Đăng ký tài khoản
      </a>
    </div>
  </Dialog>
</template>

<script setup>
import { ref, reactive } from "vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";
import CommonInput from "~/components/CommonInput.vue";
import CommonButton from "~/components/CommonButton.vue";

const visible = defineModel({ type: Boolean, default: false });
const form = reactive({
  email: "",
  password: "",
});

const errors = reactive({
  email: "",
  password: "",
});

const emit = defineEmits(["hide", "switchToRegister"]);

const loginWithFacebook = () => {
  console.log("Login with Facebook");
};

const loginWithGoogle = () => {
  console.log("Login with Google");
};

const onLogin = () => {
  // Validation đơn giản
  if (!form.email) errors.email = "Email không được để trống";
  else errors.email = "";

  if (!form.password) errors.password = "Mật khẩu không được để trống";
  else errors.password = "";

  if (errors.email || errors.password) return;

  console.log("Login:", form.value);
  // Gửi API ở đây
};
</script>
