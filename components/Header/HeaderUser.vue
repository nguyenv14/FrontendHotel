<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all duration-300',
      isPastHeader ? 'bg-white shadow-md' : 'bg-white/5 backdrop-blur-md',
    ]"
  >
    <!-- Logo -->
    <div class="flex items-center space-x-1">
      <img
        src="https://via.placeholder.com/30x30?text=MH"
        alt="MyHotel Logo"
        class="h-8 w-8 rounded"
      />
      <span class="font-bold text-blue-800 text-lg">MyHotel</span>
    </div>

    <!-- Menu Links -->
    <ul
      :class="[
        'hidden md:flex space-x-6 font-medium',
        isPastHeader ? 'text-gray-700' : 'text-white',
      ]"
    >
      <li v-for="(item, i) in menuItems" :key="i">
        <NuxtLink
          :to="item.to"
          class="flex items-center space-x-1 transition-colors duration-300"
          :class="route.path === item.to ? 'text-red-500' : 'hover:text-red-400'"
        >
          <i v-if="item.icon" :class="[item.icon, 'mr-1']"></i>
          <span>{{ item.label }}</span>
        </NuxtLink>
      </li>
    </ul>

    <!-- Right Icons -->
    <ul
      :class="[
        'flex items-center space-x-4',
        isPastHeader ? 'text-gray-700' : 'text-white',
      ]"
    >
      <li>
        <button
          class="flex items-center space-x-1 text-sm hover:text-blue-600 transition-colors"
        >
          <i class="pi pi-file mr-1"></i>
          <span>Kiểm Tra Đơn Hàng</span>
        </button>
      </li>

      <li>
        <i class="pi pi-bell cursor-pointer hover:text-blue-600 transition-colors"></i>
      </li>

      <!-- User menu -->
      <li class="relative">
        <i
          class="pi pi-user cursor-pointer hover:text-blue-600 transition-colors"
          @click="toggleUserMenu"
        ></i>

        <div
          v-if="showUserMenu"
          class="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 z-50"
        >
          <button
            class="block w-full text-left px-4 py-2 text-black hover:bg-gray-100 p-1"
            @click="openLogin"
          >
            Đăng Nhập
          </button>
          <button
            class="block w-full text-left px-4 py-2 text-black hover:bg-gray-100"
            @click="openRegister"
          >
            Đăng Ký
          </button>
        </div>
      </li>

      <li>
        <i class="pi pi-bars cursor-pointer hover:text-blue-600 transition-colors"></i>
      </li>
    </ul>
  </nav>
  <header class="relative w-full h-[500px] overflow-hidden">
    <!-- Background Image -->
    <div
      class="absolute inset-0 bg-cover bg-center"
      style="background-image: url('https://picsum.photos/1920/500?random=strawberry')"
    />

    <!-- Search Bar Container -->
    <div
      class="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-11/12 max-w-6xl bg-white rounded-xl shadow-lg p-6"
    >
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- Khách Sạn -->
        <div class="space-y-2">
          <h3 class="font-bold text-gray-800 flex items-center space-x-2">
            <i class="pi pi-building text-blue-600"></i>
            <span>Khách Sạn</span>
          </h3>
          <div class="space-y-1">
            <label class="block text-xs text-gray-500">Địa Điểm</label>
            <InputText
              v-model="searchLocation"
              placeholder="Khách Sạn, Địa Điểm, Điểm Đến"
              class="w-full text-sm"
            />
          </div>
        </div>

        <!-- Chuyến Bay -->
        <div class="space-y-2">
          <h3 class="font-bold text-gray-800 flex items-center space-x-2">
            <i class="pi pi-plane text-blue-600"></i>
            <span>Chuyến Bay</span>
          </h3>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-xs text-gray-500">Ngày đến</label>
              <Calendar
                v-model="checkInDate"
                dateFormat="dd-mm-yy"
                :showIcon="true"
                class="w-full text-sm"
                :manualInput="false"
              />
            </div>
            <div>
              <label class="block text-xs text-gray-500">Ngày về</label>
              <Calendar
                v-model="checkOutDate"
                dateFormat="dd-mm-yy"
                :showIcon="true"
                class="w-full text-sm"
                :manualInput="false"
              />
            </div>
          </div>
          <div class="text-center mt-2">
            <span
              class="inline-flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full text-sm font-medium text-gray-700"
            >
              {{ nightCount }} 🌙
            </span>
          </div>
        </div>

        <!-- Nhà Hàng -->
        <div class="space-y-2">
          <h3 class="font-bold text-gray-800 flex items-center space-x-2">
            <i class="pi pi-utensils text-blue-600"></i>
            <span>Nhà Hàng</span>
          </h3>
          <div class="space-y-1">
            <label class="block text-xs text-gray-500">Số phòng, số khách</label>
            <InputText v-model="guestInfo" class="w-full text-sm" />
          </div>
        </div>

        <!-- Biệt Thự - Nút tìm kiếm -->
        <div class="space-y-2">
          <h3 class="font-bold text-gray-800 flex items-center space-x-2">
            <i class="pi pi-home text-blue-600"></i>
            <span>Biệt Thự</span>
          </h3>
          <div class="flex items-end h-full">
            <Button
              icon="pi pi-search"
              class="ml-auto bg-blue-500 hover:bg-blue-600 text-white p-3 w-12 h-12 rounded-lg"
              @click="onSearch"
            />
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Dialogs -->
  <LoginDialog v-model:visible="showLoginDialog" @switchToRegister="switchToRegister" />
  <RegisterDialog v-model:visible="showRegisterDialog" @switchToLogin="switchToLogin" />
