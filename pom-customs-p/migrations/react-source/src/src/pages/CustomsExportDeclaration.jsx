import React, { useState } from 'react';

const CustomsExportDeclaration = ({ onNavigate }) => {
  const [selectedItems, setSelectedItems] = useState([]);

  // 模拟数据
  const declarations = [
    {
      id: 'CED001',
      projectNo: 'PRJ001',
      shipmentNo: 'SHP001',
      declarationType: 'Export',
      status: 'Processing',
      customsCode: 'CC001',
      declarationNo: 'DEC001',
      poNo: 'PO001',
      bol: 'BOL001',
      declarationDate: '2024-02-20',
      createdDate: '2024-02-18',
      updatedDate: '2024-02-21'
    },
    {
      id: 'CED002',
      projectNo: 'PRJ002',
      shipmentNo: 'SHP002',
      declarationType: 'Export',
      status: 'Completed',
      customsCode: 'CC002',
      declarationNo: 'DEC002',
      poNo: 'PO002',
      bol: 'BOL002',
      declarationDate: '2024-02-19',
      createdDate: '2024-02-17',
      updatedDate: '2024-02-20'
    },
    {
      id: 'CED003',
      projectNo: 'PRJ003',
      shipmentNo: 'SHP003',
      declarationType: 'Export',
      status: 'Pending',
      customsCode: 'CC003',
      declarationNo: 'DEC003',
      poNo: 'PO003',
      bol: 'BOL003',
      declarationDate: '2024-02-18',
      createdDate: '2024-02-16',
      updatedDate: '2024-02-19'
    }
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题部分 */}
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
          China Customs Export Declaration
        </h2>

        {/* 添加Add按钮 */}
        <button
          onClick={() => onNavigate && onNavigate('CreateCustomsExportDeclaration')}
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
          Add
        </button>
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
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginBottom: '20px'
        }}>
          {/* 第一行搜索框和按钮 */}
          <div style={{ 
            display: 'flex', 
            gap: '20px',
            alignItems: 'flex-end'  // 确保按钮和输入框底部对齐
          }}>
            <input 
              type="text"
              placeholder="Project No."
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <input 
              type="text"
              placeholder="Shipment No."
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <input 
              type="text"
              placeholder="Declaration No."
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <input 
              type="text"
              placeholder="Customs Code"
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <input 
              type="text"
              placeholder="PO No."
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            {/* 按钮组 */}
            <div style={{ 
              display: 'flex',
              gap: '12px',
              marginLeft: 'auto'  // 将按钮推到右侧
            }}>
              <button style={{
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px',
                width: '36px',  // 设置固定宽度
                height: '36px', // 设置固定高度
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                {/* Reset图标 */}
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
                </svg>
              </button>
              <button style={{
                backgroundColor: '#7367f0',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                width: '36px',  // 设置固定宽度
                height: '36px', // 设置固定高度
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                {/* Search图标 */}
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* 第二行搜索框 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <select
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              <option value="">Select Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="rejected">Rejected</option>
            </select>
            <input 
              type="text"
              placeholder="BOL"
              style={{ 
                width: '240px',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <div style={{ 
              display: 'flex',
              gap: '8px',
              width: '480px'
            }}>
              <input 
                type="text"
                placeholder="Declaration Date Start"
                style={{ 
                  width: '230px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
              <span style={{ color: '#fff', alignSelf: 'center' }}>-</span>
              <input 
                type="text"
                placeholder="Declaration Date End"
                style={{ 
                  width: '230px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>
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
          gridTemplateColumns: '40px repeat(12, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input 
              type="checkbox"
              checked={selectedItems.length === declarations.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedItems(declarations.map(item => item.id));
                } else {
                  setSelectedItems([]);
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
          <div>DECLARATION NO.</div>
          <div>PROJECT NO.</div>
          <div>SHIPMENT NO.</div>
          <div>DECLARATION TYPE</div>
          <div>STATUS</div>
          <div>CUSTOMS CODE</div>
          <div>PO NO.</div>
          <div>BOL</div>
          <div>DECLARATION DATE</div>
          <div>CREATED DATE</div>
          <div>UPDATED DATE</div>
        </div>

        {/* 表格内容 */}
        {declarations.map((declaration, index) => (
          <div 
            key={declaration.id}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '40px repeat(12, 1fr)',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff',
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <input 
                type="checkbox"
                checked={selectedItems.includes(declaration.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems([...selectedItems, declaration.id]);
                  } else {
                    setSelectedItems(selectedItems.filter(id => id !== declaration.id));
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
            <div>{declaration.declarationNo}</div>
            <div 
              onClick={() => onNavigate('CustomsExportDeclarationDetail', { id: declaration.id })}
              style={{
                cursor: 'pointer',
                color: '#7367f0',
                textDecoration: 'underline'
              }}
            >
              {declaration.projectNo}
            </div>
            <div 
              onClick={() => onNavigate('CustomsExportDeclarationDetail', { id: declaration.id })}
              style={{
                cursor: 'pointer',
                color: '#7367f0',
                textDecoration: 'underline'
              }}
            >
              {declaration.shipmentNo}
            </div>
            <div>{declaration.declarationType}</div>
            <div>{declaration.status}</div>
            <div>{declaration.customsCode}</div>
            <div>{declaration.poNo}</div>
            <div>{declaration.bol}</div>
            <div>{declaration.declarationDate}</div>
            <div>{declaration.createdDate}</div>
            <div>{declaration.updatedDate}</div>
          </div>
        ))}

        {/* 添加分页部分 */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '20px',
          color: '#fff'
        }}>
          {/* 左侧显示当前页信息 */}
          <div style={{ color: '#a2a3b7' }}>
            Showing 1 to 3 of 50 entries
          </div>

          {/* 右侧分页控件 */}
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              Previous
            </button>
            <button style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              1
            </button>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              2
            </button>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              3
            </button>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomsExportDeclaration; 