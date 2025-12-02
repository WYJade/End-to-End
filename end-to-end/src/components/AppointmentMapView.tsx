import React, { useState, useMemo, useEffect, useRef } from 'react'
import { ComposableMap, Geographies, Geography, Line, Marker, ZoomableGroup } from 'react-simple-maps'
import { MapPin, Package, Ship, X, Clock, Calendar, Phone, Mail, FileText, Truck, ZoomIn, ZoomOut, Maximize2, Layers } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/StatusBadge'
import type { Appointment, WarehouseAppointment, TerminalAppointment, AppointmentStatus } from '@/types/appointment'
import { formatDate } from '@/lib/utils'

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

interface AppointmentMapViewProps {
  appointments: Appointment[]
  selectedAppointment: Appointment | null
  onAppointmentSelect: (appointment: Appointment | null) => void
}

// 获取预约状态对应的颜色
const getStatusColor = (status: AppointmentStatus): string => {
  const colorMap: Record<AppointmentStatus, string> = {
    'Pending': '#9CA3AF',
    'Confirmed': '#3B82F6',
    'Scheduled': '#10B981',
    'In Progress': '#F59E0B',
    'Completed': '#059669',
    'Cancelled': '#EF4444',
    'Rescheduled': '#8B5CF6',
  }
  return colorMap[status] || '#9CA3AF'
}

// 获取路线样式
const getRouteStyle = (status: AppointmentStatus) => {
  const color = getStatusColor(status)
  const isPending = status === 'Pending' || status === 'Cancelled' || status === 'Rescheduled'
  const isInProgress = status === 'In Progress'
  
  return {
    stroke: color,
    strokeWidth: isInProgress ? 3 : isPending ? 1.5 : 2,
    strokeDasharray: isPending ? '5,5' : 'none',
    opacity: status === 'Completed' ? 0.5 : 0.7,
  }
}

// 标记聚合接口
interface ClusteredMarker {
  coordinates: [number, number]
  appointments: Appointment[]
  type: 'Warehouse' | 'Terminal'
  locationName: string
}

