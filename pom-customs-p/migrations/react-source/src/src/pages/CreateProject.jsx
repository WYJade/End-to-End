import React from 'react';

const CreateProject = ({ onNavigate }) => {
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
      </div>

      {/* 表单区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030'
      }}>
        {/* 项目基本信息 */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ 
            color: '#fff',
            fontSize: '16px',
            marginBottom: '16px'
          }}>
            Project Information
          </h3>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px'
          }}>
            <div>
              <label style={{ 
                display: 'block', 
                color: '#fff', 
                marginBottom: '8px' 
              }}>
                Project Name *
              </label>
              <input 
                type="text"
                placeholder="Enter project name"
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
                Project Code *
              </label>
              <input 
                type="text"
                placeholder="Enter project code"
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

        {/* 按钮组 */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          marginTop: '24px'
        }}>
          <button
            onClick={() => onNavigate('Project')}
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
            onClick={() => onNavigate('Project')}
            style={{
              backgroundColor: '#7367f0',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 24px',
              cursor: 'pointer'
            }}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateProject; 