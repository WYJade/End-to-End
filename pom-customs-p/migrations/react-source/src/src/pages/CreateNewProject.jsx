import React, { useState, useEffect } from 'react';

// 在组件顶部添加模拟商品数据
const mockProducts = [
  {
    id: 'SKR752550388',
    name: 'Windows $34.95',
    price: '$49.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550389',
    name: 'Office 365',
    price: '$69.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550390',
    name: 'Adobe Creative Cloud',
    price: '$79.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550391',
    name: 'Visual Studio',
    price: '$45.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550392',
    name: 'AutoCAD',
    price: '$89.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550393',
    name: 'Photoshop',
    price: '$29.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550394',
    name: 'Illustrator',
    price: '$39.99',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: 'SKR752550395',
    name: 'InDesign',
    price: '$34.99',
    image: 'https://via.placeholder.com/150'
  }
];

// 添加购物车弹窗组件
const CartModal = ({ isVisible, onClose, items, onRemove, onCreateProject }) => {
  // 添加修改数量的处理函数
  const [quantities, setQuantities] = useState({});

  // 初始化数量
  useEffect(() => {
    const initialQuantities = {};
    items.forEach(item => {
      initialQuantities[item.id] = 1;
    });
    setQuantities(initialQuantities);
  }, [items]);

  // 处理数量变化
  const handleQuantityChange = (itemId, value) => {
    const newValue = Math.max(1, parseInt(value) || 1); // 确保数量至少为1
    setQuantities({
      ...quantities,
      [itemId]: newValue
    });
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: isVisible ? 0 : '-400px',
      width: '400px',
      height: '100vh',
      backgroundColor: '#1f1f1f',
      borderLeft: '1px solid #303030',
      transition: 'right 0.3s ease',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* 关闭按钮 */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        padding: '16px'
      }}>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: '24px',
            cursor: 'pointer'
          }}
        >
          ×
        </button>
      </div>

      {/* 购物车内容 */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px' }}>
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              gap: '16px',
              padding: '16px',
              borderBottom: '1px solid #303030'
            }}
          >
            {/* 商品图片 */}
            <div style={{
              width: '60px',
              height: '60px',
              backgroundColor: '#141414',
              borderRadius: '4px'
            }}>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />
            </div>

            {/* 商品信息 */}
            <div style={{ flex: 1 }}>
              <div style={{ color: '#fff', marginBottom: '4px' }}>
                {item.id}
              </div>
              <div style={{ color: '#a2a3b7', fontSize: '14px' }}>
                Unit: {item.price}
              </div>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: '8px',
                marginTop: '8px'
              }}>
                <span style={{ color: '#a2a3b7', fontSize: '14px' }}>
                  Quantity:
                </span>
                <input
                  type="number"
                  min="1"
                  value={quantities[item.id] || 1}
                  onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                  style={{
                    width: '60px',
                    padding: '4px 8px',
                    backgroundColor: '#141414',
                    color: '#fff',
                    border: '1px solid #303030',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
              </div>
            </div>

            {/* 删除按钮 */}
            <button
              onClick={() => onRemove(item)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ff4d4f',
                cursor: 'pointer',
                fontSize: '14px',
                alignSelf: 'flex-start'
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* 总计和创建项目按钮 */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid #303030'
      }}>
        {/* 修改Shipping Address字段，删除输入框 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '16px'
        }}>
          <div style={{ color: '#fff', minWidth: '120px' }}>
            Shipping Address:
          </div>
          <label style={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: '8px',
            color: '#fff',
            cursor: 'pointer'
          }}>
            <input 
              type="checkbox"
              style={{ 
                width: '16px',
                height: '16px',
                cursor: 'pointer',
                accentColor: '#7367f0'
              }}
            />
            Use merchant Address
          </label>

          {/* 将Add New按钮改为超链接样式 */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              // 处理点击事件
            }}
            style={{
              color: '#7367f0',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '14px'
            }}
          >
            <span>+</span>
            Add New
          </a>
        </div>

        {/* 原有的总计部分 */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '16px'
        }}>
          <div style={{ color: '#fff' }}>
            Total Unit Price:
          </div>
          <div style={{ color: '#fff' }}>
            ${items.reduce((sum, item) => {
              const quantity = quantities[item.id] || 1;
              return sum + (parseFloat(item.price.replace('$', '')) * quantity);
            }, 0).toFixed(2)}
          </div>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '16px'
        }}>
          <div style={{ color: '#fff' }}>
            Total Quantity:
          </div>
          <div style={{ color: '#fff' }}>
            {Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0)}
          </div>
        </div>
        <button
          onClick={() => {
            const totalQuantity = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
            if (items.length === 0 || totalQuantity === 0) {
              alert("Please add at least one item to cart before creating project");
              return;
            }
            onCreateProject();
            onClose();
          }}
          style={{
            width: '100%',
            backgroundColor: items.length === 0 ? '#4b4b4b' : '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '12px',
            cursor: items.length === 0 ? 'not-allowed' : 'pointer',
            fontSize: '14px'
          }}
          disabled={items.length === 0}
        >
          Create Project
        </button>
      </div>
    </div>
  );
};

// 添加提示组件
const Toast = ({ message, isVisible, onClose }) => {
  React.useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000); // 3秒后自动关闭
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      backgroundColor: '#28c76f',
      color: '#fff',
      padding: '16px 24px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
      </svg>
      {message}
    </div>
  );
};

