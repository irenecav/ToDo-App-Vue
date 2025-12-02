import { defineStore } from 'pinia'

const LOCAL_STORAGE_KEY = 'todo-app-tasks'

function loadTasksFromStorage() {
	try {
		const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
		if (!raw) return []
		const parsed = JSON.parse(raw)
		if (!Array.isArray(parsed)) return []
		return parsed.map(item => ({
			id: item.id,
			text: String(item.text ?? ''),
			completed: Boolean(item.completed),
		}))
	} catch {
		return []
	}
}

export const useTodosStore = defineStore('todos', {
	state: () => ({
		tasks: loadTasksFromStorage(),
	}),
	getters: {
		totalCount: state => state.tasks.length,
		completedCount: state => state.tasks.filter(t => t.completed).length,
		pendingCount: state => state.tasks.filter(t => !t.completed).length,
	},
	actions: {
		addTask(text) {
			const normalized = String(text ?? '').trim()
			if (!normalized) return
			const newTask = {
				id: Date.now(),
				text: normalized,
				completed: false,
			}
			this.tasks.unshift(newTask)
			this.save()
		},
		toggleTask(taskId) {
			const task = this.tasks.find(t => t.id === taskId)
			if (!task) return
			task.completed = !task.completed
			this.save()
		},
		removeTask(taskId) {
			this.tasks = this.tasks.filter(t => t.id !== taskId)
			this.save()
		},
		markAll(completed) {
			const shouldComplete = Boolean(completed)
			this.tasks = this.tasks.map(t => ({ ...t, completed: shouldComplete }))
			this.save()
		},
		clearCompleted() {
			this.tasks = this.tasks.filter(t => !t.completed)
			this.save()
		},
		save() {
			try {
				localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(this.tasks))
			} catch {
				
			}
		},
	},
})

 