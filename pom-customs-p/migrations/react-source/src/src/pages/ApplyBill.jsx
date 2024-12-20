import React from 'react';

const ApplyBill = ({ onNavigate }) => {
  // 示例数据
  const mockData = {
    invoice: {
      invoiceNo: 'INV001',
      orderReference: 'ORD-2024-0123',
      dateIssued: '2024-02-20',
      dueDate: '2024-04-19',
      paymentTerms: 'Net 30',
      paymentMethod: 'Bank Transfer'
    },
    lineItems: [
      {
        description: 'Product A',
        quantity: 5,
        unitPrice: 10000,
        amount: 50000
      },
      {
        description: 'Product B',
        quantity: 3,
        unitPrice: 15000,
        amount: 45000
      }
    ]
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和按钮组 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <button
          onClick={() => onNavigate && onNavigate('Bill')}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            fontSize: '24px'
          }}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>

        <h2 style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: '20px',
          fontWeight: 500,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          Invoice: INV001
          <div style={{ 
            color: '#28c76f',
            backgroundColor: 'rgba(40, 199, 111, 0.12)',
            padding: '4px 12px',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: 'normal',
            border: '1px solid rgba(40, 199, 111, 0.2)'
          }}>
            Waiting for invoice
          </div>
        </h2>

        {/* 按钮组 */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {/* Edit按钮 */}
          <button
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <svg 
              viewBox="0 0 24 24" 
              width="16" 
              height="16" 
              fill="currentColor"
            >
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
            Edit
          </button>

          {/* Download PDF按钮 */}
          <button
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* 发票内容区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 发票基本信息 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {/* 左侧信息 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>INVOICE DETAILS</div>
              <div style={{ color: '#fff' }}>Acme Corporation</div>
              <div style={{ color: '#fff' }}>ORD-2024-0123</div>
            </div>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Due Date</div>
              <div style={{ color: '#fff' }}>{mockData.invoice.dueDate}</div>
            </div>
          </div>

          {/* 中间信息 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Project No.</div>
              <div style={{ color: '#fff' }}>PRJ-2024-001</div>
            </div>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Date Issued</div>
              <div style={{ color: '#fff' }}>{mockData.invoice.dateIssued}</div>
            </div>
          </div>

          {/* 右侧信息 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Shipment No.</div>
              <div style={{ color: '#fff' }}>SHP-2024-001</div>
            </div>
            <div>
              <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>Payment Terms</div>
              <div style={{ color: '#fff' }}>Net 30</div>
            </div>
          </div>
        </div>

        {/* Product Cost header */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>PRODUCT COST</div>
          <div>QUANTITY</div>
          <div>UNIT PRICE</div>
          <div>AMOUNT</div>
          <div>NOTE</div>
        </div>

        {/* Product cost items */}
        {mockData.lineItems.map((item, index) => (
          <div 
            key={index}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
              gap: '16px',
              padding: '12px 0',
              borderBottom: '1px solid #303030',
              color: '#fff'
            }}
          >
            <div>{item.description}</div>
            <div>{item.quantity}</div>
            <div>${item.unitPrice.toFixed(2)}</div>
            <div>${item.amount.toFixed(2)}</div>
            <div></div>
          </div>
        ))}

        {/* Product Cost Subtotal */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff',
            backgroundColor: '#141414'
          }}
        >
          <div style={{ fontWeight: 'bold' }}>Product Cost Subtotal:</div>
          <div></div>
          <div></div>
          <div style={{ fontWeight: 'bold' }}>$95000.00</div>
          <div></div>
        </div>

        {/* Shipment Cost header */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500,
          marginTop: '24px'
        }}>
          <div>SHIPMENT COST</div>
          <div>QUANTITY</div>
          <div>UNIT PRICE</div>
          <div>AMOUNT</div>
          <div>NOTE</div>
        </div>

        {/* Basic freight */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Basic freight</div>
          <div>1</div>
          <div>$1000.00</div>
          <div>$1000.00</div>
          <div></div>
        </div>

        {/* Shipment cost items */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Additional handling surcharge - dimension</div>
          <div>1</div>
          <div>$100.00</div>
          <div>$100.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Remote Residential</div>
          <div>1</div>
          <div>$150.00</div>
          <div>$150.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Remote Commercial</div>
          <div>1</div>
          <div>$170.00</div>
          <div>$170.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Extended Residential</div>
          <div>1</div>
          <div>$120.00</div>
          <div>$120.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Extended Commercial</div>
          <div>1</div>
          <div>$130.00</div>
          <div>$130.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Residential</div>
          <div>1</div>
          <div>$90.00</div>
          <div>$90.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Delivery Area Surcharge Commercial</div>
          <div>1</div>
          <div>$95.00</div>
          <div>$95.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Direct signature required</div>
          <div>1</div>
          <div>$80.00</div>
          <div>$80.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Additional handling surcharge - weight</div>
          <div>1</div>
          <div>$110.00</div>
          <div>$110.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Peak - Additional Handling Surcharge</div>
          <div>1</div>
          <div>$140.00</div>
          <div>$140.00</div>
          <div></div>
        </div>

        {/* Shipment Cost Subtotal */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff',
            backgroundColor: '#141414'
          }}
        >
          <div style={{ fontWeight: 'bold' }}>Shipment Cost Subtotal:</div>
          <div></div>
          <div></div>
          <div style={{ fontWeight: 'bold' }}>$2185.00</div>
          <div></div>
        </div>

        {/* Customs Cost header */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500,
          marginTop: '24px'
        }}>
          <div>CUSTOMS COST</div>
          <div>QUANTITY</div>
          <div>UNIT PRICE</div>
          <div>AMOUNT</div>
          <div>NOTE</div>
        </div>

        {/* Customs cost items */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Customs Declaration Fee (for export)</div>
          <div>1</div>
          <div>$300.00</div>
          <div>$300.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Customs Declaration Fee (for import)</div>
          <div>1</div>
          <div>$250.00</div>
          <div>$250.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Documentation Fee</div>
          <div>1</div>
          <div>$180.00</div>
          <div>$180.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Customs Inspection Fee</div>
          <div>1</div>
          <div>$350.00</div>
          <div>$350.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Port Charges</div>
          <div>1</div>
          <div>$420.00</div>
          <div>$420.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Fumigation Fee</div>
          <div>1</div>
          <div>$150.00</div>
          <div>$150.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>VAT/GST</div>
          <div>1</div>
          <div>$500.00</div>
          <div>$500.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Warehouse Storage Fee</div>
          <div>1</div>
          <div>$280.00</div>
          <div>$280.00</div>
          <div></div>
        </div>
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff'
          }}
        >
          <div>Miscellaneous Charges</div>
          <div>1</div>
          <div>$120.00</div>
          <div>$120.00</div>
          <div></div>
        </div>

        {/* Customs Cost Subtotal */}
        <div 
          style={{ 
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 2fr',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#fff',
            backgroundColor: '#141414'
          }}
        >
          <div style={{ fontWeight: 'bold' }}>Customs Cost Subtotal:</div>
          <div></div>
          <div></div>
          <div style={{ fontWeight: 'bold' }}>$2400.00</div>
          <div></div>
        </div>

        {/* 付款信息 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
          marginTop: '32px'
        }}>
          {/* 左侧付款方式 */}
          <div>
            <div style={{ color: '#a2a3b7', marginBottom: '8px' }}>PAYMENT METHOD</div>
            <div style={{ color: '#fff' }}>Bank Transfer</div>
          </div>

          {/* 右侧总计 */}
          <div>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '16px',
              color: '#fff'
            }}>
              <div>Subtotal:</div>
              <div>$99585.00</div>
              <div>Tax (5%):</div>
              <div>$4979.25</div>
              <div style={{ fontWeight: 'bold' }}>Total:</div>
              <div style={{ fontWeight: 'bold' }}>$104564.25</div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部按钮组 */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '16px',
        marginTop: '24px',
        padding: '24px',
        backgroundColor: '#1f1f1f',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* Cancel按钮 */}
        <button
          onClick={() => onNavigate && onNavigate('Bill')}
          style={{
            backgroundColor: '#141414',
            color: '#fff',
            border: '1px solid #303030',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Cancel
        </button>

        {/* Submit按钮 */}
        <button
          onClick={() => {
            // 处理提交逻辑
            console.log('Submit clicked');
            onNavigate && onNavigate('Bill');
          }}
          style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default ApplyBill; 