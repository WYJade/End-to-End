<template>
	<div class="page-navbar">
		<el-page-header :icon="null">
			<template #title />
			<template #content>
				<div class="flex items-center gap-4">
					<el-button type="info" class="rounded-none" text circle size="large" :click="goToHomePage">
						<el-icon>
							<span class="material-icons-outlined">
								directions_boat
							</span>
						</el-icon>
					</el-button>

					<div class="flex items-center">
						<select 
							v-model="selectedModule"
							class="border placeholder-[#88898B] bg-[#333847] text-sm rounded-lg focus:ring-[#9B51F5] focus:border-[#9B51F5] p-2.5 h-10 text-white border-0"
						>
							<option value="Foundation">Foundation</option>
							<option value="Order Management">Order Management</option>
							<option value="Shipment">Shipment</option>
							<option value="Customs house">Customs house</option>
							<option value="Accounting">Accounting</option>
							<option value="Project">Project</option>
							<option value="Admin">Admin</option>
						</select>
					</div>
				</div>
			</template>
			<template #extra>
				<div class="flex items-center">
					<el-dropdown>
						<span class="el-dropdown-link flex items-center mr-4 outline-0">
							<el-icon class="mr-1 text-[20px]">
								<span class="material-icons-outlined">
									g_translate
								</span>
							</el-icon>
							{{ t('common.language') }}
							<el-icon class="ml-1">
								<span class="material-icons-outlined">
									expand_more
								</span>
							</el-icon>
						</span>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item v-for="lang in SUPPORT_LOCALES" :key="lang.val" :class="[]"
									@click="changeLanguage(lang.val)">
									{{ lang.label }}
								</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
					<div class="flex items-center relative group">
						<div class="flex flex-row justify-between items-center">
							<el-badge :value="99">
								<el-avatar size="" class="is-themed">{{ firstName }}</el-avatar>
							</el-badge>
							<el-icon>
								<span class="material-icons-outlined">
									expand_more
								</span>
							</el-icon>
						</div>
						<ul
							class="absolute top-full -right-5 w-56 p-4 bg-secondary rounded-b-lg z-[10000] hidden group-hover:block">
							<li class="flex flex-row items-center justify-between">
								<span v-if="themeMode === 'dark'" class="flex items-center">
									<el-icon class="text-2xl">
										<span class="material-icons-outlined">
											dark_mode
										</span>
									</el-icon>
									<span class="ml-2 text-small">Dark Mode</span>
								</span>
								<span v-else class="flex items-center">
									<el-icon class="text-2xl">
										<span class="material-icons-outlined">
											light_mode
										</span>
									</el-icon>
									<span class="ml-2 text-small">Light Mode</span>
								</span>
								<el-switch v-model="modeSwitch" style="
										--el-switch-on-color: var(--purple-600);
										--el-switch-off-color: var(--orange-500);
									"@click="changeMode" />
							</li>
							<el-divider />
							<li class="flex flex-row items-center justify-between">
								<span class="flex items-center">
									<el-icon class="text-2xl">
										<span class="material-icons-outlined">
											palette
										</span>
									</el-icon>
									<span class="ml-2 text-small">Theme</span>
								</span>
								<span class="flex items-center gap-1">
									<span class="unis-blue block cursor-pointer" @click="changeTheme('unis-blue')">
										<span class="flex items-center justify-center rounded w-8 h-8 bg-brand">
											<el-icon v-if="themeName === 'unis-blue'"
												class="text-xl text-on-brand">
												<span class="material-icons-outlined">
													done
												</span>
											</el-icon>
										</span>
									</span>
									<span class="item-purple block cursor-pointer" @click="changeTheme('item-purple')">
										<span class="flex items-center justify-center rounded w-8 h-8 bg-brand">
											<el-icon v-if="themeName === 'item-purple'"
												class="text-xl text-on-brand">
												<span class="material-icons-outlined">
													done
												</span>
											</el-icon>
										</span>
									</span>
								</span>
							</li>
							<el-divider />
							<li class="flex items-center">
								<el-button class="w-full">
									<el-icon>
										<span class="material-icons-outlined">logout</span>
									</el-icon>
									Logout
								</el-button>
							</li>
						</ul>
					</div>
				</div>
			</template>
		</el-page-header>

		<div v-if="showNavMenu" class="nav-menu-dropdown">
			<div v-for="(items, menuTitle) in menuData[selectedModule]" :key="menuTitle" class="menu-group">
				<div 
					class="menu-item"
					:class="{ active: activeMenu === menuTitle }"
					@click="toggleMenu(menuTitle)"
				>
					<span>{{ menuTitle }}</span>
					<span v-if="items.subMenu" class="expand-icon">
						{{ activeMenu === menuTitle ? '-' : '+' }}
					</span>
				</div>

				<div v-if="activeMenu === menuTitle && items.subMenu" class="submenu">
					<!-- ... rest of the menu structure ... -->
				</div>
			</div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import { computed, onMounted, ref, watch, reactive } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useLang } from '@hooks/useLang';
import { SUPPORT_LOCALES } from '@constants/i18n';
import { useTheme } from '@hooks/useTheme';
import { ThemeMode } from '@constants/theme';
import { session } from '@services/session.service';

const Router = useRoute();
const { getMode, setMode, getTheme, setTheme } = useTheme();

