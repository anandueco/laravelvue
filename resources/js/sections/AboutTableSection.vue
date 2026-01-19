<script setup>
import { ref, computed } from 'vue';
import DataTable from '@/components/DataTable.vue';

/* ================= MOCK DATA ================= */

const mockUsers = [
  { id: 1, name: 'John', email: 'john@test.com', role: 'Admin' },
  { id: 2, name: 'Sara', email: 'sara@test.com', role: 'User' },
  { id: 3, name: 'Alex', email: 'alex@test.com', role: 'User' },
  { id: 4, name: 'Mike', email: 'mike@test.com', role: 'Admin' },
  { id: 5, name: 'Emma', email: 'emma@test.com', role: 'User' },
  { id: 6, name: 'Chris', email: 'chris@test.com', role: 'User' },
  { id: 7, name: 'Sophia', email: 'sophia@test.com', role: 'Admin' },
  { id: 8, name: 'Daniel', email: 'daniel@test.com', role: 'User' },
];

/* ================= STATE ================= */

const page = ref(1);
const perPage = 4;
const searchText = ref('');
const roleFilter = ref('');

/* ================= COLUMNS ================= */

const columns = [
  { label: 'ID', key: 'id' },
  { label: 'Name', key: 'name' },
  { label: 'Email', key: 'email' },
  { label: 'Role', key: 'role' },
];

/* ================= FILTER + SEARCH ================= */

const filteredData = computed(() => {
  return mockUsers.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchText.value.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.value.toLowerCase());

    const matchesRole =
      !roleFilter.value || user.role === roleFilter.value;

    return matchesSearch && matchesRole;
  });
});

/* ================= PAGINATION ================= */

const totalPages = computed(() =>
  Math.ceil(filteredData.value.length / perPage)
);

const paginatedRows = computed(() => {
  const start = (page.value - 1) * perPage;
  return filteredData.value.slice(start, start + perPage);
});
</script>

<template>
  <div>
    <h3 class="mb-3">User List</h3>

    <!-- FILTER -->
    <select
      class="form-select mb-2"
      v-model="roleFilter"
      @change="page = 1"
    >
      <option value="">All Roles</option>
      <option value="Admin">Admin</option>
      <option value="User">User</option>
    </select>

    <DataTable
      :columns="columns"
      :rows="paginatedRows"
      :page="page"
      :totalPages="totalPages"
      @search="searchText = $event; page = 1"
      @page="page = $event"
    />
  </div>
</template>
