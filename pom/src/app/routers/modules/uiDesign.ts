import { RouteRecordRaw } from 'vue-router';

export const uiDesignRouters: RouteRecordRaw[] = [
	{
		path: '/ui-design/pom',
		name: 'POM Navigation',
		meta: {
			title: 'POM Navigation',
			titleKey: 'menus.POMNavigation',
			hidden: false,
			needCheckIsAdmin: false,
			icon: '<span class="material-icons-outlined">navigation</span>',
		},
		children: [
			{
				path: '/ui-design/po-setup',
				name: 'PO Setup',
				component: async () => await import('@/views/ui-design/po-setup/index.vue'),
				meta: {
					title: 'PO Setup',
					titleKey: 'menus.POSetup',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/product-db',
				name: 'Product DB',
				component: async () => await import('@/views/ui-design/product-db/index.vue'),
				meta: {
					title: 'Product DB',
					titleKey: 'menus.ProductDB',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/product-db/view/:id',
				name: 'Product View',
				component: async () => await import('@/views/ui-design/product-db/view.vue'),
				meta: {
					title: 'Product View',
					titleKey: 'menus.ProductView',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/product-db/create',
				name: 'Create Product',
				component: async () => await import('@/views/ui-design/product-db/create.vue'),
				meta: {
					title: 'Create Product',
					titleKey: 'menus.CreateProduct',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/projects',
				name: 'Projects',
				component: async () => await import('@/views/ui-design/projects/index.vue'),
				meta: {
					title: 'Projects',
					titleKey: 'menus.Projects',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/projects/create',
				name: 'Create Project',
				component: async () => await import('@/views/ui-design/projects/create.vue'),
				meta: {
					title: 'Create Project',
					titleKey: 'menus.CreateProject',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/purchase-orders',
				name: 'Purchase Orders',
				component: async () => await import('@/views/ui-design/purchase-orders/index.vue'),
				meta: {
					title: 'Purchase Orders',
					titleKey: 'menus.PurchaseOrders',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/purchase-orders/:id',
				name: 'Purchase Order View',
				component: async () => await import('@/views/ui-design/purchase-orders/view.vue'),
				meta: {
					title: 'Purchase Order View',
					titleKey: 'menus.PurchaseOrderView',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/shipments',
				name: 'Shipments',
				component: async () => await import('@/views/ui-design/shipments/index.vue'),
				meta: {
					title: 'Shipments',
					titleKey: 'menus.Shipments',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/shipments/:id',
				name: 'Shipment View',
				component: async () => await import('@/views/ui-design/shipments/view.vue'),
				meta: {
					title: 'Shipment View',
					titleKey: 'menus.ShipmentView',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
		],
	},
	{
		path: '/ui-design/pom-depot',
		name: 'POM Depot',
		meta: {
			title: 'POM Depot',
			titleKey: 'menus.POMDepot',
			hidden: false,
			needCheckIsAdmin: false,
			icon: '<span class="material-icons-outlined">warehouse</span>',
		},
		children: [
			{
				path: '/ui-design/pom-depot/orders',
				name: 'Order Management',
				component: async () => await import('@/views/ui-design/pom-depot/orders/index.vue'),
				meta: {
					title: 'Order Management',
					titleKey: 'menus.OrderManagement',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/orders/create',
				name: 'Create Order',
				component: async () => await import('@/views/ui-design/pom-depot/orders/create.vue'),
				meta: {
					title: 'Create Order',
					titleKey: 'menus.CreateOrder',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/orders/:id',
				name: 'Order Details',
				component: async () => await import('@/views/ui-design/pom-depot/orders/view.vue'),
				meta: {
					title: 'Order Details',
					titleKey: 'menus.OrderDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/inventory',
				name: 'Inventory Management',
				component: async () => await import('@/views/ui-design/pom-depot/inventory/index.vue'),
				meta: {
					title: 'Inventory Management',
					titleKey: 'menus.InventoryManagement',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/inventory/:id',
				name: 'Product Details',
				component: async () => await import('@/views/ui-design/pom-depot/inventory/view.vue'),
				meta: {
					title: 'Product Details',
					titleKey: 'menus.ProductDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/rate-calculator',
				name: 'Rate Calculator',
				component: async () => await import('@/views/ui-design/pom-depot/rate-calculator/index.vue'),
				meta: {
					title: 'Rate & Fee Calculator',
					titleKey: 'menus.RateCalculator',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/rate-calculator/:id',
				name: 'Rate Details',
				component: async () => await import('@/views/ui-design/pom-depot/rate-calculator/view.vue'),
				meta: {
					title: 'Rate Details',
					titleKey: 'menus.RateDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/tracking',
				name: 'Tracking & Reporting',
				component: async () => await import('@/views/ui-design/pom-depot/tracking/index.vue'),
				meta: {
					title: 'Tracking & Reporting',
					titleKey: 'menus.TrackingReporting',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/tracking/:id',
				name: 'Tracking Details',
				component: async () => await import('@/views/ui-design/pom-depot/tracking/view.vue'),
				meta: {
					title: 'Tracking Details',
					titleKey: 'menus.TrackingDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/customers',
				name: 'Customer Management',
				component: async () => await import('@/views/ui-design/pom-depot/customers/index.vue'),
				meta: {
					title: 'Customer Management',
					titleKey: 'menus.CustomerManagement',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/customers/:id',
				name: 'Customer Details',
				component: async () => await import('@/views/ui-design/pom-depot/customers/view.vue'),
				meta: {
					title: 'Customer Details',
					titleKey: 'menus.CustomerDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/invoices',
				name: 'Invoice Management',
				component: async () => await import('@/views/ui-design/pom-depot/invoices/index.vue'),
				meta: {
					title: 'Invoice Management',
					titleKey: 'menus.InvoiceManagement',
					hidden: false,
					needCheckIsAdmin: false,
				},
			},
			{
				path: '/ui-design/pom-depot/invoices/:id',
				name: 'Invoice Details',
				component: async () => await import('@/views/ui-design/pom-depot/invoices/view.vue'),
				meta: {
					title: 'Invoice Details',
					titleKey: 'menus.InvoiceDetails',
					hidden: true,
					needCheckIsAdmin: false,
				},
			},
		],
	},
];
