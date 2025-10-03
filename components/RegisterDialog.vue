<template>
  <Dialog
    v-model:visible="visible"
    :header="'Đăng ký'"
    :closable="true"
    :modal="true"
    :draggable="false"
    :style="{ width: '450px' }"
    @hide="$emit('hide')"
  >
    <!-- Username -->
    <CommonInput
      v-model="form.username"
      label="Nhập tên đăng nhập"
      placeholder="Tên đăng nhập"
      icon="pi-user"
      :error="errors.username"
      class="mb-3"
    />

    <!-- Phone -->
    <CommonInput
      v-model="form.phone"
      label="Nhập điện thoại"
      placeholder="Số điện thoại"
      type="tel"
      icon="pi-phone"
      :error="errors.phone"
      class="mb-3"
    />

    <!-- Email -->
    <CommonInput
      v-model="form.email"
      label="Nhập email"
      placeholder="nguyenadmin@gmail.com"
      type="email"
      icon="pi-envelope"
      :error="errors.email"
      class="mb-3"
    />

    <!-- Password -->
    <CommonInput
      v-model="form.password"
      label="Nhập mật khẩu"
      placeholder="••••••••"
      type="password"
      icon="pi-lock"
      :error="errors.password"
      class="mb-3"
    />

    <!-- Confirm Password -->
    <CommonInput
      v-model="form.confirmPassword"
      label="Nhập lại mật khẩu"
      placeholder="Xác nhận mật khẩu"
      type="password"
      icon="pi-lock"
      :error="errors.confirmPassword"
      class="mb-3"
    />

    <!-- Terms Checkbox -->
    <div class="mb-3 flex items-start">
      <Checkbox v-model="form.agreeTerms" inputId="agreeTerms" />
      <label for="agreeTerms" class="ml-2 text-sm text-gray-700">
        Tôi đồng ý với tất cả các Điều khoản & Điều kiện
      </label>
    </div>

    <!-- Submit Button -->
    <Button
      label="Đăng ký"
      class="w-full mb-3 bg-pink-500 hover:bg-pink-600 text-white"
      @click="onRegister"
    />

    <!-- Login Link -->
    <div class="text-center">
      <span class="text-sm text-gray-600">Bạn đã có tài khoản? </span>
      <a
        href="#"
        class="text-blue-600 font-medium hover:underline"
        @click="$emit('switchToLogin')"
      >
        Đăng nhập
      </a>
    </div>
  </Dialog>
</template>

<script setup>
import { ref, reactive } from "vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import CommonInput from "~/components/CommonInput.vue";

const visible = defineModel({ type: Boolean, default: false });
const form = reactive({
  username: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false,
});

const errors = reactive({
  username: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: "",
});

const emit = defineEmits(["hide", "switchToLogin"]);

const onRegister = () => {
  // Reset errors
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  // Validate
  if (!form.username) errors.username = "Tên đăng nhập không được để trống";
  if (!form.phone) errors.phone = "Số điện thoại không được để trống";
  if (!form.email) errors.email = "Email không được để trống";
  if (!form.password) errors.password = "Mật khẩu không được để trống";
  if (form.password !== form.confirmPassword)
    errors.confirmPassword = "Mật khẩu không khớp";
  if (!form.agreeTerms) errors.agreeTerms = "Vui lòng đồng ý điều khoản";

  // Check if any error
  const hasError = Object.values(errors).some((err) => err);
  if (hasError) return;

  console.log("Register:", form);
  // Gửi API ở đây
};
</script>
