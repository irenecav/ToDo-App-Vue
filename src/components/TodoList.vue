<script setup>
import { useTodosStore } from '../stores/todos'

const store = useTodosStore()
</script>

<template>
	<ul v-if="store.tasks.length > 0" class="list">
		<li v-for="task in store.tasks" :key="task.id" class="item">
			<label class="task">
				<input
					type="checkbox"
					:checked="task.completed"
					@change="store.toggleTask(task.id)"
					:aria-label="`Marcar '${task.text}' como completada`"
				/>
				<span :class="{ done: task.completed }">{{ task.text }}</span>
			</label>
			<button class="remove" type="button" @click="store.removeTask(task.id)" aria-label="Eliminar tarea">
				Remove
			</button>
		</li>
	</ul>
	<p v-else class="empty">No hay tareas todavía. ¡Añade la primera!</p>
</template>

<style scoped>
.list {
	display: grid;
	gap: 10px;
	padding: 0;
	margin: 0;
	list-style: none;
}
.item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 10px 12px;
	border: 1px solid var(--border);
	border-radius: 8px;
	background: var(--surface-2);
}
.task {
	display: flex;
	align-items: center;
	gap: 10px;
}
.task input[type="checkbox"] {
	width: 18px;
	height: 18px;
}
.task .done {
	text-decoration: line-through;
	color: var(--muted);
}
.remove {
	border: none;
	background: transparent;
	color: #b83232;
	cursor: pointer;
}
.empty {
	text-align: center;
	color: var(--muted);
	padding: 24px 0;
}
</style>

 