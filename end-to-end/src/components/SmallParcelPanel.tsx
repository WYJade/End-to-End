import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import { Button } from '@/components/ui/Button'
import { X, ExternalLink, MapPin, Package, Truck, Clock, CheckCircle2 } from 'lucide-react'
import type { SmallParcelOrder } from '../types/smallParcel'

interface SmallParcelPanelProps {
  order: SmallParcelOrder
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  onClose: () => void
  onTrackingClick?: (trackingNumber: string) => void
}

const statusLabels = {
  'picked_up': '已揽收',
  'in_transit': '运输中',
  'out_for_delivery': '派送中',
  'delivered': '已送达',
  'exception': '异常',
  'pending': '待处理'
}

const carrierIcons = {
  'UPS': '🚚',
  'FedEx': '📦',
  'USPS': '📮',
  'DHL': '✈️'
}

export function SmallParcelPanel({ order, onClose, onTrackingClick }: SmallParcelPanelProps) {
  const [activeTab, setActiveTab] = useState<'summary' | 'tracking' | 'route'>('summary')

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card className="w-96 max-h-[calc(100vh-100px)] overflow-hidden flex flex-col shadow-lg border-border">
      <CardHeader className="pb-4 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Package className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary">{order.trackingNumber}</h3>
                <p className="text-sm text-secondary">{order.carrier} • {order.serviceType}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Link to={`/small-parcel/${order.id}`}>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-3 mt-3">
          <StatusBadge status={order.status} />
          {order.estimatedDelivery && (
            <span className="text-xs text-secondary bg-muted px-2 py-1 rounded-full">
              ETA: {formatDate(order.estimatedDelivery)}
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-6">
        {/* Tabs */}
        <div className="flex space-x-1 mb-6 border-b border-border">
          {[
            { key: 'summary', label: 'Summary' },
            { key: 'tracking', label: 'Tracking' },
            { key: 'route', label: 'Route' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                activeTab === tab.key
                  ? 'text-primary'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Summary Tab */}
        {activeTab === 'summary' && (
          <div className="space-md">
            {/* Order Info */}
            <div className="card-elevated p-4">
              <h4 className="text-base font-semibold text-primary mb-3 flex items-center">
                <Package className="w-4 h-4 mr-2" />
                Package Information
              </h4>
              <div className="space-sm text-sm">
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Order ID:</span>
                  <span className="font-medium text-primary">{order.orderId}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Customer:</span>
                  <span className="font-medium text-primary">{order.customerName}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Weight:</span>
                  <span className="font-medium text-primary">{order.weight} lbs</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Dimensions:</span>
                  <span className="font-medium text-primary">
                    {order.dimensions.length} × {order.dimensions.width} × {order.dimensions.height} in
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Shipping Cost:</span>
                  <span className="font-bold text-primary">${order.shippingCost}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Zone:</span>
                  <span className="font-medium text-primary">{order.zone}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Order Date:</span>
                  <span className="font-medium text-primary">{formatDate(order.orderDate)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="card-elevated p-4">
              <h4 className="text-base font-semibold text-primary mb-3 flex items-center">
                <Truck className="w-4 h-4 mr-2" />
                Shipping Details
              </h4>
              <div className="space-sm text-sm">
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Carrier:</span>
                  <div className="flex items-center space-x-2">
                    <span>{carrierIcons[order.carrier]}</span>
                    <span className="font-medium text-primary">{order.carrier}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Service Type:</span>
                  <span className="font-medium text-primary">{order.serviceType}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Status:</span>
                  <span className="font-medium text-primary">{statusLabels[order.status]}</span>
                </div>
                {order.pickupDate && (
                  <div className="flex justify-between items-center py-1">
                    <span className="text-secondary">Pickup Date:</span>
                    <span className="font-medium text-primary">{formatDate(order.pickupDate)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center py-1">
                  <span className="text-secondary">Est. Delivery:</span>
                  <span className="font-medium text-primary">{formatDate(order.estimatedDelivery)}</span>
                </div>
                {order.actualDelivery && (
                  <div className="flex justify-between items-center py-1">
                    <span className="text-secondary">Actual Delivery:</span>
                    <span className="font-medium text-primary">{formatDate(order.actualDelivery)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Exception Info */}
            {order.exception && (
              <div className="p-4 bg-danger/5 border border-danger/20 rounded-lg">
                <h4 className="text-sm font-semibold text-danger mb-2">Exception Details</h4>
                <div className="space-xs text-sm">
                  <div className="text-danger font-medium">{order.exception.type}</div>
                  <div className="text-danger/80">{order.exception.description}</div>
                  <div className="text-danger/60 text-xs">{formatDate(order.exception.timestamp)}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tracking Tab */}
        {activeTab === 'tracking' && (
          <div className="space-md">
            {/* Tracking Number */}
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4 text-primary" />
                  <span className="text-secondary font-medium">Tracking Number:</span>
                </div>
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                  Active
                </span>
              </div>
              <button
                onClick={() => onTrackingClick?.(order.trackingNumber)}
                className="w-full font-mono text-sm font-bold text-primary bg-card px-4 py-3 rounded-lg border border-primary/30 hover:bg-primary/5 hover:border-primary/50 transition-colors text-left cursor-pointer"
              >
                {order.trackingNumber}
              </button>
              <p className="text-xs text-primary/70 mt-2 flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>Click to view detailed tracking</span>
              </p>
            </div>

            {/* Tracking Events */}
            {order.route && order.route.length > 0 && (
              <div>
                <h4 className="text-base font-semibold text-primary mb-4">Tracking History</h4>
                <div className="space-md">
                  {order.route.map((event, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg border border-border">
                      <div className="flex-shrink-0">
                        <div className="w-3 h-3 rounded-full bg-primary mt-1"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-primary">{event.status}</div>
                        <div className="text-sm text-secondary mt-1">{event.description}</div>
                        <div className="text-xs text-secondary/70 mt-2">
                          {event.location} • {formatDate(event.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Route Tab */}
        {activeTab === 'route' && (
          <div className="space-md">
            {/* Origin */}
            <div>
              <h4 className="text-base font-semibold text-primary mb-3 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Origin
              </h4>
              <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                <div className="text-sm font-medium text-primary">{order.origin.warehouseName}</div>
                <div className="text-sm text-secondary mt-1">{order.origin.address}</div>
                <div className="text-sm text-secondary">
                  {order.origin.city}, {order.origin.state} {order.origin.zipCode}
                </div>
              </div>
            </div>

            {/* Destination */}
            <div>
              <h4 className="text-base font-semibold text-primary mb-3 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Destination
              </h4>
              <div className="p-4 bg-info/5 border border-info/20 rounded-lg">
                <div className="text-sm font-medium text-primary">{order.customerName}</div>
                <div className="text-sm text-secondary mt-1">{order.destination.address}</div>
                <div className="text-sm text-secondary">
                  {order.destination.city}, {order.destination.state} {order.destination.zipCode}
                </div>
              </div>
            </div>

            {/* Route Timeline */}
            <div>
              <h4 className="text-base font-semibold text-primary mb-4">Delivery Timeline</h4>
              <div className="space-md">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-primary">Package Created</div>
                    <div className="text-xs text-secondary">{formatDate(order.orderDate)}</div>
                  </div>
                </div>

                {order.pickupDate && (
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">Picked Up</div>
                      <div className="text-xs text-secondary">{formatDate(order.pickupDate)}</div>
                    </div>
                  </div>
                )}

                {order.status === 'in_transit' && (
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-warning animate-pulse flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">In Transit</div>
                      <div className="text-xs text-secondary">Currently being transported</div>
                    </div>
                  </div>
                )}

                {order.status === 'out_for_delivery' && (
                  <div className="flex items-center space-x-3">
                    <Truck className="w-5 h-5 text-accent animate-pulse flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">Out for Delivery</div>
                      <div className="text-xs text-secondary">On delivery vehicle</div>
                    </div>
                  </div>
                )}

                {order.actualDelivery ? (
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-primary">Delivered</div>
                      <div className="text-xs text-secondary">{formatDate(order.actualDelivery)}</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-secondary/50 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-secondary">Expected Delivery</div>
                      <div className="text-xs text-secondary/70">{formatDate(order.estimatedDelivery)}</div>
                    </div>
                  </div>
                )}

                {order.exception && (
                  <div className="flex items-center space-x-3">
                    <X className="w-5 h-5 text-danger flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-danger">Exception</div>
                      <div className="text-xs text-danger/80">{order.exception.description}</div>
                      <div className="text-xs text-danger/60">{formatDate(order.exception.timestamp)}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-secondary text-center flex items-center justify-center">
                <MapPin className="w-3 h-3 mr-1" />
                Route displayed on map
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}