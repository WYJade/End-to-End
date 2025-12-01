# 🚀 快速启动指南

## 一键启动

### Windows (PowerShell)

```powershell
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

### macOS / Linux (Bash)

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

## 访问应用

启动成功后，在浏览器中打开：

**http://localhost:5173**

## 可用页面

| 页面 | 路径 | 说明 |
|------|------|------|
| Dashboard | `/` | 首页统计概览 |
| Marketplace | `/marketplace` | 库存与销量 |
| Purchase Orders | `/pos` | PO 列表 |
| PO Detail | `/pos/:id` | PO 详情 |
| Shipments | `/shipments` | 运输列表 |
| Shipment Detail | `/shipments/:id` | 运输详情（含时间轴） |
| Warehouse | `/warehouse` | 仓库收货 |

## 快速测试

启动后可以尝试以下操作：

1. ✅ 在 Dashboard 查看整体统计
2. ✅ 点击 "Low Stock Alerts" 查看需要补货的商品
3. ✅ 进入 Shipments 页面查看运输列表
4. ✅ 点击任一 Shipment 查看详细的运输时间轴
5. ✅ 在 PO 列表中按状态筛选
6. ✅ 查看 Warehouse 页面的 ASN 接收进度

## 构建生产版本

```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

生产文件将生成在 `dist/` 目录。

## 部署

### 静态托管

构建后的 `dist/` 目录可以部署到任何静态托管服务：

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

### Nginx 示例配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 常见问题

### 端口被占用

如果 5173 端口被占用，Vite 会自动使用下一个可用端口（5174、5175...）

### 依赖安装失败

```bash
# 清除缓存后重新安装
rm -rf node_modules package-lock.json
npm install
```

### 页面空白

检查浏览器控制台是否有错误信息，通常是因为路由配置问题。

## 开发技巧

### 热重载

修改任何文件后，页面会自动刷新。Vite 的 HMR (热模块替换) 速度非常快。

### 调试模式

在浏览器中按 F12 打开开发者工具，可以查看：
- 组件结构
- 网络请求
- 控制台日志

### 修改模拟数据

编辑 `src/data/mockData.ts` 文件，保存后页面会自动更新。

---

有问题？查看 [README.md](./README.md) 获取更多信息。





