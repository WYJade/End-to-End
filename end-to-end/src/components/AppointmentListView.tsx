import React from 'react'
import { Calendar, MapPin, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from './StatusBadge'
import type { Appointment } from '@/types/appointment'
import { formatDate } from '@/lib/utils'

interface AppointmentListViewProps {
  appointments: Appointment[]
  selectedAppointment: Appointment | null
  onAppointmentSelect: (appointment: Appointment | null) => void
}

export function AppointmentListView({
  appointments,
  selectedAppointment,
  onAppointmentSelect,
}: AppointmentListViewProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case 'Cancelled':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'In Progress':
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      default:
        return <Clock className="w-4 h-4 text-blue-600" />
    }
  }

  const getTypeColor = (type: string) => {
    return type === 'Warehouse' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
  }

  return (
    <div className="space-y-3">
      {appointments.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No appointments found</p>
        </div>
      ) : (
        appointments.map((appointment) => {
          const isSelected = selectedAppointment?.id === appointment.id
          const appointmentDate = appointment.confirmedDate || appointment.requestedDate
          const timeSlot = appointment.confirmedTimeSlot || appointment.requestedTimeSlot

          return (
            <Card
              key={appointment.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => onAppointmentSelect(isSelected ? null : appointment)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(appointment.status)}
                      <h3 className="font-semibold text-gray-900">{appointment.appointmentNumber}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(appointment.type)}`}>
                        {appointment.type}
                      </span>
                      <StatusBadge status={appointment.status} />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Date</p>
                          <p className="font-medium text-gray-900">{formatDate(appointmentDate)}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Time</p>
                          <p className="font-medium text-gray-900">{timeSlot}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Location</p>
                          <p className="font-medium text-gray-900">
                            {appointment.type === 'Warehouse'
                              ? appointment.warehouseName
                              : appointment.portName}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-gray-600">Contact</p>
                        <p className="font-medium text-gray-900">
                          {appointment.contactPerson || 'N/A'}
                        </p>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-600">
                      {appointment.type === 'Warehouse' && 'asnNumber' in appointment && (
                        <span>ASN: {appointment.asnNumber}</span>
                      )}
                      {appointment.type === 'Terminal' && 'containerNumber' in appointment && (
                        <span>Container: {appointment.containerNumber}</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })
      )}
    </div>
  )
}