const CreateNewProject = ({ onNavigate }) => {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [quantities, setQuantities] = useState({});

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const handleRemoveFromCart = (product) => {
    setCartItems(cartItems.filter(item => item.id !== product.id));
  };

  // 修改CartButton组件
  const CartButton = () => (
    <button
      onClick={() => setShowCart(true)}
      style={{
        marginLeft: 'auto',
        backgroundColor: '#1f1f1f',
        color: '#fff',
        border: '1px solid #303030',
        borderRadius: '6px',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        position: 'relative'
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
      </svg>
      Cart
      {cartItems.length > 0 && (
        <span style={{
          position: 'absolute',
          top: '-8px',
          right: '-8px',
          backgroundColor: '#7367f0',
          color: '#fff',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px'
        }}>
          {cartItems.length}
        </span>
      )}
    </button>
  );

  // 修改CartModal组件中的Create Project按钮
  const handleCreateProject = () => {
    setShowToast(true);
    // 3秒后自动关闭Toast
    setTimeout(() => {
      setShowToast(false);
      // 可以在这里添加其他逻辑，比如导航到其他页面
    }, 3000);
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和返回按钮 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {/* 返回按钮 */}
        <button
          onClick={() => onNavigate('Project')}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center'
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
          fontWeight: 500
        }}>
          Create Project
        </h2>

        <CartButton />  {/* 使用新的CartButton组件 */}
      </div>

      {/* 主要内容区域 */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }}>
        {/* 左侧搜索区域 */}
        <div style={{ 
          backgroundColor: '#1f1f1f',
          padding: '24px',
          borderRadius: '8px',
          border: '1px solid #303030'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: '0 0 16px 0',
            fontSize: '16px'
          }}>
            SEARCH PRODUCTS
          </h3>
          <div style={{ 
            display: 'grid',
            gap: '16px'
          }}>
            <input 
              type="text"
              placeholder="Item Name"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <textarea 
              placeholder="Description"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px',
                minHeight: '100px',
                resize: 'vertical'
              }}
            />
            <button
              style={{
                backgroundColor: '#7367f0',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 16px',
                cursor: 'pointer'
              }}
            >
              Search
            </button>
          </div>
        </div>

        {/* 右侧项目详情区域 */}
        <div style={{ 
          backgroundColor: '#1f1f1f',
          padding: '24px',
          borderRadius: '8px',
          border: '1px solid #303030'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: '0 0 16px 0',
            fontSize: '16px'
          }}>
            PROJECT DETAILS
          </h3>
          <div style={{ 
            display: 'grid',
            gap: '16px'
          }}>
            <input 
              type="text"
              placeholder="Project Name*"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
            <textarea 
              placeholder="Project Description"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px',
                minHeight: '100px',
                resize: 'vertical'
              }}
            />
          </div>
        </div>
      </div>

      {/* 搜索结果区域 */}
      <div style={{ 
        marginTop: '24px',
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 16px 0',
          fontSize: '16px'
        }}>
          SEARCH RESULTS
        </h3>
        
        {/* 商品卡片网格 - 修改为每行5个 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)', // 保持5列
          gap: '32px',  // 保持间距
          marginBottom: '24px'
        }}>
          {mockProducts.map(product => (
            <div
              key={product.id}
              style={{
                backgroundColor: '#141414',
                borderRadius: '8px',
                border: '1px solid #303030',
                overflow: 'hidden',
                width: '240px',  // 从180px增加到240px
                justifySelf: 'center'  // 保持居中
              }}
            >
              {/* 商品图片 */}
              <div style={{
                width: '100%',
                height: '160px',  // 从120px增加到160px，保持比例
                backgroundColor: '#1a1a1a',
                marginBottom: '12px'
              }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              
              {/* 商品信息 */}
              <div style={{ padding: '16px' }}>  {/* 增加内边距从12px到16px */}
                <div style={{
                  color: '#fff',
                  fontSize: '14px',  // 增加字体从12px到14px
                  marginBottom: '8px'
                }}>
                  {product.id}
                </div>
                <div style={{
                  color: '#a2a3b7',
                  fontSize: '14px',  // 增加字体从12px到14px
                  marginBottom: '8px'
                }}>
                  {product.name}
                </div>
                <div style={{
                  color: '#fff',
                  fontSize: '16px',  // 增加字体从14px到16px
                  fontWeight: '500'
                }}>
                  {product.price}
                </div>
                
                {/* 添加到购物车按钮 */}
                <button
                  onClick={() => handleAddToCart(product)}
                  style={{
                    width: '100%',
                    backgroundColor: '#7367f0',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px',  // 增加内边距从6px到8px
                    marginTop: '16px',  // 增加上边距从12px到16px
                    cursor: 'pointer',
                    fontSize: '14px',  // 增加字体从12px到14px
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <span>+</span>
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* 保持原有的分页部分不变 */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '8px',
          color: '#fff'
        }}>
          <span>Page 1 of 50</span>
          <div style={{ 
            display: 'flex',
            gap: '4px'
          }}>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>&lt;</button>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>&gt;</button>
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>&gt;&gt;</button>
          </div>
        </div>
      </div>

      {/* 添加购物车弹窗 */}
      <CartModal
        isVisible={showCart}
        onClose={() => setShowCart(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCreateProject={handleCreateProject}
      />

      {/* 添加Toast提示 */}
      {showToast && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: '#28c76f',
          color: '#fff',
          padding: '16px 24px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
          Project created successfully!
        </div>
      )}
    </div>
  );
};

export default CreateNewProject; 