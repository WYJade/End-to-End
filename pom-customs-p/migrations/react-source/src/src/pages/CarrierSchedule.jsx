import React, { useState } from 'react';

const CarrierSchedule = ({ carrier, onBack }) => {
  const [expandedRow, setExpandedRow] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  // 根据承运商类型获取对应的航线数据
  const getScheduleData = (carrier) => {
    switch(carrier.code) {
      case 'UPS':
        return [
          {
            vessel: 'UPS 747F',
            shipMethod: carrier.shipMethod,
            deliveryService: 'Express',
            route: 'Shanghai → Chicago',
            departure: '2024-02-01',
            arrival: '2024-02-02',
            frequency: 'Daily',
            status: 'Active',
            routeDetails: [
              { port: 'Shanghai', type: 'Departure', time: '2024-02-01 22:00', operation: 'Loading' },
              { port: 'Anchorage', type: 'Transit', time: '2024-02-02 04:00', operation: 'Technical Stop' },
              { port: 'Chicago', type: 'Arrival', time: '2024-02-02 14:00', operation: 'Unloading' }
            ]
          },
          {
            vessel: 'UPS 767F',
            shipMethod: carrier.shipMethod,
            deliveryService: 'Express',
            route: 'Hong Kong → Los Angeles',
            departure: '2024-02-01',
            arrival: '2024-02-02',
            frequency: 'Daily',
            status: 'Active',
            routeDetails: [
              { port: 'Hong Kong', type: 'Departure', time: '2024-02-01 23:00', operation: 'Loading' },
              { port: 'Los Angeles', type: 'Arrival', time: '2024-02-02 20:00', operation: 'Unloading' }
            ]
          }
        ];
      case 'MSK':
        return [
          {
            vessel: 'MSK SEOUL',
            shipMethod: carrier.shipMethod,
            deliveryService: 'FCL',
            route: 'Shanghai → Los Angeles',
            departure: '2024-02-01',
            arrival: '2024-02-15',
            frequency: 'Weekly',
            status: 'Active',
            routeDetails: [
              { port: 'Shanghai', type: 'Departure', time: '2024-02-01 08:00', operation: 'Loading' },
              { port: 'Busan', type: 'Transit', time: '2024-02-03 14:00', operation: 'Transshipment' },
              { port: 'Tokyo', type: 'Transit', time: '2024-02-05 10:00', operation: 'Transshipment' },
              { port: 'Los Angeles', type: 'Arrival', time: '2024-02-15 16:00', operation: 'Unloading' }
            ]
          }
        ];
      // 可以继续添加其他承运商的航线数据
      default:
        return [
          {
            vessel: `${carrier.code} Default`,
            shipMethod: carrier.shipMethod,
            deliveryService: carrier.service,
            route: 'Default Route',
            departure: '2024-02-01',
            arrival: '2024-02-15',
            frequency: 'Weekly',
            status: 'Active',
            routeDetails: [
              { port: 'Origin', type: 'Departure', time: '2024-02-01 08:00', operation: 'Loading' },
              { port: 'Destination', type: 'Arrival', time: '2024-02-15 16:00', operation: 'Unloading' }
            ]
          }
        ];
    }
  };

  const scheduleData = getScheduleData(carrier);

  // 添加全选/取消全选的处理函数
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(scheduleData.map((_, index) => index));
    } else {
      setSelectedRows([]);
    }
  };

  // 添加单行选择的处理函数
  const handleSelectRow = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter(i => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 头部 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '24px',
        gap: '12px'
      }}>
        <button 
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            padding: '4px'
          }}
        >
          ←
        </button>
        <h2 style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: '20px',
          fontWeight: 500
        }}>
          {carrier.name} - Schedule
        </h2>
      </div>

      {/* 班次列表 */}
      <div style={{ 
        backgroundColor: '#1b1b29',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '60px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input
              type="checkbox"
              checked={selectedRows.length === scheduleData.length}
              onChange={handleSelectAll}
              style={{
                width: '16px',
                height: '16px',
                cursor: 'pointer'
              }}
            />
          </div>
          <div>VESSEL/FLIGHT</div>
          <div>SHIP METHOD</div>
          <div>DELIVERY SERVICE</div>
          <div>ROUTE</div>
          <div>DEPARTURE</div>
          <div>ARRIVAL</div>
          <div>FREQUENCY</div>
          <div>STATUS</div>
        </div>

        {/* 表格内容 */}
        {scheduleData.map((schedule, index) => (
          <React.Fragment key={index}>
            <div 
              style={{ 
                display: 'grid',
                gridTemplateColumns: '60px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr',
                gap: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #303030',
                color: '#fff',
                backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <input
                  type="checkbox"
                  checked={selectedRows.includes(index)}
                  onChange={() => handleSelectRow(index)}
                  style={{
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer'
                  }}
                />
              </div>
              <div 
                onClick={() => setExpandedRow(expandedRow === index ? null : index)}
                style={{ 
                  cursor: 'pointer',
                  color: '#7367f0',
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }}
              >
                {schedule.vessel}
              </div>
              <div>{schedule.shipMethod}</div>
              <div>{schedule.deliveryService}</div>
              <div 
                onClick={() => setExpandedRow(expandedRow === index ? null : index)}
                style={{ 
                  cursor: 'pointer',
                  color: '#7367f0',
                  '&:hover': {
                    textDecoration: 'underline'
                  }
                }}
              >
                {schedule.route}
              </div>
              <div>{schedule.departure}</div>
              <div>{schedule.arrival}</div>
              <div>{schedule.frequency}</div>
              <div>{schedule.status}</div>
            </div>
            
            {/* 展开的行程详情 */}
            {expandedRow === index && (
              <div style={{
                padding: '16px 24px',
                backgroundColor: '#1f1f1f',
                borderBottom: '1px solid #303030'
              }}>
                <div style={{ color: '#a2a3b7', marginBottom: '12px' }}>Route Details:</div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '16px',
                  color: '#fff'
                }}>
                  {schedule.routeDetails.map((detail, idx) => (
                    <div key={idx} style={{
                      padding: '12px',
                      backgroundColor: '#141414',
                      borderRadius: '4px',
                      border: '1px solid #303030'
                    }}>
                      <div style={{ color: '#28c76f', marginBottom: '8px' }}>{detail.port}</div>
                      <div style={{ fontSize: '12px', color: '#a2a3b7', marginBottom: '4px' }}>
                        {detail.type}
                      </div>
                      <div style={{ fontSize: '12px', color: '#a2a3b7', marginBottom: '4px' }}>
                        {detail.time}
                      </div>
                      <div style={{ fontSize: '12px', color: '#a2a3b7' }}>
                        {detail.operation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default CarrierSchedule; 