export function AppointmentMapView({
  appointments,
  selectedAppointment,
  onAppointmentSelect,
}: AppointmentMapViewProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>([-100, 45])
  const [mapScale, setMapScale] = useState(150)
  const [tooltipContent, setTooltipContent] = useState<string>('')
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null)
  const [showRoutes, setShowRoutes] = useState(true)
  const [showLegend, setShowLegend] = useState(true)
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  // 聚合相同位置的标记
  const clusteredMarkers = useMemo(() => {
    const clusters = new Map<string, ClusteredMarker>()
    
    appointments.forEach(apt => {
      let coords: [number, number] | null = null
      let locationName = ''
      
      if (apt.type === 'Warehouse' && 'warehouseCoordinates' in apt && apt.warehouseCoordinates) {
        coords = apt.warehouseCoordinates
        locationName = (apt as WarehouseAppointment).warehouseName
      } else if (apt.type === 'Terminal' && 'portCoordinates' in apt && apt.portCoordinates) {
        coords = apt.portCoordinates
        locationName = (apt as TerminalAppointment).portName
      }
      
      if (coords) {
        // 使用坐标作为 key（四舍五入到小数点后2位以聚合相近位置）
        const key = `${apt.type}-${Math.round(coords[0] * 100) / 100}-${Math.round(coords[1] * 100) / 100}`
        
        if (clusters.has(key)) {
          clusters.get(key)!.appointments.push(apt)
        } else {
          clusters.set(key, {
            coordinates: coords,
            appointments: [apt],
            type: apt.type,
            locationName,
          })
        }
      }
    })
    
    return Array.from(clusters.values())
  }, [appointments])

  // 计算地图中心点（基于所有预约的位置）
  useEffect(() => {
    const warehouseCoords = appointments
      .filter(apt => apt.type === 'Warehouse' && 'warehouseCoordinates' in apt && apt.warehouseCoordinates)
      .map(apt => (apt as WarehouseAppointment).warehouseCoordinates!)
    
    const portCoords = appointments
      .filter(apt => apt.type === 'Terminal' && 'portCoordinates' in apt && apt.portCoordinates)
      .map(apt => (apt as TerminalAppointment).portCoordinates!)

    const allCoords = [...warehouseCoords, ...portCoords]
    
    if (allCoords.length > 0) {
      const avgLng = allCoords.reduce((sum, coord) => sum + coord[0], 0) / allCoords.length
      const avgLat = allCoords.reduce((sum, coord) => sum + coord[1], 0) / allCoords.length
      // 调整垂直偏移，使地图更居中（向上偏移约5度）
      setMapCenter([avgLng, avgLat + 5])
      
      // 根据坐标范围调整缩放
      const lngs = allCoords.map(c => c[0])
      const lats = allCoords.map(c => c[1])
      const lngRange = Math.max(...lngs) - Math.min(...lngs)
      const latRange = Math.max(...lats) - Math.min(...lats)
      const maxRange = Math.max(lngRange, latRange)
      
      if (maxRange > 50) {
        setMapScale(100)
      } else if (maxRange > 20) {
        setMapScale(150)
      } else if (maxRange > 10) {
        setMapScale(200)
      } else {
        setMapScale(300)
      }
    }
  }, [appointments])

  // 处理标记点击
  const handleMarkerClick = (cluster: ClusteredMarker) => {
    if (cluster.appointments.length === 1) {
      // 单个预约，直接选择
      if (selectedAppointment?.id === cluster.appointments[0].id) {
        onAppointmentSelect(null)
      } else {
        onAppointmentSelect(cluster.appointments[0])
      }
    } else {
      // 多个预约，选择第一个或切换
      if (selectedAppointment && cluster.appointments.some(apt => apt.id === selectedAppointment.id)) {
        onAppointmentSelect(null)
      } else {
        onAppointmentSelect(cluster.appointments[0])
      }
    }
  }

  // 处理标记悬停
  const handleMarkerMouseEnter = (cluster: ClusteredMarker, event: React.MouseEvent) => {
    const count = cluster.appointments.length
    const location = cluster.locationName
    const date = cluster.appointments[0].confirmedDate || cluster.appointments[0].requestedDate
    
    if (count === 1) {
      const apt = cluster.appointments[0]
      const timeSlot = apt.confirmedTimeSlot || apt.requestedTimeSlot
      setTooltipContent(`${apt.appointmentNumber}\n${location}\n${date} | ${timeSlot}\nStatus: ${apt.status}`)
    } else {
      const statusCounts = cluster.appointments.reduce((acc, apt) => {
        acc[apt.status] = (acc[apt.status] || 0) + 1
        return acc
      }, {} as Record<string, number>)
      const statusSummary = Object.entries(statusCounts)
        .map(([status, count]) => `${status}: ${count}`)
        .join(', ')
      setTooltipContent(`${count} Appointments\n${location}\n${date}\n${statusSummary}`)
    }
    
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect()
      setTooltipPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top })
    }
    setHoveredMarkerId(cluster.coordinates.join(','))
  }

  const handleMarkerMouseLeave = () => {
    setTooltipContent('')
    setTooltipPosition(null)
    setHoveredMarkerId(null)
  }

  // 获取路线数据（仅 Inbound/Outbound）
  const routes = useMemo(() => {
    if (!showRoutes) return []
    
    return appointments
      .filter(apt => {
        if (apt.type === 'Warehouse') {
          const whApt = apt as WarehouseAppointment
          return (whApt.subType === 'Inbound' || whApt.subType === 'Outbound') && whApt.warehouseCoordinates
        }
        return false
      })
      .map(apt => {
        const whApt = apt as WarehouseAppointment
        const warehouseCoords = whApt.warehouseCoordinates!
        
        let fromCoords: [number, number]
        let toCoords: [number, number]
        
        if (whApt.subType === 'Inbound') {
          fromCoords = [114.47, 22.59] // 深圳附近
          toCoords = warehouseCoords
        } else {
          fromCoords = warehouseCoords
          toCoords = [-74.0, 40.7] // 纽约附近
        }
        
        return {
          id: apt.id,
          appointmentId: apt.id,
          from: fromCoords,
          to: toCoords,
          status: apt.status,
          type: whApt.subType,
        }
      })
  }, [appointments, showRoutes])

  // 统计信息
  const stats = useMemo(() => {
    return {
      total: appointments.length,
      warehouse: appointments.filter(apt => apt.type === 'Warehouse').length,
      terminal: appointments.filter(apt => apt.type === 'Terminal').length,
      pending: appointments.filter(apt => apt.status === 'Pending').length,
      confirmed: appointments.filter(apt => apt.status === 'Confirmed').length,
      inProgress: appointments.filter(apt => apt.status === 'In Progress').length,
    }
  }, [appointments])

  // 缩放控制
  const handleZoomIn = () => {
    setMapScale(prev => Math.min(prev * 1.5, 1000))
  }

  const handleZoomOut = () => {
    setMapScale(prev => Math.max(prev / 1.5, 50))
  }

  const handleResetZoom = () => {
    const warehouseCoords = appointments
      .filter(apt => apt.type === 'Warehouse' && 'warehouseCoordinates' in apt && apt.warehouseCoordinates)
      .map(apt => (apt as WarehouseAppointment).warehouseCoordinates!)
    
    const portCoords = appointments
      .filter(apt => apt.type === 'Terminal' && 'portCoordinates' in apt && apt.portCoordinates)
      .map(apt => (apt as TerminalAppointment).portCoordinates!)

    const allCoords = [...warehouseCoords, ...portCoords]
    
      if (allCoords.length > 0) {
        const avgLng = allCoords.reduce((sum, coord) => sum + coord[0], 0) / allCoords.length
        const avgLat = allCoords.reduce((sum, coord) => sum + coord[1], 0) / allCoords.length
        // 调整垂直偏移，使地图更居中（向上偏移约5度）
        setMapCenter([avgLng, avgLat + 5])
        
        const lngs = allCoords.map(c => c[0])
        const lats = allCoords.map(c => c[1])
        const lngRange = Math.max(...lngs) - Math.min(...lngs)
        const latRange = Math.max(...lats) - Math.min(...lats)
        const maxRange = Math.max(lngRange, latRange)
        
        if (maxRange > 50) {
          setMapScale(100)
        } else if (maxRange > 20) {
          setMapScale(150)
        } else if (maxRange > 10) {
          setMapScale(200)
        } else {
          setMapScale(300)
        }
      }
  }

  return (
    <div className="w-full h-full relative" ref={mapRef}>
      {/* Statistics Panel */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-lg p-3 min-w-[200px]">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="w-4 h-4 text-gray-600" />
          <h3 className="font-semibold text-gray-900 text-sm">Statistics</h3>
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600">Total:</span>
            <span className="font-medium text-gray-900">{stats.total}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Warehouse:</span>
            <span className="font-medium text-blue-600">{stats.warehouse}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Terminal:</span>
            <span className="font-medium text-purple-600">{stats.terminal}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-gray-500">{stats.pending}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Confirmed:</span>
            <span className="font-medium text-blue-600">{stats.confirmed}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">In Progress:</span>
            <span className="font-medium text-orange-600">{stats.inProgress}</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="absolute top-4 left-[220px] z-10 flex items-center gap-2">
        <button
          onClick={() => setShowRoutes(!showRoutes)}
          className={`px-3 py-2 rounded-lg shadow-md text-sm font-medium transition-colors flex items-center gap-2 ${
            showRoutes 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Layers className={`w-4 h-4 ${showRoutes ? 'text-white' : 'text-gray-700'}`} />
          {showRoutes ? 'Hide Routes' : 'Show Routes'}
        </button>
        <button
          onClick={() => setShowLegend(!showLegend)}
          className={`px-3 py-2 rounded-lg shadow-md text-sm font-medium transition-colors ${
            showLegend 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          {showLegend ? 'Hide Legend' : 'Show Legend'}
        </button>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={handleResetZoom}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Reset View"
        >
          <Maximize2 className="w-4 h-4 text-gray-700" />
        </button>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="absolute top-4 right-4 z-10 bg-white rounded-lg shadow-lg p-4 min-w-[220px]">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm">Legend</h3>
          <div className="space-y-2 text-xs">
            <div className="font-medium text-gray-700 mb-2">Warehouse Appointments</div>
            {(['Pending', 'Confirmed', 'Scheduled', 'In Progress', 'Completed', 'Cancelled'] as AppointmentStatus[]).map(status => (
              <div key={status} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: getStatusColor(status) }} />
                <span className="text-gray-600">{status}</span>
              </div>
            ))}
            <div className="font-medium text-gray-700 mt-3 mb-2">Terminal Appointments</div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🚢</span>
              <span className="text-gray-600">Same colors</span>
            </div>
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="text-gray-600 text-[10px]">
                Click marker to view details
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map */}
      <div className="w-full h-full flex items-center justify-center overflow-hidden">
        <ComposableMap
          projectionConfig={{
            scale: mapScale,
            center: mapCenter,
          }}
          className="w-full h-full"
        >
          <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#F3F4F6"
                stroke="#D1D5DB"
                strokeWidth={0.5}
                style={{
                  default: { outline: 'none' },
                  hover: { fill: '#E5E7EB', outline: 'none' },
                  pressed: { fill: '#D1D5DB', outline: 'none' },
                }}
              />
            ))
          }
        </Geographies>

        {/* Routes */}
        {showRoutes && routes.map((route) => {
          const routeStyle = getRouteStyle(route.status as AppointmentStatus)
          const isSelected = selectedAppointment?.id === route.appointmentId
          
          return (
            <React.Fragment key={route.id}>
              <Line
                from={route.from}
                to={route.to}
                stroke={isSelected ? '#7c3aed' : routeStyle.stroke}
                strokeWidth={isSelected ? 4 : routeStyle.strokeWidth}
                strokeDasharray={routeStyle.strokeDasharray}
                opacity={isSelected ? 1 : routeStyle.opacity}
              />
              {/* Route direction arrow */}
              {route.status === 'In Progress' && (
                <Marker coordinates={[
                  (route.from[0] + route.to[0]) / 2,
                  (route.from[1] + route.to[1]) / 2
                ]}>
                  <g transform="translate(-6, -6)">
                    <path
                      d="M 0 0 L 12 6 L 0 12 Z"
                      fill={routeStyle.stroke}
                      opacity={routeStyle.opacity}
                    />
                  </g>
                </Marker>
              )}
            </React.Fragment>
          )
        })}

        {/* Clustered Markers */}
        {clusteredMarkers.map((cluster) => {
          const isSelected = selectedAppointment && cluster.appointments.some(apt => apt.id === selectedAppointment.id)
          const isHovered = hoveredMarkerId === cluster.coordinates.join(',')
          const count = cluster.appointments.length
          
          // 获取主要状态（用于显示颜色）
          const primaryStatus = cluster.appointments[0].status
          const statusColor = getStatusColor(primaryStatus)
          
          // 检查是否有动画状态
          const hasAnimatedStatus = cluster.appointments.some(apt => 
            apt.status === 'Pending' || apt.status === 'In Progress'
          )
          
          const markerSize = count > 1 ? (isSelected ? 14 : 12) : (isSelected ? 12 : 10)
          const iconSize = count > 1 ? '14' : '12'
          
          return (
            <Marker
              key={cluster.coordinates.join(',')}
              coordinates={cluster.coordinates}
              onClick={() => handleMarkerClick(cluster)}
              onMouseEnter={(e) => handleMarkerMouseEnter(cluster, e)}
              onMouseLeave={handleMarkerMouseLeave}
            >
              <g transform={`translate(-${markerSize}, -${markerSize})`}>
                {/* Pulse animation for pending/in-progress */}
                {hasAnimatedStatus && (
                  <circle r={markerSize} fill={statusColor} opacity={0.3}>
                    <animate
                      attributeName="r"
                      from={markerSize.toString()}
                      to={(markerSize * 2).toString()}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.5"
                      to="0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                
                {/* Outer ring for hover/selected */}
                {(isSelected || isHovered) && (
                  <circle
                    r={markerSize + 4}
                    fill="none"
                    stroke={isSelected ? '#7c3aed' : '#9CA3AF'}
                    strokeWidth={isSelected ? 3 : 2}
                    opacity={0.5}
                  />
                )}
                
                {/* Main marker */}
                <circle
                  r={markerSize}
                  fill={statusColor}
                  stroke={isSelected ? '#7c3aed' : 'white'}
                  strokeWidth={isSelected ? 3 : 2.5}
                  style={{ cursor: 'pointer' }}
                  opacity={0.95}
                />
                
                {/* Icon */}
                <text
                  x={markerSize}
                  y={markerSize}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={iconSize}
                  fill="white"
                  style={{ pointerEvents: 'none', fontWeight: 'bold' }}
                >
                  {cluster.type === 'Warehouse' ? '📦' : '🚢'}
                </text>
                
                {/* Count badge for multiple appointments */}
                {count > 1 && (
                  <circle
                    cx={markerSize * 1.6}
                    cy={markerSize * 0.4}
                    r={markerSize * 0.5}
                    fill="#EF4444"
                    stroke="white"
                    strokeWidth={1.5}
                  />
                )}
                {count > 1 && (
                  <text
                    x={markerSize * 1.6}
                    y={markerSize * 0.4}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={markerSize * 0.6}
                    fill="white"
                    style={{ pointerEvents: 'none', fontWeight: 'bold' }}
                  >
                    {count > 9 ? '9+' : count.toString()}
                  </text>
                )}
              </g>
            </Marker>
          )
        })}
        </ComposableMap>
      </div>

      {/* Tooltip */}
      {tooltipContent && tooltipPosition && (
        <div
          className="absolute z-20 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl pointer-events-none max-w-[250px]"
          style={{
            left: `${tooltipPosition.x + 15}px`,
            top: `${tooltipPosition.y + 15}px`,
          }}
        >
          <div className="whitespace-pre-line leading-relaxed">{tooltipContent}</div>
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-gray-900 transform rotate-45"></div>
        </div>
      )}

      {/* Detail Panel */}
      {selectedAppointment && (
        <div className="absolute bottom-4 left-4 z-10 max-w-md w-full md:w-auto">
          <AppointmentDetailPanel
            appointment={selectedAppointment}
            onClose={() => onAppointmentSelect(null)}
          />
        </div>
      )}
    </div>
  )
}

