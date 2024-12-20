import React, { useState } from 'react';

const BillsReceivable = () => {
  // 添加标签页状态
  const [activeTab, setActiveTab] = useState('all');

  // 标签页数据
  const tabs = [
    { key: 'all', label: 'All', count: 100 },
    { key: 'paid', label: 'Paid', count: 10 },
    { key: 'pending', label: 'Pending', count: 10 },
    { key: 'invoiced', label: 'Invoiced', count: 10 }
  ];

  // 示例数据
  const [bills] = useState([
    {
      invoiceNo: 'INVOICE20240101001',
      projectNo: 'PRJ20240101001',
      poNo: 'PO20240101001',
      dateIssued: '2024-03-20',
      dueDate: '2024-04-19',
      status: 'Pending',
      amount: '$500000'
    }
  ]);

  // 添加状态管理
  const [showActionMenu, setShowActionMenu] = useState(false);

  // 添加选中状态管理
  const [selectedItems, setSelectedItems] = useState([]);

  // 添加全选处理函数
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(bills.map(bill => bill.invoiceNo));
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
          flex: 1
        }}>
          Bills receivable
        </h2>

        {/* Action按钮和下拉菜单 */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowActionMenu(!showActionMenu)}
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
            Action
          </button>

          {/* 下拉菜单 */}
          {showActionMenu && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '4px',
              backgroundColor: '#1f1f1f',
              border: '1px solid #303030',
              borderRadius: '6px',
              padding: '8px 0',
              minWidth: '200px',
              zIndex: 1000,
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <button
                onClick={() => {
                  // 处理Mark as Invoiced的点击事件
                  console.log('Mark as Invoiced clicked');
                  setShowActionMenu(false);
                }}
                style={{
                  width: '100%',
                  padding: '8px 16px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#fff',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '14px',
                  ':hover': {
                    backgroundColor: '#141414'
                  }
                }}
              >
                Mark as Invoiced
              </button>
            </div>
          )}
        </div>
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
              Invoice Number
            </label>
            <input 
              type="text"
              placeholder="Search by invoice number..."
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

          {/* PO No. */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              PO No.
            </label>
            <input 
              type="text"
              placeholder="Search by PO number..."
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

          {/* Status */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Status
            </label>
            <select style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              borderColor: '#303030',
              borderRadius: '6px',
              border: '1px solid #303030'
            }}>
              <option value="">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="invoiced">Invoiced</option>
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label style={{ display: 'block', color: '#fff', marginBottom: '12px' }}>
              Date Range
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
              fontSize: '20px'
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
          gridTemplateColumns: '40px repeat(7, 1fr)',  // 添加复选框列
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
              checked={selectedItems.length === bills.length}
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
          <div>PO NO.</div>
          <div>DATE ISSUED</div>
          <div>DUE DATE</div>
          <div>STATUS</div>
          <div>AMOUNT</div>
        </div>

        {/* 表格内容 */}
        {bills.map((bill, index) => (
          <div 
            key={index}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '40px repeat(7, 1fr)',  // 添加复选框列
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
                checked={selectedItems.includes(bill.invoiceNo)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems([...selectedItems, bill.invoiceNo]);
                  } else {
                    setSelectedItems(selectedItems.filter(id => id !== bill.invoiceNo));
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
            <div>{bill.invoiceNo}</div>
            <div>{bill.projectNo}</div>
            <div>{bill.poNo}</div>
            <div>{bill.dateIssued}</div>
            <div>{bill.dueDate}</div>
            <div>{bill.status}</div>
            <div>{bill.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillsReceivable; 