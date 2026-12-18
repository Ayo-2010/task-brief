import { computed, ref } from 'vue'

type Subject = 'MCE 101' | 'PHY 101' | 'MTH 101' | 'Personal'
type Task = {
  id: number
  subject: Subject
  title: string
  completed: boolean
}
export const tasks = ref<Task[]>([
  { id: 1, subject: 'PHY 101', title: 'Solve Mechanics assignment 3', completed: true },
  { id: 2, subject: 'MCE 101', title: 'Review lecture slides', completed: false },
  { id: 3, subject: 'MCE 101', title: 'Complete circuit problems', completed: false },
  { id: 4, subject: 'MTH 101', title: 'Prepare calculus practice set', completed: false },
  { id: 5, subject: 'Personal', title: 'Organize study materials', completed: false },
])
