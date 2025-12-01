import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  Ship, 
  Warehouse, 
  ShoppingCart,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Truck,
  AlertTriangle,
  RefreshCw,
  Link2,
  DollarSign
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: React.ReactNode
}

interface SubMenuItem {
  name: string
  href: string
  icon: React.ElementType
}

interface NavigationItem {
  name: string
  href?: string
  icon: React.ElementType
  subItems?: SubMenuItem[]
}

const navigation: NavigationItem[] = [
  { 
    name: 'End to End', 
    icon: Truck,
    subItems: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'Purchase Order', href: '/pos', icon: Package },
      { name: 'Freight', href: '/shipments', icon: Ship },
      { name: 'Customs', href: '/exceptions', icon: AlertTriangle },
      { name: 'Warehouse', href: '/warehouse', icon: Warehouse },
      { name: 'Finance', href: '/marketplace', icon: DollarSign },
    ]
  },
]

export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [expandedMenus, setExpandedMenus] = React.useState<string[]>(['End to End']) // 默认展开 End to End

  // 检查当前路径是否在某个父菜单下
  const isMenuActive = (item: NavigationItem) => {
    if (item.href) {
      return location.pathname === item.href
    }
    if (item.subItems) {
      return item.subItems.some(sub => location.pathname === sub.href)
    }
    return false
  }

  // 切换菜单展开/收起
  const toggleMenu = (menuName: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuName) 
        ? prev.filter(name => name !== menuName)
        : [...prev, menuName]
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation Bar - Simplified */}
      <header className="bg-slate-800 text-white h-14 flex items-center justify-between px-6 shadow-lg z-50">
        {/* Left: Logo & Brand */}
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-lg font-semibold hidden sm:inline">Supply Chain Portal</span>
        </Link>

        {/* Right: Mobile Menu Button */}
        <div className="flex items-center">
          <button
            className="md:hidden p-2 rounded-md text-gray-300 hover:bg-slate-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
      {/* Left Sidebar - Desktop */}
      <aside 
        className={cn(
          'hidden lg:flex lg:flex-col bg-white border-r border-gray-200 transition-all duration-300',
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
        )}
      >
        {/* Logo / Brand - Removed, now in top header */}
        <div className="h-4"></div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = isMenuActive(item)
            const Icon = item.icon
            const isExpanded = expandedMenus.includes(item.name)
            const hasSubItems = item.subItems && item.subItems.length > 0

            return (
              <div key={item.name}>
                {/* 父级菜单或普通菜单项 */}
                {hasSubItems ? (
                  <button
                    onClick={() => !sidebarCollapsed && toggleMenu(item.name)}
                    className={cn(
                      'w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all',
                      isActive
                        ? 'bg-purple-50 text-purple-900'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900',
                      sidebarCollapsed ? 'justify-center' : 'justify-between'
                    )}
                    title={sidebarCollapsed ? item.name : undefined}
                  >
                    <div className={cn('flex items-center', !sidebarCollapsed && 'space-x-3')}>
                      <Icon className={cn('flex-shrink-0', sidebarCollapsed ? 'w-6 h-6' : 'w-5 h-5')} />
                      {!sidebarCollapsed && <span>{item.name}</span>}
                    </div>
                    {!sidebarCollapsed && (
                      isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-500" />
                      )
                    )}
                  </button>
                ) : (
                  <Link
                    to={item.href!}
                    className={cn(
                      'flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all',
                      isActive
                        ? 'bg-purple-100 text-purple-900 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                      sidebarCollapsed ? 'justify-center' : 'space-x-3'
                    )}
                    title={sidebarCollapsed ? item.name : undefined}
                  >
                    <Icon className={cn('flex-shrink-0', sidebarCollapsed ? 'w-6 h-6' : 'w-5 h-5')} />
                    {!sidebarCollapsed && <span>{item.name}</span>}
                  </Link>
                )}

                {/* 子菜单项 */}
                {hasSubItems && !sidebarCollapsed && isExpanded && (
                  <div className="mt-1 space-y-1 ml-3 pl-3 border-l-2 border-purple-200">
                    {item.subItems!.map((subItem) => {
                      const SubIcon = subItem.icon
                      const isSubActive = location.pathname === subItem.href
                      return (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          className={cn(
                            'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                            isSubActive
                              ? 'bg-purple-100 text-purple-900 shadow-sm'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          )}
                        >
                          <SubIcon className="w-4 h-4 flex-shrink-0" />
                          <span>{subItem.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Collapse Button */}
        <div className="px-3 py-4 border-t border-gray-200">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={cn(
              'w-full flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors',
              sidebarCollapsed ? '' : 'space-x-2'
            )}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-gray-200">
          {!sidebarCollapsed && (
            <p className="text-xs text-gray-500 text-center">
              © 2024 Supply Chain Portal
            </p>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <>
          <div 
            className="lg:hidden fixed inset-0 bg-gray-600 bg-opacity-75 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-white z-50 shadow-xl">
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">Supply Chain</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="px-3 py-4 space-y-1">
              {navigation.map((item) => {
                const isActive = isMenuActive(item)
                const Icon = item.icon
                const isExpanded = expandedMenus.includes(item.name)
                const hasSubItems = item.subItems && item.subItems.length > 0

                return (
                  <div key={item.name}>
                    {/* 父级菜单或普通菜单项 */}
                    {hasSubItems ? (
                      <button
                        onClick={() => toggleMenu(item.name)}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-purple-50 text-purple-900'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-5 h-5" />
                          <span>{item.name}</span>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-gray-500" />
                        )}
                      </button>
                    ) : (
                      <Link
                        to={item.href!}
                        className={cn(
                          'flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-purple-100 text-purple-900'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.name}</span>
                      </Link>
                    )}

                    {/* 子菜单项 */}
                    {hasSubItems && isExpanded && (
                      <div className="mt-1 space-y-1 ml-3 pl-3 border-l-2 border-purple-200">
                        {item.subItems!.map((subItem) => {
                          const SubIcon = subItem.icon
                          const isSubActive = location.pathname === subItem.href
                          return (
                            <Link
                              key={subItem.name}
                              to={subItem.href}
                              className={cn(
                                'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                isSubActive
                                  ? 'bg-purple-100 text-purple-900'
                                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                              )}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <SubIcon className="w-4 h-4" />
                              <span>{subItem.name}</span>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>
          </aside>
        </>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Content */}
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="h-full w-full px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
      </div>
    </div>
  )
}

