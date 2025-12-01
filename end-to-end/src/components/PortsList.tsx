import React from 'react'
import { Port } from '@/types'
import { MapPin, Anchor, Navigation } from 'lucide-react'
import { Badge } from './ui/Badge'

interface PortsListProps {
  ports: Port[]
}

export function PortsList({ ports }: PortsListProps) {
  const getPortIcon = (type: string) => {
    switch (type) {
      case 'origin':
        return <Anchor className="w-5 h-5 text-green-600" />
      case 'transit':
        return <Navigation className="w-5 h-5 text-orange-600" />
      case 'destination':
        return <MapPin className="w-5 h-5 text-purple-600" />
      default:
        return <MapPin className="w-5 h-5 text-gray-600" />
    }
  }

  const getPortVariant = (type: string) => {
    switch (type) {
      case 'origin':
        return 'success'
      case 'transit':
        return 'warning'
      case 'destination':
        return 'default'
      default:
        return 'outline'
    }
  }

  return (
    <div className="space-y-4">
      {ports.map((port, index) => (
        <div key={index} className="relative">
          {index < ports.length - 1 && (
            <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-300" />
          )}
          <div className="flex items-start space-x-4 bg-white p-4 rounded-lg border hover:shadow-md transition-shadow">
            <div className="flex-shrink-0 mt-1">{getPortIcon(port.type)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{port.name}</h4>
                  <p className="text-sm text-gray-600">
                    {port.city}, {port.country}
                  </p>
                  <p className="text-xs font-mono text-gray-500 mt-1">Code: {port.code}</p>
                </div>
                <Badge variant={getPortVariant(port.type) as any}>
                  {port.type.charAt(0).toUpperCase() + port.type.slice(1)}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}