const username = ref('');
const isEditRoute = ref(false);
const themeMode = ref(getMode().mode);
const themeName = ref(getTheme().theme);

const firstName = computed(() => {
	if (!username.value) return '';
	return username.value.charAt(0).toUpperCase();
});

const mode = computed(() => {
	return getMode().mode;
});

let modeSwitch = computed(() => {
	return mode.value === ThemeMode.DARK ? true : false;
});

const changeMode = () => {
	const modeValue = getMode().mode;
	setMode(modeValue === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK);
	// TODO:优化
	if (
		localStorage.mode === ThemeMode.DARK ||
		(!('mode' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
	) {
		document.documentElement.classList.add(ThemeMode.DARK);
	} else {
		document.documentElement.classList.remove(ThemeMode.DARK);
	}
	themeMode.value = getMode().mode;
};

const changeTheme = (t: string) => {
	setTheme(t);
	themeName.value = getTheme().theme;
};

watch(
	() => Router,
	(newVal: any) => {
		isEditRoute.value = newVal.meta.isEdit || false;
	},
	{
		deep: true,
		immediate: true,
	}
);

const goToHomePage = () => {
	router.push('/');
};

onMounted(() => {
	// let userInfo: any = localStorage.getItem('userInfo');
	// userInfo = userInfo && JSON.parse(userInfo);
	// username.value = userInfo.username;
});

const { t, locale } = useI18n();
const currentLocale = ref(locale.value);
const { changeLang } = useLang();

const changeLanguage = (lang: string) => {
	currentLocale.value = lang;
	changeLang(lang);
};

const logOut = () => {
	session.clean();
	router.push({ name: 'login' });
};

const selectedModule = ref('Foundation');
const activeMenu = ref<string | null>(null);
const activeSubMenu = ref<string | null>(null);
const activeThirdMenu = ref<string | null>(null);
const showNavMenu = ref(false);

const menuData = reactive({
	'Order Management': [
		{ title: 'Sales Order' },
		{ title: 'Purchase Order' },
		{ title: 'Delivery Order' },
		{ title: 'Work Order' },
		{ title: 'Return Order' },
		{ title: 'Transfer Inventory' }
	],
	'Shipment': [
		{ title: 'Quote order' },
		{ title: 'International Quote' },
		{ title: 'Book Shipment' },
		{ title: 'Schedule' },
		{ title: 'Tracking' }
	],
	'Customs house': [
		{ 
			title: 'US',
			subMenu: [
				{ 
					title: 'AMS',
					thirdMenu: [
						{ title: 'Ocean AMS' }
					]
				},
				{ title: 'ISF' },
				{ title: 'T86' }
			]
		},
		{ 
			title: 'China',
			subMenu: [
				{ title: 'Customs Export Declaration' }
			]
		}
	],
	'Foundation': [
		{ 
			title: 'Organization',
			subMenu: [
				{ title: 'Merchant' },
				{ title: 'Supplier' },
				{ title: 'Relationship' }
			]
		},
		{ 
			title: 'Product',
			subMenu: [
				{ title: 'Single Product' },
				{ title: 'Combo Product' }
			]
		},
		{ title: 'Inventory' },
		{ title: 'Carrier' },
		{ title: 'Location' },
		{ title: 'Ports' },
		{ title: 'Financial expenses' }
	],
	'Accounting': [
		{ title: 'Bills receivable' },
		{ title: 'Invoice' }
	],
	'Project': [
		{ title: 'Create Project' },
		{ title: 'My Project' }
	],
	'Admin': [
		{ title: 'Order Dispatch Routing' },
		{ title: 'Mapping' },
		{ title: 'Automation' }
	]
} as const);

const toggleMenu = (menuTitle: string) => {
	activeMenu.value = activeMenu.value === menuTitle ? null : menuTitle;
	activeSubMenu.value = null;
	activeThirdMenu.value = null;
};

const toggleSubMenu = (menuTitle: string, subIndex: number, title: string) => {
	const key = `${menuTitle}-${subIndex}`;
	if (title === 'AMS') {
		activeSubMenu.value = key;
	} else {
		activeSubMenu.value = activeSubMenu.value === key ? null : key;
	}
	activeThirdMenu.value = null;
};

const toggleThirdMenu = (menuTitle: string, subIndex: number, thirdIndex: number, title: string) => {
	const key = `${menuTitle}-${subIndex}-${thirdIndex}`;
	activeThirdMenu.value = activeThirdMenu.value === key ? null : key;
};
</script>

<style scoped>
/* Existing styles... */

/* Added navigation styles */
.nav-menu-dropdown {
	position: absolute;
	top: 100%;
	left: 0;
	background-color: #1e1e2d;
	border: 1px solid rgba(255,255,255,0.1);
	border-radius: 4px;
	margin-top: 4px;
	z-index: 1000;
}

.menu-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0.5rem 1rem;
	cursor: pointer;
	color: #fff;
	transition: background-color 0.2s;
}

.menu-item:hover {
	background-color: #333847;
}

.menu-item.active {
	background-color: #9B51F5;
}

.sub-item {
	padding-left: 2rem;
}

.third-level .sub-item {
	padding-left: 3rem;
}

.expand-icon {
	font-size: 1.2rem;
	color: #88898B;
}

.submenu {
	background-color: #23262F;
}
</style>
