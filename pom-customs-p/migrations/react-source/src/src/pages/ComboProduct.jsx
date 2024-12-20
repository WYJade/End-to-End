import React, { useState } from 'react';

const ComboProduct = () => {
  // 添加弹框状态
  const [isModalVisible, setIsModalVisible] = useState(false);

  // 添加 SKU 列表状态
  const [skuList, setSkuList] = useState([
    {
      id: 1,
      sku: '100-blue',
      quantity: 1,
      inventory: 0
    }
  ]);

  // 添加 SKU 的函数
  const handleAddSku = () => {
    setSkuList([
      ...skuList,
      {
        id: skuList.length + 1,
        sku: '',
        quantity: 1,
        inventory: 0
      }
    ]);
  };

  // 删除 SKU 的函数
  const handleDeleteSku = (id) => {
    setSkuList(skuList.filter(item => item.id !== id));
  };

  // 弹框内容组件
  const AddComboModal = () => (
    <div style={{
      display: isModalVisible ? 'block' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000
    }}>
      <div style={{
        position: 'relative',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        width: '80%',
        maxWidth: '800px',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}>
        {/* 弹框标题 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ color: '#fff', margin: 0 }}>Create Combo Product</h3>
          <button 
            onClick={() => setIsModalVisible(false)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '18px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>

        {/* 表单内容 */}
        <div>
          <div style={{ display: 'flex', gap: '48px', marginBottom: '24px' }}>
            {/* 左侧图片上传区域 */}
            <div style={{ width: '120px' }}>
              <div style={{ 
                width: '120px',
                height: '120px',
                backgroundColor: '#141414',
                border: '1px dashed #303030',
                borderRadius: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(115, 103, 240, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '4px'
                }}>
                  <svg 
                    viewBox="0 0 24 24" 
                    width="16" 
                    height="16" 
                    fill="#7367f0"
                  >
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                </div>
                <div style={{ color: '#fff', fontSize: '12px' }}>Upload Image</div>
              </div>
            </div>

            {/* 右侧表单区域 */}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: '48px' }}>
                {/* Combo SKU */}
                <div style={{ width: '250px' }}>
                  <label style={{ 
                    display: 'block', 
                    color: '#fff',
                    marginBottom: '8px'
                  }}>
                    Combo SKU <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input 
                    type="text"
                    placeholder="Enter combo SKU"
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

                {/* Combo Name */}
                <div style={{ width: '250px' }}>
                  <label style={{ 
                    display: 'block', 
                    color: '#fff',
                    marginBottom: '8px'
                  }}>
                    Combo Name <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input 
                    type="text"
                    placeholder="Enter combo name"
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
              </div>
            </div>
          </div>

          {/* Single Product 选择区域 */}
          <div style={{ marginTop: '24px' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px'
            }}>
              <label style={{ color: '#fff' }}>SKUs</label>
              <button 
                onClick={handleAddSku}  // 添加点击事件
                style={{
                  backgroundColor: 'transparent',
                  color: '#7367f0',
                  border: 'none',
                  padding: '6px 12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>+</span>
                Add SKU
              </button>
            </div>

            {/* SKUs 列表 */}
            <div style={{ 
              backgroundColor: '#141414',
              border: '1px solid #303030',
              borderRadius: '6px',
              padding: '12px',
              marginBottom: '24px'
            }}>
              {/* 表头 */}
              <div style={{ 
                display: 'flex',
                marginBottom: '12px',
                color: '#fff'
              }}>
                <div style={{ flex: 1 }}>SKU</div>
                <div style={{ width: '120px', textAlign: 'center' }}>QUANTITY</div>
                <div style={{ width: '120px', textAlign: 'center' }}>INVENTORY</div>
                <div style={{ width: '40px' }}></div>
              </div>

              {/* SKU 项列表 */}
              {skuList.map((item) => (
                <div 
                  key={item.id}
                  style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}
                >
                  <div style={{ flex: 1, paddingRight: '24px' }}>
                    <input 
                      type="text"
                      value={item.sku}
                      readOnly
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
                  <div style={{ width: '120px', padding: '0 12px' }}>
                    <input 
                      type="number"
                      value={item.quantity}
                      onChange={(e) => {
                        const newList = skuList.map(sku => 
                          sku.id === item.id ? { ...sku, quantity: e.target.value } : sku
                        );
                        setSkuList(newList);
                      }}
                      style={{ 
                        width: '100%',
                        padding: '8px 12px',
                        backgroundColor: '#141414', 
                        color: '#fff', 
                        borderColor: '#303030',
                        borderRadius: '6px',
                        border: '1px solid #303030',
                        textAlign: 'center'
                      }}
                    />
                  </div>
                  <div style={{ 
                    width: '120px', 
                    color: '#fff', 
                    textAlign: 'center'
                  }}>
                    {item.inventory}
                  </div>
                  <div style={{ width: '40px', textAlign: 'center' }}>
                    <button
                      onClick={() => handleDeleteSku(item.id)}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#ff4d4f',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <svg 
                        viewBox="0 0 24 24" 
                        width="16" 
                        height="16" 
                        fill="currentColor"
                      >
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Note 输入框 */}
            <div style={{ marginRight: '40px' }}>
              <label style={{ 
                display: 'block', 
                color: '#fff',
                marginBottom: '8px'
              }}>
                Note
              </label>
              <textarea 
                placeholder="Enter note"
                style={{ 
                  width: '100%',
                  height: '60px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  borderColor: '#303030',
                  borderRadius: '6px',
                  border: '1px solid #303030',
                  resize: 'none',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          {/* 底部按钮 */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'flex-end',
            gap: '12px',
            marginTop: '24px'
          }}>
            <button 
              onClick={() => setIsModalVisible(false)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button 
              style={{
                padding: '8px 16px',
                backgroundColor: '#7367f0',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // 表格列配置
  const columns = [
    { title: 'Combo SKU', width: '12%' },
    { title: 'Combo Name', width: '18%' },
    { title: 'Single SKU', width: '12%' },
    { title: 'Category', width: '12%' },
    { title: 'Brand', width: '12%' },
    { title: 'Unit', width: '10%' },
    { title: 'Price', width: '10%' },
    { title: 'Status', width: '14%' }
  ];

  // 模拟数据
  const data = [
    {
      comboSku: 'COMBO001',
      comboName: 'Coffee Set A',
      singleSku: 'ITEM001',
      category: 'Coffee',
      brand: 'Brand A',
      unit: 'Set',
      price: '$29.99',
      status: 'Active'
    }
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和添加按钮 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '24px'
      }}>
        <h2 style={{ 
          color: '#fff', 
          margin: 0,
          fontSize: '20px',
          fontWeight: 500,
        }}>
          Combo Product
        </h2>
        <button 
          onClick={() => setIsModalVisible(true)}  // 添加点击事件
          style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{ fontSize: '16px' }}>+</span>
          Add Combo
        </button>
      </div>

      {/* 搜索区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f', 
        padding: '24px', 
        marginBottom: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        <div style={{ marginBottom: '16px', color: '#fff' }}>SEARCH BY</div>
        <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-end' }}>
          {/* Combo SKU */}
          <div style={{ flex: 1 }}>
            <label style={{ 
              display: 'block', 
              color: '#fff',
              marginBottom: '8px'
            }}>
              Combo SKU
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text"
                placeholder="Enter combo SKU"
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
          </div>

          {/* Single SKU */}
          <div style={{ flex: 1 }}>
            <label style={{ 
              display: 'block', 
              color: '#fff',
              marginBottom: '8px'
            }}>
              Single SKU
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text"
                placeholder="Enter single SKU"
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
              marginBottom: '2px',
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
          display: 'flex', 
          borderBottom: '1px solid #303030',
          padding: '12px 0',
          color: '#a2a3b7',  // 修改标题行文字颜色为浅灰色
          fontWeight: 500,
          backgroundColor: '#1f1f1f'  // 修改标题行背景色
        }}>
          {columns.map((column, index) => (
            <div key={index} style={{ width: column.width, padding: '0 12px' }}>
              {column.title}
            </div>
          ))}
        </div>

        {/* 表格内容 */}
        {data.map((item, index) => (
          <div 
            key={index} 
            style={{ 
              display: 'flex', 
              borderBottom: '1px solid #303030',
              padding: '12px 0',
              color: '#fff',  // 修改数据行文字颜色为白色
              backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a',  // 修改数据行交替背景色
              '&:hover': {
                backgroundColor: '#262626'
              }
            }}
          >
            <div style={{ width: '12%', padding: '0 12px' }}>{item.comboSku}</div>
            <div style={{ width: '18%', padding: '0 12px' }}>{item.comboName}</div>
            <div style={{ width: '12%', padding: '0 12px' }}>{item.singleSku}</div>
            <div style={{ width: '12%', padding: '0 12px' }}>{item.category}</div>
            <div style={{ width: '12%', padding: '0 12px' }}>{item.brand}</div>
            <div style={{ width: '10%', padding: '0 12px' }}>{item.unit}</div>
            <div style={{ width: '10%', padding: '0 12px' }}>{item.price}</div>
            <div style={{ width: '14%', padding: '0 12px' }}>{item.status}</div>
          </div>
        ))}

        {/* 分页 */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'flex-end',
          alignItems: 'center',
          marginTop: '20px',
          color: '#fff'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px'
          }}>
            <select 
              style={{
                backgroundColor: '#141414',
                color: '#fff',
                border: '1px solid #303030',
                padding: '4px 8px',
                borderRadius: '4px'
              }}
            >
              <option value="10">10 / page</option>
              <option value="20">20 / page</option>
              <option value="50">50 / page</option>
            </select>
            <span>Total 100 items</span>
            <div style={{ 
              display: 'flex', 
              gap: '4px', 
              marginLeft: '16px'
            }}>
              <button 
                style={{
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {'<'}
              </button>
              <button 
                style={{
                  backgroundColor: '#7367f0',  // 修改为紫色
                  color: '#fff',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                1
              </button>
              <button 
                style={{
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                2
              </button>
              <button 
                style={{
                  backgroundColor: '#141414',
                  color: '#fff',
                  border: '1px solid #303030',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {'>'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 添加弹框 */}
      <AddComboModal />
    </div>
  );
};

export default ComboProduct; 