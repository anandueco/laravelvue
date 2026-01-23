<template>
  <div class="container mt-4">

    <!-- Tabs -->
    <ul class="nav nav-tabs">
      <li class="nav-item">
        <button
          class="nav-link"
          :class="{ active: activeTab === 'tab1' }"
          @click="activeTab = 'tab1'"
        >
          Tab 1
        </button>
      </li>

      <li class="nav-item">
        <button
          class="nav-link"
          :class="{ active: activeTab === 'tab2' }"
          @click="activeTab = 'tab2'"
        >
          Tab 2
        </button>
      </li>
    </ul>

    <!-- TAB 1 -->
    <div v-if="activeTab === 'tab1'" class="mt-4">
      <label>Select Item</label>

      <select v-model="selectedItem" class="form-control">
        <option disabled value="">-- Select --</option>
        <option
          v-for="item in items"
          :key="item.id"
          :value="item.id"
        >
          {{ item.name }}
        </option>
      </select>
    </div>

    <!-- TAB 2 -->
    <div v-if="activeTab === 'tab2'" class="mt-4">
      <div v-if="loading">Loading...</div>
      <pre v-else>{{ apiResponse }}</pre>
    </div>

  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'Test',

  data() {
    return {
      activeTab: 'tab1',
      selectedItem: null,

      items: [
        { id: 101, name: 'Option A' },
        { id: 102, name: 'Option B' }
      ],

      loading: false,
      apiResponse: null
    }
  },

  watch: {
    activeTab(tab) {
      if (tab === 'tab2') {
        this.fetchTab2Data()
      }
    }
  },

  methods: {
    fetchTab2Data() {
      if (!this.selectedItem) {
        this.apiResponse = 'Select item from Tab 1'
        return
      }

      this.loading = true

      axios.get('/api/test-data', {
        params: {
          item_id: this.selectedItem
        }
      })
      .then(res => {
        this.apiResponse = res.data
      })
      .catch(() => {
        this.apiResponse = 'API Error'
      })
      .finally(() => {
        this.loading = false
      })
    }
  }
}
</script>
