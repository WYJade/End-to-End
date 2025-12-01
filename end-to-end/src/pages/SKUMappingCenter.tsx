import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Search, Filter, Plus, CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react'
import { mockSKUMappings } from '@/data/mockDataExtended'
import type { SKUMapping } from '@/data/mockDataExtended'

export function SKUMappingCenter() {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [filterStatus, setFilterStatus] = React.useState<'all' | 'Mapped' | 'Unmapped' | 'Conflict'>('all')
  const [filterPlatform, setFilterPlatform] = React.useState<string>('all')

  // 获取所有平台
  const platforms = Array.from(new Set(mockSKUMappings.map(m => m.platform)))

  // 过滤映射
  const filteredMappings = mockSKUMappings.filter(mapping => {
    // 状态过滤
    if (filterStatus !== 'all' && mapping.status !== filterStatus) return false
    
    // 平台过滤
    if (filterPlatform !== 'all' && mapping.platform !== filterPlatform) return false
    
    // 搜索过滤
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      return (
        mapping.internalSKU.toLowerCase().includes(term) ||
        mapping.marketplaceSKU.toLowerCase().includes(term) ||
        mapping.productName.toLowerCase().includes(term)
      )
    }
    
    return true
  })

  // 统计数据
  const stats = {
    total: mockSKUMappings.length,
    mapped: mockSKUMappings.filter(m => m.status === 'Mapped').length,
    unmapped: mockSKUMappings.filter(m => m.status === 'Unmapped').length,
    conflict: mockSKUMappings.filter(m => m.status === 'Conflict').length,
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Mapped':
        return (
          <Badge variant="success" className="flex items-center space-x-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Mapped</span>
          </Badge>
        )
      case 'Unmapped':
        return (
          <Badge variant="warning" className="flex items-center space-x-1">
            <AlertCircle className="w-3 h-3" />
            <span>Unmapped</span>
          </Badge>
        )
      case 'Conflict':
        return (
          <Badge className="bg-red-600 text-white flex items-center space-x-1">
            <XCircle className="w-3 h-3" />
            <span>Conflict</span>
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Amazon':
        return 'bg-orange-100 text-orange-800'
      case 'Shopify':
        return 'bg-green-100 text-green-800'
      case 'Walmart':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">SKU Mapping Center</h1>
        <p className="text-gray-500 mt-2">
          Manage SKU mappings between internal system and marketplace platforms
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total SKUs</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Mapped</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.mapped}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {Math.round((stats.mapped / stats.total) * 100)}% complete
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Unmapped</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">{stats.unmapped}</p>
                <p className="text-xs text-gray-500 mt-1">Needs attention</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conflicts</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.conflict}</p>
                <p className="text-xs text-gray-500 mt-1">Requires resolution</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by SKU or Product Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Status</option>
                  <option value="Mapped">Mapped</option>
                  <option value="Unmapped">Unmapped</option>
                  <option value="Conflict">Conflict</option>
                </select>
              </div>

              <select
                value={filterPlatform}
                onChange={(e) => setFilterPlatform(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Platforms</option>
                {platforms.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>

              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Mapping</span>
              </button>

              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mappings Table */}
      <Card>
        <CardHeader>
          <CardTitle>SKU Mappings ({filteredMappings.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Platform</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Internal SKU</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Marketplace SKU</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Last Updated</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMappings.map((mapping) => (
                  <tr key={mapping.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      {getStatusBadge(mapping.status)}
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={getPlatformColor(mapping.platform)}>
                        {mapping.platform}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      {mapping.internalSKU ? (
                        <span className="font-mono text-sm font-medium text-gray-900">
                          {mapping.internalSKU}
                        </span>
                      ) : (
                        <span className="text-sm text-gray-400 italic">Not mapped</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm font-medium text-gray-700">
                        {mapping.marketplaceSKU}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{mapping.productName}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-500">
                        {new Date(mapping.lastUpdated).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="px-3 py-1 text-sm text-purple-600 hover:text-purple-800 font-medium">
                        {mapping.status === 'Unmapped' ? 'Map' : 'Edit'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredMappings.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No mappings found matching your filters.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Fix for missing Package import
import { Package } from 'lucide-react'

