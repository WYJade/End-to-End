import React from 'react';

const Project = ({ onNavigate }) => {
  return (
    <div style={{ padding: '24px', backgroundColor: '#141414', minHeight: '100vh' }}>
      {/* 标题部分 */}
      <h2 style={{ 
        color: '#fff', 
        margin: '0 0 24px 0',
        fontSize: '20px',
        fontWeight: 500
      }}>
        Project
      </h2>

      {/* 项目内容区域 */}
      <div style={{ 
        backgroundColor: '#1f1f1f',
        padding: '24px',
        borderRadius: '8px',
        border: '1px solid #303030',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 200px)'
      }}>
        {/* 创建新项目的虚线框 - 增大尺寸 */}
        <div 
          onClick={() => onNavigate('CreateNewProject')}
          style={{
            border: '2px dashed #7367f0',
            borderRadius: '8px',
            padding: '80px',  // 增加内边距
            width: '400px',   // 增加宽度
            height: '300px',  // 增加高度
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',     // 增加间距
            cursor: 'pointer',
            color: '#7367f0'
          }}>
          {/* 加号图标 - 增大尺寸 */}
          <div style={{
            fontSize: '36px',  // 增大字体
            fontWeight: 'bold'
          }}>
            +
          </div>
          {/* 文本 - 增大字体 */}
          <div style={{
            fontSize: '18px'  // 增大字体
          }}>
            Create a New Project
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project; 