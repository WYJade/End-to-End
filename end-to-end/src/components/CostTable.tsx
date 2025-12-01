import React from 'react'
import { ShipmentCost } from '@/types'
import { Badge } from './ui/Badge'
import { DollarSign, CheckCircle, Clock } from 'lucide-react'

interface CostTableProps {
  costs: ShipmentCost[]
  totalCost: number
}

export function CostTable({ costs, totalCost }: CostTableProps) {
  const paidAmount = costs.filter(c => c.isPaid).reduce((sum, c) => sum + c.amount, 0)
  const unpaidAmount = costs.filter(c => !c.isPaid).reduce((sum, c) => sum + c.amount, 0)

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-900">Total Cost</p>
              <p className="text-2xl font-bold text-purple-900 mt-1">
                ${totalCost.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-900">Paid</p>
              <p className="text-2xl font-bold text-green-900 mt-1">
                ${paidAmount.toLocaleString()}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-900">Pending</p>
              <p className="text-2xl font-bold text-orange-900 mt-1">
                ${unpaidAmount.toLocaleString()}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Cost Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
              <th className="text-right py-3 px-4 font-medium text-gray-900">Amount</th>
              <th className="text-center py-3 px-4 font-medium text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-4">
                  <Badge variant="outline">{cost.category}</Badge>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-900">{cost.description}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-sm font-semibold text-gray-900">
                    ${cost.amount.toLocaleString()} {cost.currency}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  {cost.isPaid ? (
                    <Badge variant="success">
                      <CheckCircle className="w-3 h-3 mr-1 inline" />
                      Paid
                    </Badge>
                  ) : (
                    <Badge variant="warning">
                      <Clock className="w-3 h-3 mr-1 inline" />
                      Pending
                    </Badge>
                  )}
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">
                    {cost.dueDate ? new Date(cost.dueDate).toLocaleDateString('en-US') : '-'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-purple-50 font-semibold">
              <td colSpan={2} className="py-4 px-4 text-right text-gray-900">
                Total:
              </td>
              <td className="py-4 px-4 text-right">
                <span className="text-lg font-bold text-purple-900">
                  ${totalCost.toLocaleString()} USD
                </span>
              </td>
              <td colSpan={2}></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}





