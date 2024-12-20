import React, { useState } from 'react';

const Bill = ({ onNavigate }) => {
  // 添加标签页状态
  const [activeTab, setActiveTab] = useState('all');

  // 标签页数据
  const tabs = [
    { key: 'all', label: 'All', count: 25 },
    { key: 'waiting', label: 'Waiting for invoice', count: 12 },
    { key: 'invoiced', label: 'Invoiced', count: 8 },
    { key: 'pending', label: 'Pending', count: 5 }
  ];

  // 示例数据
  const [bills] = useState([
    {
      billNo: 'BILL20240101001',
      shipmentNo: 'SHP20240101001',
      billType: 'Invoice',
      amount: '1000.00',
      currency: 'USD',
      status: 'Waiting for invoice',
      dueDate: '2024-02-01',
      createdDate: '2024-01-01'
    },
    {
      billNo: 'BILL20240102002',
      shipmentNo: 'SHP20240102002',
      billType: 'Credit Note',
      amount: '500.00',
      currency: 'USD',
      status: 'Invoiced',
      dueDate: '2024-02-02',
      createdDate: '2024-01-02'
    },
    {
      billNo: 'BILL20240103003',
      shipmentNo: 'SHP20240103003',
      billType: 'Invoice',
      amount: '750.00',
      currency: 'USD',
      status: 'Pending',
      dueDate: '2024-02-03',
      createdDate: '2024-01-03'
    }
  ]);

  // 根据当前选中的标签页筛选数据
  const filteredBills = bills.filter(bill => {
    if (activeTab === 'all') return true;
    if (activeTab === 'waiting') return bill.status === 'Waiting for invoice';
    if (activeTab === 'invoiced') return bill.status === 'Invoiced';
    if (activeTab === 'pending') return bill.status === 'Pending';
    return true;
  });

  // 添加选中状态管理
  const [selectedItems, setSelectedItems] = useState([]);

  // 添加全选处理函数
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(filteredBills.map(bill => bill.billNo));
    } else {
      setSelectedItems([]);
    }
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <h2 style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: '20px',
          fontWeight: 500,
          flex: 1  // 让标题占据剩余空间
        }}>
          Invoice
        </h2>

        {/* 添加Apply按钮 */}
        <button
          onClick={() => onNavigate && onNavigate('ApplyBill')}  // 点击时导航到新页面
          style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          <span style={{ fontSize: '16px' }}>+</span>
          Generate
        </button>
      </div>

      {/* 标签页 */}
      <div style={{ 
        display: 'flex',
        gap: '2px',
        marginBottom: '24px',
        backgroundColor: '#1f1f1f',
        padding: '4px',
        borderRadius: '8px',
        width: 'fit-content'
      }}>
        {tabs.map(tab => (
          <div
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: activeTab === tab.key ? '#7367f0' : 'transparent',
              color: activeTab === tab.key ? '#fff' : '#a2a3b7',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s'
            }}
          >
            <span>{tab.label}</span>
            <span style={{
              padding: '2px 8px',
              backgroundColor: activeTab === tab.key ? 'rgba(255, 255, 255, 0.2)' : '#141414',
              borderRadius: '12px',
              fontSize: '12px'
            }}>
              {tab.count}
            </span>
          </div>
        ))}
      </div>

      {/* 搜索区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <div style={{ marginBottom: '16px', color: '#fff' }}>SEARCH BY</div>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto',
          gap: '20px',
          alignItems: 'flex-end'
        }}>
          {/* Invoice Number */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Invoice No.
            </label>
            <input 
              type="text"
              placeholder="Search by invoice no..."
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Project No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Project No.
            </label>
            <input 
              type="text"
              placeholder="Search by project number..."
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Shipment No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Shipment No.
            </label>
            <input 
              type="text"
              placeholder="Search by shipment number..."
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Date Issued */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Date Issued
            </label>
            <input 
              type="date"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* Due Date */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Due Date
            </label>
            <input 
              type="date"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                borderColor: '#303030',
                borderRadius: '6px',
                border: '1px solid #303030'
              }}
            />
          </div>

          {/* 搜索按钮 */}
          <button 
            style={{
              background: 'none',
              border: 'none',
              color: '#1890ff',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              marginLeft: '8px'
            }}
          >
            <span style={{ fontSize: '24px' }}>🔍</span>
          </button>
        </div>
      </div>

      {/* 列表区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '40px repeat(8, 1fr)',  // 添加复选框列
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          {/* 添加全选复选框 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input 
              type="checkbox"
              checked={selectedItems.length === filteredBills.length}
              onChange={handleSelectAll}
              style={{ 
                width: '16px',
                height: '16px',
                cursor: 'pointer',
                accentColor: '#7367f0'
              }}
            />
          </div>
          <div>INVOICE NO.</div>
          <div>PROJECT NO.</div>
          <div>SHIPMENT NO.</div>
          <div>AMOUNT</div>
          <div>CURRENCY</div>
          <div>STATUS</div>
          <div>DUE DATE</div>
          <div>DATE ISSUED</div>
        </div>

        {/* 表格内容 */}
        {filteredBills.map((bill, index) => (
          <div 
            key={index}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '40px repeat(8, 1fr)',  // 添加复选框列
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff',
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
            }}
          >
            {/* 添加单行复选框 */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <input 
                type="checkbox"
                checked={selectedItems.includes(bill.billNo)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems([...selectedItems, bill.billNo]);
                  } else {
                    setSelectedItems(selectedItems.filter(id => id !== bill.billNo));
                  }
                }}
                style={{ 
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer',
                  accentColor: '#7367f0'
                }}
              />
            </div>
            <div>{bill.billNo}</div>
            <div>{bill.projectNo}</div>
            <div>{bill.shipmentNo}</div>
            <div>{bill.amount}</div>
            <div>{bill.currency}</div>
            <div>{bill.status}</div>
            <div>{bill.dueDate}</div>
            <div>{bill.dateIssued}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bill; 