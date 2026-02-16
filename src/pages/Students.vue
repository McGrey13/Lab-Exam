<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import StudentComponent from '../components/StudentComponent.vue'

const students = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/users'
    )
students.value = response.data

  } catch (err) {
    error.value = "Failed to fetch data."
  } finally {
    loading.value = false
  }
})
</script>
<template>
  <div class="students-page">

    <aside class="page-side">
      <h2 class="page-title">Students List</h2>
      <p class="page-desc">
        Browse the students fetched from a public API — click a card to reveal more details.
      </p>

      <div class="stats">
        <div class="stat">
          <div class="stat-number">
            {{ loading ? '...' : students.length }}
          </div>
          <div class="stat-label">Students</div>
        </div>
      </div>
    </aside>

    <main class="page-main">

      <div v-if="loading" class="loader-wrapper">
        <div class="spinner"></div>
      </div>
      
      <p v-else-if="error" class="error">
        {{ error }}
      </p>

      <div v-else class="students-grid">
        <StudentComponent
          v-for="student in students"
          :key="student.id"
          :name="student.name"
          :course="'BSIT'"
          :year="'3rd Year'"
        />
      </div>

    </main>
  </div>
</template>


<style scoped>
.students-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 8px 4px;
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 28px;
  align-items: start;
}

.page-side {
  background: linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005));
  border: 1px solid var(--color-border);
  padding: 18px;
  border-radius: 12px;
  height: fit-content;
}

.page-title { margin: 0 0 8px 0; color: var(--color-heading); font-size: 1.05rem; font-weight:600; }
.page-desc { color: var(--color-text); opacity: 0.82; margin-bottom: 12px; font-size: 0.95rem; }

.stats { display:flex; gap:12px; margin-top:12px; }
.stat { background: rgba(255,255,255,0.02); padding:8px 10px; border-radius:8px; text-align:center; min-width:68px; }
.stat-number { font-weight:700; color:var(--color-heading); }
.stat-label { font-size:0.75rem; color:var(--color-text); opacity:0.7; }

.students-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 18px; align-items: start; }
.muted { color: var(--color-text); opacity: 0.8; }
.error { color: #ef4444; }

@media (max-width: 1023px) {
  .students-page { grid-template-columns: 1fr; padding: 0; }
  .page-side { order: -1; margin-bottom: 14px; }
}


.loader-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #ddd;
  border-top: 5px solid #78788a;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

</style>
