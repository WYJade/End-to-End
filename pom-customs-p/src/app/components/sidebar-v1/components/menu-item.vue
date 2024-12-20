<!-- eslint-disable vue/no-v-html -->
<!-- eslint-disable vue/no-v-text-v-html-on-component -->
<template>
	<el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
		<template #title>
			<span v-html="route.meta?.icon"></span>
			<span>{{ $t(route.meta?.titleKey) }}</span>
		</template>
		<menu-item v-for="(child, index) in route.children" :key="index" :route="child" />
	</el-sub-menu>
	<el-menu-item v-else :index="route.path">
		<span v-html="route.meta?.icon"></span>
		<template #title>{{ $t(route.meta?.titleKey) }}</template>
	</el-menu-item>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';

defineProps({
	route: {
		type: Object,
		required: true,
	},
});
</script>
