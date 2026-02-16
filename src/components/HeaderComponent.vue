<template>
  <header class="app-header">
    <div class="header-inner">
      <h1 class="brand">Student Info App</h1>
      <nav class="nav">
        <router-link class="nav-link" to="/">Home</router-link>
        <router-link class="nav-link" to="/students">Students</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 12px;
  z-index: 50;
  padding: 18px 22px;
  border-radius: 12px;
  margin-bottom: 18px;
  border: 1px solid rgba(255,255,255,0.02);
  background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.005));
  backdrop-filter: blur(8px);
  width: 100%;
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 10px 40px rgba(2,6,23,0.35);
}

.header-inner {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap: 28px;
  max-width: 1100px;
  margin: 0 auto;
}

.brand {
  display:flex;
  align-items:center;
  gap:12px;
  font-size: 1.15rem;
  margin:0;
  color: var(--color-heading);
  font-weight:700;
}

.brand::before {
  content: '';
  width:40px;
  height:40px;
  border-radius:10px;
  background: linear-gradient(135deg,#d9d9df,#000000);
  box-shadow: 0 8px 20px rgba(59,130,246,0.12);
}

.nav {
  display:flex;
  gap: 10px;
  align-items:center;
}

.nav-link {
  padding: 8px 12px;
  border-radius: 999px;
  color: var(--color-text);
  background: transparent;
  text-decoration: none;
  border: 1px solid transparent;
  font-size:0.95rem;
  transition: background 0.15s, color 0.15s, transform 0.08s, box-shadow 0.12s;
}

.nav-link.router-link-active {
  background: linear-gradient(90deg#d9d9df,#000000);
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(2,6,23,0.25);
}
.nav-link:hover {
  background: rgba(255,255,255,0.02);
}
</style>
