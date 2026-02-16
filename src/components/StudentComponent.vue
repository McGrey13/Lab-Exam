<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  name: String,
  course: String,
  year: String
})

const showDetails = ref(false)

function toggleDetails() {
  showDetails.value = !showDetails.value
}

const initials = computed(() => {
  if (!props.name) return ''
  return props.name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
})
</script>

<template>
  <article class="student-card">
    <header class="student-head">
      <div class="avatar">{{ initials }}</div>
      <h3 class="student-name">{{ name }}</h3>
    </header>

    <div class="student-actions">
      <button class="toggle-btn" @click="toggleDetails" :aria-expanded="showDetails">
        {{ showDetails ? 'Hide' : 'Show' }} Details
      </button>
    </div>

    <transition name="fade" mode="out-in">
      <div v-if="showDetails" class="details">
        <div class="meta">
          <span class="pill">{{ course }}</span>
          <span class="pill muted">{{ year }}</span>
        </div>
        <p class="desc">Enrolled in <strong>{{ course }}</strong> — <em>{{ year }}</em></p>
      </div>
    </transition>
  </article>
</template>

<style scoped>
.student-card {
  background: linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005));
  border: 1px solid rgba(255,255,255,0.03);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  box-shadow: 0 6px 18px rgba(2,6,23,0.04);
}

.student-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 50px rgba(2,6,23,0.45);
}

.student-head {
  display:flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width:48px;
  height:48px;
  border-radius:50%;
  background: linear-gradient(135deg,#d9d9df,#000000);
  color: white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-weight:700;
  font-size:14px;
  flex-shrink:0;
  box-shadow: 0 6px 12px rgba(2,6,23,0.12);
}

.student-name {
  margin:0;
  font-size:1rem;
  color:var(--color-heading);
}

.student-actions { display:flex; align-items:center; gap:8px; margin-left:auto; }

.toggle-btn {
  background: linear-gradient(90deg,#d9d9df,#000000);
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: transform 0.12s ease, opacity 0.12s;
  box-shadow: 0 8px 20px rgba(59,130,246,0.12);
}

.toggle-btn:hover { opacity: 0.96; transform: translateY(-1px); }
.toggle-btn:active { transform: translateY(1px); }

.details {
  background: transparent;
  border-radius: 8px;
  padding: 8px 0 0 0;
  color: var(--color-text);
  font-size: 0.93rem;
  line-height: 1.4;
}

.meta { display:flex; gap:8px; margin-bottom:8px; }
.pill { background: linear-gradient(90deg,#d9d9df,#000000); color: white; padding:4px 8px; border-radius:999px; font-size:0.75rem; font-weight:600; }
.pill.muted { background: rgba(255,255,255,0.03); color: var(--color-text); opacity:0.9; border: 1px solid rgba(255,255,255,0.02); }
.desc { margin:0; color: var(--color-text); opacity:0.85; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-6px); }
.fade-enter-to, .fade-leave-from { opacity: 1; transform: translateY(0); }

.details p { margin: 6px 0; }
</style>

<style scoped>
.student-card {
  background: linear-gradient(180deg, var(--color-background-soft), var(--color-background));
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 6px 18px rgba(2,6,23,0.04);
}

.student-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(2,6,23,0.08);
}

.student-head {
  display:flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width:44px;
  height:44px;
  border-radius:50%;
  background: linear-gradient(135deg#d9d9df,#000000);
  color: white;
  display:flex;
  align-items:center;
  justify-content:center;
  font-weight:700;
  font-size:16px;
  flex-shrink:0;
  box-shadow: 0 6px 12px rgba(41, 128, 185, 0.12);
}

.student-name {
  margin:0;
  font-size:1rem;
  color:var(--color-heading);
}

.toggle-btn {
  background: linear-gradient(90deg,#d9d9df,#000000);
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: transform 0.08s ease, opacity 0.12s;
  box-shadow: 0 8px 20px rgba(2,6,23,0.06);
}

.toggle-btn:hover { opacity: 0.95; transform: translateY(-1px); }
.toggle-btn:active { transform: translateY(1px); }

.details {
  background: transparent;
  border-radius: 8px;
  padding: 8px 0;
  color: var(--color-text);
  font-size: 0.93rem;
  line-height: 1.4;
}

.details p { margin: 6px 0; }
</style>
