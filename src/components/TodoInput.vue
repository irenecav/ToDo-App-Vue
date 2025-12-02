<script setup>
import { ref } from 'vue'
import { useTodosStore } from '../stores/todos'

const store = useTodosStore()
const taskText = ref('')

function onSubmit() {
	if (!taskText.value.trim()) return
	store.addTask(taskText.value)
	taskText.value = ''
}
</script>

<template>
	<form class="todo-input" @submit.prevent="onSubmit">
		<input
			class="input"
			v-model.trim="taskText"
			type="text"
			placeholder="Añade una tarea..."
			aria-label="Nombre de la tarea"
			autocomplete="off"
		/>
		<button class="btn" type="submit" :disabled="!taskText">Add</button>
	</form>
	<p class="meta" aria-live="polite">
		<span>{{ store.pendingCount }} pendientes</span>
		<span> · </span>
		<span>{{ store.completedCount }} completadas</span>
	</p>
	<div class="actions">
		<button class="btn ghost" type="button" @click="store.markAll(true)" :disabled="store.totalCount === 0">
			Marcar todas
		</button>
		<button class="btn ghost" type="button" @click="store.markAll(false)" :disabled="store.totalCount === 0">
			Desmarcar todas
		</button>
		<button class="btn ghost danger" type="button" @click="store.clearCompleted()" :disabled="store.completedCount === 0">
			Borrar completadas
		</button>
	</div>
	<hr />
	</template>

<style scoped>
.todo-input {
	display: grid;
	grid-template-columns: 1fr auto;
	gap: 12px;
}
.input {
	font: inherit;
	padding: 10px 12px;
	border: 1px solid var(--border);
	border-radius: 8px;
	background: var(--surface-2);
}
.btn {
	font: inherit;
	padding: 10px 14px;
	border-radius: 8px;
	border: 1px solid var(--border);
	background: var(--primary);
	color: white;
	cursor: pointer;
}
.btn:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}
.btn.ghost {
	background: transparent;
	color: var(--text);
}
.btn.danger {
	border-color: #e53e3e;
	color: #e53e3e;
}
.meta {
	margin: 10px 0 0 0;
	color: var(--muted);
}
.actions {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin: 12px 0 0 0;
}
hr {
	margin: 16px 0;
	border: none;
	border-top: 1px solid var(--border);
}
</style>

 