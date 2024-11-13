<template>
  <div class="projects-page min-h-screen text-gray-100 p-6">
    <header class="mb-6">
      <h1 class="text-2xl font-bold text-white">Projects</h1>
    </header>
    <main>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div class="create-project-card rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors duration-200" @click="navigateToCreate">
          <div class="text-6xl text-purple-300 mb-4">+</div>
          <p class="text-lg font-semibold text-purple-300">Create a New Project</p>
        </div>
        <!-- Add existing project cards here if needed -->
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const navigateToCreate = () => {
  router.push('/ui-design/projects/create');
};
</script>

<style scoped>
.create-project-card {
  aspect-ratio: 1 / 1;
  border: 2px dashed #D8B4FE; /* This color matches text-purple-300 */
  background-color: transparent;
}
</style>
