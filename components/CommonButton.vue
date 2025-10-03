<template>
  <Button
    :label="label"
    :icon="icon"
    :loading="loading"
    :disabled="disabled"
    :class="[
      'common-button',
      sizeClasses,
      { 'opacity-60 cursor-not-allowed': disabled || loading },
    ]"
    @click="$emit('click', $event)"
  />
</template>

<script setup>
import Button from "primevue/button";

const props = defineProps({
  label: { type: String, default: "" },
  icon: { type: String, default: "" },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  size: {
    type: String,
    default: "md",
    validator: (value) => ["sm", "md", "lg"].includes(value),
  },
});

defineEmits(["click"]);

const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "text-xs px-3 py-1.5";
    case "lg":
      return "text-base px-6 py-3";
    default:
      return "text-sm px-4 py-2";
  }
});
</script>

<!-- ✅ Thêm @reference ở đây -->
<style scoped>
@reference "tailwindcss";

.common-button {
  @apply bg-pink-500 text-white font-medium rounded-lg border-0 shadow-sm transition-all duration-200;
}

.common-button:hover:not(:disabled):not(.p-disabled) {
  @apply bg-pink-600;
}

:deep(.p-button:focus) {
  @apply ring-2 ring-pink-300 ring-offset-0;
}
</style>
