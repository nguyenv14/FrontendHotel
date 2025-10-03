<template>
  <div class="common-input-wrapper">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      class="block text-sm font-medium text-gray-700 mb-1"
    >
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- Input Wrapper -->
    <div class="relative">
      <InputText
        :id="inputId"
        v-model="localValue"
        :type="type"
        :placeholder="placeholder"
        :class="[
          'w-full py-2 px-3 rounded border',
          error
            ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
            : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500',
          { 'pr-10': clearable && localValue },
        ]"
        @blur="$emit('blur')"
        @focus="$emit('focus')"
      >
        <!-- Icon bên trái -->
        <template #prefix v-if="icon">
          <i :class="`pi ${icon} text-gray-400`"></i>
        </template>

        <!-- Clear button bên phải -->
        <template #suffix v-if="clearable && localValue">
          <i
            class="pi pi-times text-gray-500 cursor-pointer hover:text-gray-700"
            @click="localValue = ''"
          ></i>
        </template>
      </InputText>

      <!-- Error message -->
      <p v-if="error" class="mt-1 text-sm text-red-600">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import InputText from "primevue/inputtext";

const props = defineProps({
  modelValue: { type: String, default: "" },
  label: { type: String, default: "" },
  placeholder: { type: String, default: "" },
  type: {
    type: String,
    default: "text",
    validator: (value) => ["text", "email", "password", "tel", "number"].includes(value),
  },
  icon: { type: String, default: "" }, // ví dụ: 'pi-user', 'pi-envelope'
  error: { type: String, default: "" },
  required: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "blur", "focus"]);

// Local state để đồng bộ với v-model
const localValue = ref(props.modelValue);

// Đồng bộ từ cha xuống con
watch(
  () => props.modelValue,
  (newVal) => {
    localValue.value = newVal;
  }
);

// Emit khi thay đổi
watch(localValue, (newVal) => {
  emit("update:modelValue", newVal);
});

// Tạo ID duy nhất
const inputId = computed(() => {
  return (
    props.label?.replace(/\s+/g, "-").toLowerCase() ||
    "common-input-" + Math.random().toString(36).substr(2, 9)
  );
});
</script>

<style scoped>
.common-input-wrapper {
  @apply w-full;
}
</style>