</template>

<script setup>
import { ref, computed } from "vue";
import InputText from "primevue/inputtext";
import Calendar from "primevue/calendar";
import Button from "primevue/button";
import { useRoute } from "vue-router";

const route = useRoute();

const showUserMenu = ref(false);
const showLoginDialog = ref(false);
const showRegisterDialog = ref(false);
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value;
};

// Mở dialog đăng nhập
const openLogin = () => {
  showUserMenu.value = false;
  showLoginDialog.value = true;
};

// Mở dialog đăng ký
const openRegister = () => {
  showUserMenu.value = false;
  showRegisterDialog.value = true;
};

// Chuyển từ login → register
const switchToRegister = () => {
  showLoginDialog.value = false;
  showRegisterDialog.value = true;
};

// Chuyển từ register → login
const switchToLogin = () => {
  showRegisterDialog.value = false;
  showLoginDialog.value = true;
};

// Reactive data
const searchLocation = ref("");
const checkInDate = ref(new Date(2025, 9, 2)); // October 2, 2025
const checkOutDate = ref(new Date(2025, 9, 3)); // October 3, 2025
const guestInfo = ref("Một phòng, 2 người lớn, 0 trẻ em");
const isPastHeader = ref(false);

const menuItems = [
  { label: "Trang Chủ", to: "/", icon: "fa-solid fa-house" },
  { label: "Khách Sạn", to: "/hotels", icon: "fa-solid fa-building" },
  { label: "Homestay", to: "/homestay", icon: "fa-solid fa-bed" },
  { label: "Nhà Hàng", to: "/restaurants", icon: "fa-solid fa-utensils" },
];

function handleScroll() {
  // Chiều cao header (500px như bạn set)
  const headerHeight = 100;
  isPastHeader.value = window.scrollY > headerHeight - 80;
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

// Tính số đêm
const nightCount = computed(() => {
  if (!checkInDate.value || !checkOutDate.value) return 0;
  const diffTime = Math.abs(checkOutDate.value - checkInDate.value);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Hàm tìm kiếm
const onSearch = () => {
  console.log("Searching...", {
    location: searchLocation.value,
    checkIn: checkInDate.value,
    checkOut: checkOutDate.value,
    guests: guestInfo.value,
  });
};
</script>

<style scoped>
:deep(.p-inputtext),
:deep(.p-calendar) {
  padding: 0.5rem 0.75rem;
}
</style>