// 预约详情面板组件
interface AppointmentDetailPanelProps {
  appointment: Appointment
  onClose: () => void
}

function AppointmentDetailPanel({ appointment, onClose }: AppointmentDetailPanelProps) {
  const isWarehouse = appointment.type === 'Warehouse'
  const whApt = isWarehouse ? appointment as WarehouseAppointment : null
  const termApt = !isWarehouse ? appointment as TerminalAppointment : null

  const location = isWarehouse 
    ? whApt!.warehouseName
    : termApt!.portName

  const address = isWarehouse
    ? whApt!.warehouseLocation
    : termApt!.portLocation

  const date = appointment.confirmedDate || appointment.requestedDate
  const timeSlot = appointment.confirmedTimeSlot || appointment.requestedTimeSlot

  return (
    <Card className="shadow-xl border-2 border-blue-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{isWarehouse ? '📦' : '🚢'}</span>
              <h3 className="font-bold text-lg text-gray-900">{appointment.appointmentNumber}</h3>
              <StatusBadge status={appointment.status} />
            </div>
            <p className="text-sm text-gray-600">{isWarehouse ? 'Warehouse Appointment' : 'Terminal Appointment'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-3">
          {/* Location */}
          <div className="flex items-start gap-2">
            <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{location}</p>
              <p className="text-xs text-gray-600">{address}</p>
              {isWarehouse && whApt?.dockNumber && (
                <p className="text-xs text-gray-500 mt-1">Dock: {whApt.dockNumber}</p>
              )}
              {!isWarehouse && termApt?.gateNumber && (
                <p className="text-xs text-gray-500 mt-1">Gate: {termApt.gateNumber}</p>
              )}
            </div>
          </div>

          {/* Schedule */}
          <div className="flex items-start gap-2">
            <Calendar className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Schedule</p>
              <p className="text-xs text-gray-600">{formatDate(date)}</p>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3 h-3 text-gray-400" />
                <p className="text-xs text-gray-600">{timeSlot}</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          {appointment.contactPerson && (
            <div className="flex items-start gap-2">
              <Phone className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Contact</p>
                <p className="text-xs text-gray-600">{appointment.contactPerson}</p>
                {appointment.contactPhone && (
                  <p className="text-xs text-gray-500 mt-1">{appointment.contactPhone}</p>
                )}
                {appointment.contactEmail && (
                  <p className="text-xs text-gray-500">{appointment.contactEmail}</p>
                )}
              </div>
            </div>
          )}

          {/* Related Information */}
          <div className="border-t border-gray-200 pt-3 mt-3">
            <p className="text-sm font-medium text-gray-900 mb-2">Related Information</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {isWarehouse && whApt?.poNumber && (
                <div className="flex items-center gap-1">
                  <FileText className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">PO: {whApt.poNumber}</span>
                </div>
              )}
              {isWarehouse && whApt?.asnNumber && (
                <div className="flex items-center gap-1">
                  <FileText className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">ASN: {whApt.asnNumber}</span>
                </div>
              )}
              {isWarehouse && whApt?.containerCount && (
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">Containers: {whApt.containerCount}</span>
                </div>
              )}
              {isWarehouse && whApt?.palletCount && (
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">Pallets: {whApt.palletCount}</span>
                </div>
              )}
              {!isWarehouse && termApt?.containerNumber && (
                <div className="flex items-center gap-1">
                  <Ship className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">Container: {termApt.containerNumber}</span>
                </div>
              )}
              {!isWarehouse && termApt?.shipmentNumber && (
                <div className="flex items-center gap-1">
                  <Ship className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">Shipment: {termApt.shipmentNumber}</span>
                </div>
              )}
              {!isWarehouse && termApt?.drayageCompany && (
                <div className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-600">Drayage: {termApt.drayageCompany}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
