<template>
  <div>
    <!-- SEARCH -->
    <input
      class="form-control mb-3"
      placeholder="Search..."
      v-model="localSearch"
      @input="$emit('search', localSearch)"
    />

    <table class="table table-bordered">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">
            {{ col.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="row in rows" :key="row.id">
          <td v-for="col in columns" :key="col.key">
            {{ row[col.key] }}
          </td>
        </tr>

        <tr v-if="rows.length === 0">
          <td :colspan="columns.length" class="text-center">
            No data found
          </td>
        </tr>
      </tbody>
    </table>

    <!-- PAGINATION -->
    <nav class="d-flex justify-content-between">
      <button
        class="btn btn-sm btn-secondary"
        :disabled="page === 1"
        @click="$emit('page', page - 1)"
      >
        Prev
      </button>

      <span>Page {{ page }} of {{ totalPages }}</span>

      <button
        class="btn btn-sm btn-secondary"
        :disabled="page === totalPages"
        @click="$emit('page', page + 1)"
      >
        Next
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  columns: Array,
  rows: Array,
  page: Number,
  totalPages: Number,
});

const localSearch = ref('');
</script>
