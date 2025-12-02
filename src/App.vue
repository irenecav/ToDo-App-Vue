<script setup>
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
</script>

<template>
	<main class="container">
		<section class="card">
			<h1 class="title">ToDo App</h1>
			<TodoInput />
			<TodoList />
		</section>
	</main>
</template>

<style scoped>
.container {
	min-height: 100svh;
	display: grid;
	place-items: center;
	padding: 24px;
}
.card {
	width: 100%;
	max-width: 560px;
	background: var(--surface);
	border: 1px solid var(--border);
	border-radius: 12px;
	padding: 20px;
	box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}
.title {
	margin: 0 0 12px 0;
	font-size: 28px;
	line-height: 1.2;
}
</style>

 