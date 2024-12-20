import React, { useState } from 'react';

const ProjectList = ({ onNavigate }) => {
  // 模拟项目数据
  const mockProjects = [
    {
      id: 'PRJ001',
      name: 'Project Alpha',
      description: 'E-commerce platform development',
      status: 'In Progress',
      poNo: 'PO-2024-001',
      soNo: 'SO-2024-001',
      shipmentNo: 'SHP-2024-001',
      createdDate: '2024-02-20',
      updatedDate: '2024-02-25'
    },
    {
      id: 'PRJ002',
      name: 'Project Beta',
      description: 'Mobile app development',
      status: 'Completed',
      poNo: 'PO-2024-002',
      soNo: 'SO-2024-002',
      shipmentNo: 'SHP-2024-002',
      createdDate: '2024-02-15',
      updatedDate: '2024-02-22'
    }
  ];

  const [selectedItems, setSelectedItems] = useState([]);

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
          My Project
        </h2>

        {/* 添加Add New按钮 */}
        <button
          onClick={() => onNavigate('CreateNewProject')}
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
          Add New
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
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginBottom: '20px'
        }}>
          <input 
            type="text"
            placeholder="Project Name"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <input 
            type="text"
            placeholder="Project ID"
            style={{ 
              width: '100%',
              padding: '8px 12px',
              backgroundColor: '#141414', 
              color: '#fff', 
              border: '1px solid #303030',
              borderRadius: '6px'
            }}
          />
          <div style={{ 
            display: 'flex',
            gap: '8px'
          }}>
            <input 
              type="text"
              placeholder="Created Date Start"
              style={{ 
                flex: 1,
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
              placeholder="Created Date End"
              style={{ 
                flex: 1,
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
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button style={{
            backgroundColor: '#141414',
            color: '#fff',
            border: '1px solid #303030',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}>
            Close
          </button>
          <button style={{
            backgroundColor: '#7367f0',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 24px',
            cursor: 'pointer'
          }}>
            Search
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
          gridTemplateColumns: '40px repeat(9, 1fr)',
          gap: '16px',
          padding: '12px 0',
          borderBottom: '1px solid #303030',
          color: '#a2a3b7',
          fontWeight: 500
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <input 
              type="checkbox"
              checked={selectedItems.length === mockProjects.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedItems(mockProjects.map(item => item.id));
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
          <div>PROJECT ID</div>
          <div>PROJECT NAME</div>
          <div>DESCRIPTION</div>
          <div>STATUS</div>
          <div>PO NO.</div>
          <div>SO NO.</div>
          <div>SHIPMENT NO.</div>
          <div>CREATED DATE</div>
          <div>UPDATED DATE</div>
        </div>

        {/* 表格内容 */}
        {mockProjects.map((project, index) => (
          <div 
            key={project.id}
            style={{ 
              display: 'grid',
              gridTemplateColumns: '40px repeat(9, 1fr)',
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
                checked={selectedItems.includes(project.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedItems([...selectedItems, project.id]);
                  } else {
                    setSelectedItems(selectedItems.filter(id => id !== project.id));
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
            <div 
              onClick={() => onNavigate('ProjectDetail')}
              style={{
                cursor: 'pointer',
                color: '#7367f0',  // 使用紫色表示可点击
                textDecoration: 'underline'
              }}
            >
              {project.id}
            </div>
            <div 
              onClick={() => onNavigate('ProjectDetail')}
              style={{
                cursor: 'pointer',
                color: '#7367f0',  // 使用紫色表示可点击
                textDecoration: 'underline'
              }}
            >
              {project.name}
            </div>
            <div>{project.description}</div>
            <div>{project.status}</div>
            <div>{project.poNo}</div>
            <div>{project.soNo}</div>
            <div>{project.shipmentNo}</div>
            <div>{project.createdDate}</div>
            <div>{project.updatedDate}</div>
          </div>
        ))}

        {/* 添加分页 */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '20px',
          color: '#fff'
        }}>
          {/* 左侧显示当前页信息 */}
          <div style={{ color: '#a2a3b7' }}>
            1 to 20 of 1000
          </div>

          {/* 右侧分页控件 */}
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {/* 首页按钮 */}
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              &lt;&lt;
            </button>

            {/* 上一页按钮 */}
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              &lt;
            </button>

            {/* 页码显示 */}
            <span style={{ padding: '0 12px' }}>
              Page 1 of 50
            </span>

            {/* 下一页按钮 */}
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              &gt;
            </button>

            {/* 末页按钮 */}
            <button style={{
              backgroundColor: '#1f1f1f',
              color: '#fff',
              border: '1px solid #303030',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer'
            }}>
              &gt;&gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectList; 