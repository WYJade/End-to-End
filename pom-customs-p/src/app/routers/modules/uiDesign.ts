import { RouteRecordRaw } from 'vue-router';

export const uiDesignRouters: RouteRecordRaw[] = [
	{
		path: '/ui-design/customs',
		name: 'Customs',
		meta: {
			title: 'Customs',
			titleKey: 'menus.Customs',
			hidden: false,
			needCheckIsAdmin: false,
			icon: '<span class="material-icons-outlined">local_shipping</span>',
		},
		children: [
			{
				path: '/ui-design/customs/react-migration',
				name: 'React Migration',
				meta: {
					title: 'React Migration',
					titleKey: 'menus.ReactMigration',
					hidden: false,
					needCheckIsAdmin: false,
				},
				children: [
					{
						path: '/ui-design/customs/react-migration/create-isf-rm',
						name: 'Create ISF RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/create-isf-rm.vue'),
						meta: {
							title: 'Create ISF RM',
							titleKey: 'menus.CreateISFRM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/create-ocean-ams-rm',
						name: 'Create Ocean AMS RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/create-ocean-ams-rm.vue'),
						meta: {
							title: 'Create Ocean AMS RM',
							titleKey: 'menus.CreateOceanAMSRM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/create-t86-rm',
						name: 'Create T86 RM',
						component: async () => await import('@views/ui-design/customs/react-migration/create-t86-rm.vue'),
						meta: {
							title: 'Create T86 RM',
							titleKey: 'menus.CreateT86RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/isf-rm',
						name: 'ISF RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/isf-rm.vue'),
						meta: {
							title: 'ISF RM',
							titleKey: 'menus.ISFRM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/ocean-ams-rm',
						name: 'Ocean AMS RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/ocean-ams-rm.vue'),
						meta: {
							title: 'Ocean AMS RM',
							titleKey: 'menus.OceanAMSRM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/t86-rm',
						name: 'T86 RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/t86-rm.vue'),
						meta: {
							title: 'T86 RM',
							titleKey: 'menus.T86RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/create-7512-rm',
						name: 'Create 7512 RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/create-7512-rm.vue'),
						meta: {
							title: 'Create 7512 RM',
							titleKey: 'menus.Create7512RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/create-3461-rm',
						name: 'Create 3461 RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/create-3461-rm.vue'),
						meta: {
							title: 'Create 3461 RM',
							titleKey: 'menus.Create3461RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/3461-rm',
						name: '3461 RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/3461-rm.vue'),
						meta: {
							title: '3461 RM',
							titleKey: 'menus.3461RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/7512-rm',
						name: '7512 RM',
						component: async () => await import('@/views/ui-design/customs/react-migration/7512-rm.vue'),
						meta: {
							title: '7512 RM',
							titleKey: 'menus.7512RM',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/react-migration/filing-status',
						name: 'Filing Status',
						component: async () => await import('@/views/ui-design/customs/react-migration/filing-status.vue'),
						meta: {
							title: 'Filing Status',
							titleKey: 'menus.FilingStatus',
							hidden: false,
							needCheckIsAdmin: false,
						},
					},
				],
			},
					{
						path: '/ui-design/customs/ftz-e214/create',
						name: 'Create FTZ e214',
						component: async () => await import('@/views/ui-design/customs/ftz-e214/create.vue'),
						meta: {
							title: 'Create FTZ e214',
							titleKey: 'menus.CreateFTZe214',
							hidden: true,
							needCheckIsAdmin: false,
						},
					},
					{
						path: '/ui-design/customs/form-7501/create',
						name: 'Create Form 7501',
						component: async () => await import('@/views/ui-design/customs/form-7501/create.vue'),
						meta: {
							title: 'Create Form 7501',
							titleKey: 'menus.CreateForm7501',
							hidden: true,
							needCheckIsAdmin: false,
						},
					},
		],
	},
	{
		path: '/ui-design/inquiry',
		name: 'Inquiry',
		meta: {
			title: 'Inquiry',
			titleKey: 'menus.Inquiry',
			hidden: false,
			needCheckIsAdmin: false,
			icon: '<span class="material-icons-outlined">help_outline</span>',
		},
		children: [
			{
				path: '/ui-design/inquiry/new',
				name: 'New Inquiry',
				component: async () => await import('@/views/ui-design/inquiries/new.vue'),
				meta: {
					title: 'New Inquiry',
					titleKey: 'menus.NewInquiry',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/inquiry/my-inquiries',
				name: 'My Inquiries',
				component: async () => await import('@/views/ui-design/inquiries/my-inquiries.vue'),
				meta: {
					title: 'My Inquiries',
					titleKey: 'menus.MyInquiries',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
		],
	},
	{
		path: '/ui-design/accounting',
		name: 'Accounting',
		meta: {
			title: 'Accounting',
			titleKey: 'menus.Accounting',
			hidden: false,
			needCheckIsAdmin: false,
			icon: '<span class="material-icons-outlined">account_balance</span>',
		},
		children: [
			{
				path: '/ui-design/accounting/account-receivable-list',
				name: 'Account Receivable List',
				component: async () => await import('@/views/ui-design/accounting/account-receivable-list.vue'),
				meta: {
					title: 'Account Receivable List',
					titleKey: 'menus.AccountReceivableList',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/accounting/account-receivable',
				name: 'Account Receivable',
				component: async () => await import('@/views/ui-design/accounting/account-receivable.vue'),
				meta: {
					title: 'Account Receivable',
					titleKey: 'menus.AccountReceivable',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/accounting/account-payable',
				name: 'Account Payable',
				component: async () => await import('@/views/ui-design/accounting/account-payable.vue'),
				meta: {
					title: 'Account Payable',
					titleKey: 'menus.AccountPayable',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
		],
	},
];
