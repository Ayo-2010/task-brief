<template>
  <div class="flex min-h-screen w-full bg-[#eef0f3] text-[#172033]">
    <button
      type="button"
      class="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-[#dfe3ea] bg-white text-[#1f2a44] shadow-sm lg:hidden"
      :aria-label="mobileOpen ? 'Close categories' : 'Open categories'"
      :aria-expanded="mobileOpen"
      @click="mobileOpen = !mobileOpen"
    >
      <svg v-if="!mobileOpen" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
      </svg>
      <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
      </svg>
    </button>

    <button
      v-if="mobileOpen"
      type="button"
      class="fixed inset-0 z-20 bg-[#1d2433]/25 lg:hidden"
      aria-label="Close categories"
      @click="mobileOpen = false"
    />

    <aside
      class="fixed inset-y-0 left-0 z-30 flex w-[280px] shrink-0 flex-col border-r border-[#dde2ea] bg-[#f8f9fb] px-5 py-7 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
      :class="mobileOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="flex h-11 items-center px-2">
        <div class="mr-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#3157d5] text-white shadow-sm">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
            <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" />
          </svg>
        </div>
        <h2 class="text-[22px] font-bold tracking-tight">Study Track</h2>
      </div>

      <nav class="mt-9 flex flex-col gap-1.5" aria-label="Task categories">
        <button
          v-for="category in categories"
          :key="category.name"
          type="button"
          class="flex h-12 w-full items-center justify-between rounded-xl px-3 text-left text-[15px] font-semibold transition-colors"
          :class="selectedCategory === category.name
            ? 'bg-white text-[#254bc1] shadow-[0_1px_0_rgba(30,42,68,.04),0_5px_18px_rgba(30,42,68,.07)]'
            : 'text-[#667085] hover:bg-white/70 hover:text-[#252f43]'"
          @click="selectCategory(category.name)"
        >
          <span class="flex items-center gap-3">
            <span
              class="h-2 w-2 rounded-full"
              :style="{ backgroundColor: category.color }"
              aria-hidden="true"
            />
            {{ category.name }}
          </span>
          <span
            class="min-w-7 rounded-md px-1.5 py-1 text-center text-xs"
            :class="selectedCategory === category.name ? 'bg-[#edf2ff]' : 'bg-[#edf0f4] text-[#7a8496]'"
          >
            {{ category.count }}
          </span>
        </button>
      </nav>
    </aside>

    <main class="min-w-0 flex-1 px-4 pb-8 pt-20 lg:px-8 lg:pb-10 lg:pt-8 xl:px-10">
      <header class="mb-6">
        <p class="text-sm font-medium text-[#7b8495]">Thursday, 10 December</p>
        <h1 class="mt-1 text-[34px] font-bold tracking-tight text-[#172033] lg:text-[38px]">My Tasks</h1>
      </header>

      <form
        class="mb-5 flex flex-col gap-2 rounded-2xl border border-[#e5e8ee] bg-white p-2 shadow-[0_8px_24px_rgba(30,42,68,.05)] sm:flex-row"
        @submit.prevent="addTask"
      >
        <label class="sr-only" for="new-task">Task name</label>
        <input
          id="new-task"
          v-model="newTaskTitle"
          type="text"
          placeholder="What do you want to do?"
          class="h-12 min-w-0 flex-1 rounded-xl border border-[#e3e6ec] bg-[#f7f8fa] px-4 text-[15px] outline-none transition placeholder:text-[#99a1af] focus:border-[#7390df] focus:ring-3 focus:ring-[#3157d5]/10"
        />
        <label class="sr-only" for="new-task-category">Subject</label>
        <select
          id="new-task-category"
          v-model="newTaskSubject"
          class="h-12 rounded-xl border border-[#e3e6ec] bg-[#f7f8fa] px-3 text-[14px] font-semibold text-[#4d596d] outline-none transition focus:border-[#7390df] focus:ring-3 focus:ring-[#3157d5]/10 sm:w-[150px]"
        >
          <option v-for="subject in subjects" :key="subject" :value="subject">{{ subject }}</option>
        </select>
        <button
          type="submit"
          class="h-12 rounded-xl bg-[#3157d5] px-5 text-[14px] font-bold text-white shadow-[0_5px_14px_rgba(49,87,213,.18)] transition hover:bg-[#294bbb] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!newTaskTitle.trim()"
        >
          Add task
        </button>
      </form>

      <div class="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-label="Task list" class="min-w-0">
          <div v-if="filteredTasks.length" class="flex flex-col gap-2.5">
            <article
              v-for="task in filteredTasks"
              :key="task.id"
              class="group flex min-h-[68px] items-center gap-3 rounded-2xl border border-[#e5e8ee] bg-white px-3 py-3 shadow-[0_4px_16px_rgba(30,42,68,.035)] transition hover:border-[#d9deea] sm:px-4"
            >
              <label class="relative flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center">
                <input
                  v-model="task.completed"
                  type="checkbox"
                  class="peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border-2 border-[#c6ccd7] bg-white transition checked:border-[#3157d5] checked:bg-[#3157d5]"
                  :aria-label="`Mark ${task.title} ${task.completed ? 'incomplete' : 'complete'}`"
                />
                <svg
                  viewBox="0 0 16 16"
                  class="pointer-events-none absolute h-3.5 w-3.5 opacity-0 peer-checked:opacity-100"
                  fill="none"
                  stroke="white"
                  stroke-width="2.2"
                  aria-hidden="true"
                >
                  <path d="M3 8.2l3 3L13 4.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </label>

              <p
                class="min-w-0 flex-1 text-[15px] font-semibold leading-5 text-[#273147]"
                :class="{ 'text-[#9aa2af] line-through decoration-[#b7bdc7]': task.completed }"
              >
                {{ task.title }}
              </p>

              <span
                class="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-bold"
                :style="{ color: subjectStyle(task.subject).text, backgroundColor: subjectStyle(task.subject).background }"
              >
                {{ task.subject }}
              </span>

              <button
                type="button"
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#a2a9b5] transition hover:bg-[#f1f3f6] hover:text-[#d44a4a] focus:outline-none focus:ring-2 focus:ring-[#3157d5]/20"
                :aria-label="`Delete ${task.title}`"
                @click="deleteTask(task.id)"
              >
                <svg viewBox="0 0 24 24" class="h-[17px] w-[17px]" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </article>
          </div>

          <div v-else class="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9dee7] bg-white/60 px-6 text-center">
            <p class="text-base font-bold text-[#384256]">No tasks here</p>
            <p class="mt-1 text-sm text-[#8992a2]">Choose another category or add a new task.</p>
          </div>
        </section>

        <aside class="rounded-2xl border border-[#e5e8ee] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(30,42,68,.055)]" aria-label="Progress">
          <p class="text-xs font-bold uppercase tracking-[0.12em] text-[#8b94a3]">Overall progress</p>
          <div class="mt-3 flex items-end justify-between gap-4">
            <p class="text-[42px] font-bold leading-none tracking-tight text-[#1d2638]">{{ overallPercent }}%</p>
            <p class="pb-1 text-sm font-medium text-[#7b8495]">{{ completedCount }} of {{ tasks.length }} tasks done</p>
          </div>
          <div class="mt-4 h-2 overflow-hidden rounded-full bg-[#edf0f4]" role="progressbar" :aria-valuenow="overallPercent" aria-valuemin="0" aria-valuemax="100">
            <div class="h-full rounded-full bg-[#3157d5] transition-[width] duration-300" :style="{ width: `${overallPercent}%` }" />
          </div>

          <div class="mt-6 flex flex-col gap-4">
            <div v-for="subject in subjects" :key="subject" class="flex flex-col gap-2">
              <div class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-2 font-bold text-[#4a5568]">
                  <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: subjectStyle(subject).dot }" />
                  {{ subject }}
                </span>
                <span class="text-[#8b94a3]">{{ subjectCompleted(subject) }} of {{ subjectTotal(subject) }}</span>
              </div>
              <div class="h-1.5 overflow-hidden rounded-full bg-[#edf0f4]" role="progressbar" :aria-label="`${subject} progress`" :aria-valuenow="subjectPercent(subject)" aria-valuemin="0" aria-valuemax="100">
                <div
                  class="h-full rounded-full transition-[width] duration-300"
                  :style="{ width: `${subjectPercent(subject)}%`, backgroundColor: subjectStyle(subject).dot }"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const subjects = ['MCE 101', 'PHY 101', 'MTH 101', 'Personal']

