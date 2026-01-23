<template>
  <div class="container my-5">

    <!-- MAIN TABS (NORMAL CLICK, NO SCROLL SPY) -->
    <ul class="nav nav-tabs mb-4">
      <li
        v-for="tab in tabs"
        :key="tab.key"
        class="nav-item"
      >
        <button
          class="nav-link"
          :class="{ active: activeMainTab === tab.key }"
          @click="switchMainTab(tab)"
        >
          {{ tab.label }}
        </button>
      </li>
    </ul>

    <!-- MAIN TAB CONTENT -->
    <div class="main-content">

      <!-- SUB TABS -->
      <ul
        v-if="activeTab.subTabs"
        class="nav nav-pills mb-3"
      >
        <li
          v-for="sub in activeTab.subTabs"
          :key="sub.key"
          class="nav-item"
        >
          <button
            class="nav-link"
            :class="{ active: activeSubTab === sub.key }"
            @click="scrollToSub(sub.key)"
          >
            {{ sub.label }}
          </button>
        </li>
      </ul>

      <!-- SUB TAB SCROLL AREA -->
      <div
        class="sub-scroll-area"
        ref="subScrollArea"
      >
        <section
          v-for="sub in activeTab.subTabs"
          :key="sub.key"
          :id="sub.key"
          class="sub-section"
          ref="subSections"
        >
          <h4>{{ sub.label }}</h4>

          <p
            v-for="(text, i) in sub.content"
            :key="i"
          >
            {{ text }}
          </p>

          <!-- space for scroll demo -->
          <div class="sub-spacer"></div>
        </section>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { aboutTabs } from '../mock/aboutTabs'

/* ------------------ STATE ------------------ */
const tabs = ref(aboutTabs)
const activeMainTab = ref(tabs.value[0].key)
const activeSubTab = ref(tabs.value[0].subTabs[0].key)

/* ------------------ COMPUTED ------------------ */
const activeTab = computed(() =>
  tabs.value.find(t => t.key === activeMainTab.value)
)

/* ------------------ REFS ------------------ */
const subScrollArea = ref(null)
const subSections = ref([])

let subObserver = null

/* ------------------ METHODS ------------------ */
const switchMainTab = (tab) => {
  activeMainTab.value = tab.key
  activeSubTab.value = tab.subTabs[0].key

  // reset scroll
  subScrollArea.value?.scrollTo({ top: 0 })
}

const scrollToSub = (key) => {
  const el = document.getElementById(key)
  el?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

/* ------------------ SCROLL SPY (SUB TABS ONLY) ------------------ */
onMounted(() => {
  subObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activeSubTab.value = entry.target.id
        }
      })
    },
    {
      root: subScrollArea.value,
      threshold: 0.3,
    }
  )

  subSections.value.forEach(section =>
    subObserver.observe(section)
  )
})

onBeforeUnmount(() => {
  subObserver && subObserver.disconnect()
})

/* ------------------ WATCH MAIN TAB CHANGE ------------------ */
watch(activeMainTab, () => {
  subObserver && subObserver.disconnect()

  setTimeout(() => {
    subSections.value.forEach(section =>
      subObserver.observe(section)
    )
  })
})
</script>

<style scoped>
/* MAIN CONTENT */
.main-content {
  border: 1px solid #eee;
  border-radius: 6px;
  padding: 20px;
}

/* SUB SCROLL AREA */
.sub-scroll-area {
  max-height: 420px;
  overflow-y: auto;
  padding-right: 10px;
}

/* SUB SECTIONS */
.sub-section {
  padding: 30px 10px;
  scroll-margin-top: 10px;
  border-bottom: 1px solid #ddd;
}

.sub-section h4 {
  margin-bottom: 15px;
}

/* SPACING */
.sub-spacer {
  height: 200px;
}
</style>
