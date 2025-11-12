<template>
  <div class="container">
    <h1 class="title">{{ title }}</h1>

    <!-- 计数器示例（全局状态） -->
    <div class="card">
      <h2>计数器（全局状态）</h2>
      <p class="count-display">当前计数: {{ globalCount }}</p>
      <div class="button-group">
        <button @click="increment" class="btn btn-primary">增加</button>
        <button @click="decrement" class="btn btn-danger">减少</button>
        <button @click="reset" class="btn btn-secondary">重置</button>
      </div>
      <p class="hint">💡 这个计数器与 Astro 和 React 组件共享状态</p>
    </div>

    <!-- 输入框示例 -->
    <div class="card">
      <h2>输入框</h2>
      <input
        v-model="text"
        type="text"
        placeholder="输入一些文字..."
        class="input"
      />
      <p v-if="text" class="result">
        你输入了: <strong>{{ text }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useStore } from "@nanostores/vue";
import { count, incrementCount } from "../stores/counterStore";

interface Props {
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: "Vue 组件示例",
});

// 使用全局状态
const globalCount = useStore(count);
const text = ref("");

const increment = () => {
  incrementCount();
};

const decrement = () => {
  count.set(count.get() - 1);
};

const reset = () => {
  count.set(0);
};
</script>

<style scoped>
.container {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
  font-family: system-ui, sans-serif;
}

.title {
  color: #3b82f6;
  margin-bottom: 1.5rem;
}

.card {
  padding: 1.5rem;
  background: #f3f4f6;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.card h2 {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #1f2937;
}

.count-display {
  font-size: 2rem;
  font-weight: bold;
  color: #1f2937;
  margin: 1rem 0;
}

.button-group {
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.9;
}

.btn-primary {
  background: #3b82f6;
}

.btn-danger {
  background: #ef4444;
}

.btn-secondary {
  background: #6b7280;
}

.input {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  margin-bottom: 1rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
}

.result {
  padding: 1rem;
  background: #dbeafe;
  border-radius: 6px;
  color: #1e40af;
  margin: 0;
}

.result strong {
  color: #1e3a8a;
}

.hint {
  margin-top: 1rem;
  font-size: 0.875rem;
  color: #6b7280;
  font-style: italic;
}
</style>