const tasks = getData("/api/list")

const selectedCategory = ref('All tasks')
const newTaskTitle = ref('')
const newTaskSubject = ref('MCE 101')
const mobileOpen = ref(false)

const categoryNames = ['All tasks', ...subjects]
const categories = computed(() =>
  categoryNames.map((name) => ({
    name,
    count: name === 'All tasks'
      ? tasks.value.length
      : tasks.value.filter((task) => task.subject === name).length,
    color: name === 'All tasks'
      ? '#3157d5'
      : subjectStyle(name).dot,
  })),
)

const filteredTasks = computed(() =>
  selectedCategory.value === 'All tasks'
    ? tasks.value
    : tasks.value.filter((task) => task.subject === selectedCategory.value),
)

const completedCount = computed(() => tasks.value.filter((task) => task.completed).length)
const overallPercent = computed(() =>
  tasks.value.length ? Math.round((completedCount.value / tasks.value.length) * 100) : 0,
)

function selectCategory(category) {
  selectedCategory.value = category
  mobileOpen.value = false
}

function addTask() {
  const title = newTaskTitle.value.trim()
  if (!title) return
  tasks.value.push({
    id: Date.now(),
    subject: newTaskSubject.value,
    title,
    completed: false,
  })
  newTaskTitle.value = ''
  selectedCategory.value = 'All tasks'
}

function deleteTask(id) {
  tasks.value = tasks.value.filter((task) => task.id !== id)
}

function subjectTotal(subject) {
  return tasks.value.filter((task) => task.subject === subject).length
}

function subjectCompleted(subject) {
  return tasks.value.filter((task) => task.subject === subject && task.completed).length
}

function subjectPercent(subject) {
  const total = subjectTotal(subject)
  return total ? Math.round((subjectCompleted(subject) / total) * 100) : 0
}

function subjectStyle(subject) {
  if (subject === 'MCE 101') {
    return { text: '#3157d5', background: '#edf2ff', dot: '#3157d5' }
  }
  if (subject === 'PHY 101') {
    return { text: '#26734d', background: '#eaf6ef', dot: '#4f9d73' }
  }
  if (subject === 'MTH 101') {
    return { text: '#9a6518', background: '#fff4df', dot: '#d79a38' }
  }
  return { text: '#8a4d91', background: '#f7edf8', dot: '#ad73b2' }
}


async function getData(pat) {
  let patt = "http://localhost:5000" + pat
  try {
    const response = await fetch(patt);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}


async function sendData(payload) {
  try {
    const response = await fetch('http://localhost:5000/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 
      },
      body: JSON.stringify(payload),
    });
    
    const result = await response.json();
    console.log('Success:', result);
  } catch (error) {
    console.error('Error sending data:', error);
  }
}

sendData({ name: 'New Item' });



</script>
