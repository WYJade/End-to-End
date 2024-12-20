import React, { useState } from 'react';

const CreateCustomsExportDeclaration = ({ onNavigate }) => {
  const [products, setProducts] = useState([
    {
      id: Date.now(),
      productId: '',
      name: '',
      specs: '',
      brandType: '',
      quantity: '',
      unit: '',
      netWeight: '',
      unitPrice: '',
      totalPrice: '',
      originCountry: '',
      destinationCountry: '',
      domesticDestination: ''
    }
  ]);

  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题和返回按钮 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <button
          onClick={() => onNavigate('CustomsExportDeclaration')}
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
          中华人民共和国海关出口货物报关单
        </h2>
      </div>

      {/* 基础信息区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px'
        }}>
          基础信息
        </h3>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px'
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              Project No.
            </label>
            <input 
              type="text"
              value="PRJ20092204"
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              Shipment No.
            </label>
            <input 
              type="text"
              value="SHP20092204"
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              合同协议号(必填)
            </label>
            <input 
              type="text"
              value="PTJ20092204"
              readOnly
              style={{ 
                width: '100%',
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

      {/* 报关信息区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px'
        }}>
          报关信息
        </h3>

        {/* 发送人信息 */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ 
            color: '#a2a3b7',
            margin: '0 0 16px 0',
            fontSize: '14px'
          }}>
            发送人信息
          </h4>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                境内发送人18位信用代码(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入18位信用代码"
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                境内发送人公司名(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入公司名称"
                style={{ 
                  width: '100%',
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

        {/* 生产销售单位信息 */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ 
            color: '#a2a3b7',
            margin: '0 0 16px 0',
            fontSize: '14px'
          }}>
            生产销售单位信息
          </h4>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                生产销售单位18位信用代码(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入18位信用代码"
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                生产销售单位公司名称(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入公司名称"
                style={{ 
                  width: '100%',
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

        {/* 收货人信息 */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ 
            color: '#a2a3b7',
            margin: '0 0 16px 0',
            fontSize: '14px'
          }}>
            收货人信息
          </h4>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                境外收货人AEO代码(如有必填，如无填NO)
              </label>
              <input 
                type="text"
                placeholder="请输入AEO代码或NO"
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                境外收货人公司名称(外文)(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入公司名称"
                style={{ 
                  width: '100%',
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

        {/* 其他报关信息 */}
        <div>
          <h4 style={{ 
            color: '#a2a3b7',
            margin: '0 0 16px 0',
            fontSize: '14px'
          }}>
            其他信息
          </h4>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                监管方式(必填)
              </label>
              <select
                value="一般贸易"
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              >
                <option value="一般贸易">一般贸易</option>
              </select>
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                出口享惠情况(必填)
              </label>
              <select
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              >
                <option value="1">是</option>
                <option value="0">否</option>
              </select>
            </div>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                所需检验检疫单证(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入所需检验检疫单证"
                style={{ 
                  width: '100%',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
            marginBottom: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                许可证号(必填)
              </label>
              <input 
                type="text"
                placeholder="请输入许可证号"
                style={{ 
                  width: '100%',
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

      {/* 运输信息区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px'
        }}>
          运输信息
        </h3>

        {/* 第一行 - 基本运输信息 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              件数(必填)
            </label>
            <input 
              type="number"
              value="16"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              毛重 千克(必填)
            </label>
            <input 
              type="number"
              value="240"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              净重 千克(必填)
            </label>
            <input 
              type="number"
              value="232"
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              ��交方式(必填)
            </label>
            <select
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            >
              <option value="FOB">FOB</option>
              <option value="CIF">CIF</option>
              <option value="EXW">EXW</option>
            </select>
          </div>
        </div>

        {/* 第二行 - 运输基本信息 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              启运港(必填)
            </label>
            <input 
              type="text"
              value="中国香港"
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              目的港(必填)
            </label>
            <input 
              type="text"
              value="美国"
              readOnly
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            />
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              运输工具(必填)
            </label>
            <select
              style={{ 
                width: '100%',
                padding: '8px 12px',
                backgroundColor: '#141414', 
                color: '#fff', 
                border: '1px solid #303030',
                borderRadius: '6px'
              }}
            >
              <option value="1">海运</option>
              <option value="2">空运</option>
              <option value="3">陆运</option>
            </select>
          </div>
        </div>

        {/* 第三行 - 费用信息 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              运费(必填)
            </label>
            <div style={{ 
              display: 'flex',
              gap: '8px'
            }}>
              <input 
                type="number"
                placeholder="请输入运费金额"
                style={{ 
                  flex: 1,
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
              <select
                style={{ 
                  width: '80px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              >
                <option value="USD">USD</option>
                <option value="CNY">CNY</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              保险费(必填)
            </label>
            <div style={{ 
              display: 'flex',
              gap: '8px'
            }}>
              <input 
                type="number"
                placeholder="请输入保险费金额"
                style={{ 
                  flex: 1,
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
              <select
                style={{ 
                  width: '80px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              >
                <option value="USD">USD</option>
                <option value="CNY">CNY</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              杂费(必填)
            </label>
            <div style={{ 
              display: 'flex',
              gap: '8px'
            }}>
              <input 
                type="number"
                placeholder="请输入杂费金额"
                style={{ 
                  flex: 1,
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              />
              <select
                style={{ 
                  width: '80px',
                  padding: '8px 12px',
                  backgroundColor: '#141414', 
                  color: '#fff', 
                  border: '1px solid #303030',
                  borderRadius: '6px'
                }}
              >
                <option value="USD">USD</option>
                <option value="CNY">CNY</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>
        </div>

        {/* 第三行 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px'
        }}>
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              提单号(BOL)(必填)
            </label>
            <input 
              type="text"
              placeholder="请输入提单号"
              style={{ 
                width: '100%',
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

      {/* 商品信息区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginBottom: '24px'
      }}>
        <h3 style={{ 
          color: '#fff',
          margin: '0 0 24px 0',
          fontSize: '16px'
        }}>
          商品信息
        </h3>

        {/* 商品信息表格 */}
        <div style={{ marginTop: '32px' }}>
          <div style={{ 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h4 style={{ 
              color: '#a2a3b7',
              margin: '0',
              fontSize: '14px'
            }}>
              商品信息
            </h4>
            
            {/* 添加商品按钮 */}
            <button
              onClick={() => {
                // 添加一个新的商品行，包含所有必要的信息
                setProducts([
                  ...products,
                  {
                    id: Date.now(),
                    productId: '8528691000',
                    name: '投影仪',
                    specs: '1.品名：投影仪；2.用途：家用；3.显示方式：LCD，4端口接口：（包括但不限于）：USB，VGA，AV，5.品牌：Artlii 6.型号：YG300；7.产品名称和FUN 8.颜色：黑白灰；9.10ANSI/10GTTN/3F11/CAS-无',
                    brandType: '3牌外外2级',
                    quantity: '320台',
                    netWeight: '232千克',
                    unitPrice: '$28.00',
                    totalPrice: '$8,960.00',
                    originCountry: '中国',
                    destinationCountry: '美国',
                    domesticDestination: '深圳',
                    taxExemption: '照章征税'
                  }
                ]);
              }}
              style={{
                backgroundColor: '#7367f0',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '8px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px'
              }}
            >
              <span style={{ fontSize: '16px' }}>+</span>
              添加商品
            </button>
          </div>

          {/* 表格头部 */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: '40px repeat(12, 1fr) 80px',
            gap: '16px',
            padding: '12px 0',
            borderBottom: '1px solid #303030',
            color: '#a2a3b7',
            fontWeight: 500
          }}>
            <div>序号</div>
            <div>商品编号(10位)</div>
            <div>中文商品名称</div>
            <div>规格型号、规范要求等</div>
            <div>品牌类型</div>
            <div>数量及单位</div>
            <div>净重</div>
            <div>单价</div>
            <div>总价/币制</div>
            <div>原产国(地区)</div>
            <div>最终目的国(地区)</div>
            <div>境内目的地</div>
            <div>征免</div>
            <div>操作</div>
          </div>

          {/* 商品列表 */}
          {products.map((product, index) => (
            <div 
              key={product.id}
              style={{ 
                display: 'grid',
                gridTemplateColumns: '40px repeat(12, 1fr) 80px',
                gap: '16px',
                padding: '12px 0',
                borderBottom: '1px solid #303030',
                color: '#fff',
                backgroundColor: index % 2 === 0 ? '#141414' : '#1a1a1a'
              }}
            >
              <div>{index + 1}</div>
              <div>{product.productId}</div>
              <div>{product.name}</div>
              <div>{product.specs}</div>
              <div>{product.brandType}</div>
              <div>{product.quantity}</div>
              <div>{product.netWeight}</div>
              <div>{product.unitPrice}</div>
              <div>{product.totalPrice}</div>
              <div>{product.originCountry}</div>
              <div>{product.destinationCountry}</div>
              <div>{product.domesticDestination}</div>
              <div>{product.taxExemption}</div>
              <div>
                <button
                  onClick={() => {
                    const newProducts = products.filter((_, i) => i !== index);
                    setProducts(newProducts);
                  }}
                  style={{
                    backgroundColor: '#ea5455',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部按钮组 */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '16px',
        marginTop: '24px'
      }}>
        <button
          onClick={() => onNavigate('CustomsExportDeclaration')}
          style={{
            backgroundColor: '#141414',
            color: '#fff',
            border: '1px solid #303030',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}
        >
          Cancel
        </button>
        <button
          style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default CreateCustomsExportDeclaration; 