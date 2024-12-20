import React, { useState } from 'react';

const CustomsExportDeclarationDetail = ({ onNavigate }) => {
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
        {/* 返回按钮 */}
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
          中华人民共和国海关出口货物报关单详情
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
          gridTemplateColumns: 'repeat(4, 1fr)',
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
          <div>
            <label style={{ 
              display: 'block', 
              color: '#fff', 
              marginBottom: '8px' 
            }}>
              清关编号
            </label>
            <input 
              type="text"
              value="CL20240220001"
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
                value="91120101MA06CQ2K5H"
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
                境内发送人公司名(必填)
              </label>
              <input 
                type="text"
                value="天津创科品牌科技有限公司"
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
                value="91120101MA06CQ2K5H"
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
                生产销售单位公司名称(必填)
              </label>
              <input 
                type="text"
                value="天津创科品牌科技有限公司"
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
                value="NO"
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
                境外收货人公司名称(外文)(必填)
              </label>
              <input 
                type="text"
                value="HONGKONG ORIENT RESTAR TRADING LIMITED"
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
              件数(必填)
            </label>
            <input 
              type="text"
              value="16"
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
              毛重 千克(必填)
            </label>
            <input 
              type="text"
              value="240"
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
              净重 千克(必填)
            </label>
            <input 
              type="text"
              value="232"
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
            <input 
              type="text"
              value="海运"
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
              运费(必填)
            </label>
            <div style={{ 
              display: 'flex',
              gap: '8px'
            }}>
              <input 
                type="text"
                placeholder="请输入运费金额"
                readOnly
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
                disabled
              >
                <option value="USD">USD</option>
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
                type="text"
                placeholder="请输入保险费金额"
                readOnly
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
                disabled
              >
                <option value="USD">USD</option>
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
                type="text"
                placeholder="请输入杂费金额"
                readOnly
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
                disabled
              >
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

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

      {/* 清关结果区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        marginTop: '24px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{ 
            color: '#fff',
            margin: 0,
            fontSize: '16px'
          }}>
            清关结果
          </h3>

          {/* 添加下载按钮 */}
          <button
            onClick={() => {
              // 处理下载逻辑
              console.log('Downloading release notice...');
            }}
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
              gap: '8px'
            }}
          >
            <svg 
              viewBox="0 0 24 24" 
              width="16" 
              height="16" 
              fill="currentColor"
            >
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            下载放行通知书
          </button>
        </div>

        {/* 表格头部 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div>放行通知书编号</div>
          <div>放行日期</div>
          <div>放行状态</div>
          <div>审核备注</div>
          <div>通知时间</div>
        </div>

        {/* 表格内容 */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#fff',
          backgroundColor: '#141414'
        }}>
          <div>FX20240220001</div>
          <div>2024-02-20</div>
          <div>
            <span style={{
              backgroundColor: '#28c76f',
              color: '#fff',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px'
            }}>
              已放行
            </span>
          </div>
          <div>货物已完成海关查验，准予放行</div>
          <div>2024-02-20 15:30:00</div>
        </div>
      </div>
    </div>
  );
};

export default CustomsExportDeclarationDetail; 