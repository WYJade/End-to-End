# Drayage Module - 业务逻辑总结

## 📋 核心业务逻辑

### 1. 任务创建逻辑

**触发条件：**
- Terminal Appointment 确认后自动创建
- 手动创建（从Container或Shipment创建）

**创建流程：**
1. 检查Terminal Appointment状态（必须是Confirmed或Scheduled）
2. 获取Container和Shipment信息
3. 确定起点（港口/码头）和终点（仓库）
4. 计算路线距离和预计时长
5. 创建DrayageTask，状态为`Pending`

### 2. 任务分配逻辑

**自动分配：**
- 根据港口位置选择服务该区域的拖车公司
- 根据拖车公司可用资源（司机、车辆）分配
- 考虑司机评级和准时率
- 考虑距离和费用

**手动分配：**
- 管理员手动选择拖车公司和司机
- 可以指定特定车辆

**分配后状态：**
- `Pending` → `Assigned`
- 发送通知给司机

### 3. 任务接受逻辑

**司机接受：**
- 司机收到任务通知
- 司机确认接受任务
- 状态：`Assigned` → `Accepted`
- 记录接受时间

**司机拒绝：**
- 任务重新回到`Pending`状态
- 重新分配或通知管理员

### 4. 提柜执行逻辑

**前往港口：**
- 状态：`Accepted` → `In Transit`
- 记录出发时间和位置
- 创建跟踪事件：`Departed Origin`

**到达港口：**
- 记录到达时间和位置
- 创建跟踪事件：`Arrived at Terminal`
- 等待提柜时间窗口

**提柜：**
- 在Terminal Appointment的时间窗口内提柜
- 状态：`In Transit` → `Picked Up`
- 记录实际提柜时间
- 创建跟踪事件：`Pickup Completed`
- 验证集装箱信息

**离开港口：**
- 创建跟踪事件：`Departed Terminal`
- 状态保持：`Picked Up`

### 5. 运输逻辑

**运输中：**
- 实时GPS跟踪
- 定期更新位置
- 创建跟踪事件：`In Transit`
- 计算预计到达时间

**异常处理：**
- 延迟：记录延迟原因和时间
- 路线变更：更新路线和预计时间
- 其他异常：记录异常类型和描述

### 6. 交付逻辑

**到达目的地：**
- 记录到达时间和位置
- 创建跟踪事件：`Arrived at Destination`
- 通知仓库准备接收

**交付：**
- 仓库确认接收
- 状态：`Picked Up` → `Delivered`
- 记录实际交付时间
- 创建跟踪事件：`Delivery Completed`
- 验证集装箱状态

**完成：**
- 状态：`Delivered` → `Completed`
- 记录完成时间
- 创建跟踪事件：`Completed`
- 计算实际时长
- 生成费用发票

### 7. 还空箱逻辑（Return类型）

**创建还箱任务：**
- 从空箱需求创建
- 起点：仓库
- 终点：港口/码头或空箱堆场

**执行流程：**
- 类似提柜流程，但方向相反
- 从仓库提取空箱
- 运输到还箱地点
- 还箱完成

### 8. 费用计算逻辑

**基础费用：**
- Base Rate（基础费率）
- 根据拖车公司费率表

**距离费用：**
- Distance Rate × Route Distance
- 根据实际路线距离

**总费用：**
- Total Cost = Base Rate + (Distance Rate × Distance)
- 可能包含其他费用（等待时间、特殊要求等）

**费用状态：**
- 任务完成后生成发票
- 记录付款日期

### 9. 异常处理逻辑

**延迟异常：**
- 检测实际时间 vs 计划时间
- 超过阈值（如30分钟）触发异常
- 记录延迟原因
- 状态：`Exception`
- 通知相关人员

**其他异常：**
- 集装箱损坏
- 集装箱丢失
- 路线问题
- 其他问题

### 10. 状态流转规则

```
Pending → Assigned → Accepted → In Transit → Picked Up → In Transit → Delivered → Completed

可能的跳转：
- 任何状态 → Cancelled（取消）
- 任何状态 → Exception（异常）
- Exception → In Transit（异常解决后继续）
```

## 🔄 与其他模块的集成

### 1. Terminal Appointment
- **输入**：Terminal Appointment确认后创建Drayage Task
- **输出**：Drayage Task完成后更新Appointment状态

### 2. Shipment
- **关联**：通过Shipment ID关联
- **更新**：Drayage完成后更新Shipment状态

### 3. Container
- **关联**：通过Container Number关联
- **更新**：提柜和交付时更新Container位置

### 4. Warehouse
- **关联**：通过Warehouse ID关联
- **通知**：到达和交付时通知仓库

### 5. Demurrage & Detention
- **关联**：及时提柜避免滞港/滞箱费用
- **预警**：如果延迟可能产生费用，提前预警

## 📊 关键业务规则

1. **时间窗口管理**
   - 必须在Terminal Appointment的时间窗口内提柜
   - 必须在仓库营业时间内交付

2. **资源分配**
   - 一个司机同时只能执行一个任务
   - 一个车辆同时只能执行一个任务
   - 考虑司机和车辆的位置

3. **费用规则**
   - 基础费用 + 距离费用
   - 可能包含等待时间费用
   - 特殊要求可能增加费用

4. **异常处理**
   - 延迟超过30分钟触发异常
   - 需要记录异常原因和处理措施

5. **数据完整性**
   - 必须记录所有关键时间点
   - 必须记录所有位置信息
   - 必须记录所有状态变更

## 🎯 业务目标

1. **时效性**：确保按时提柜和交付
2. **成本控制**：优化费用，避免额外费用
3. **可追溯性**：完整记录任务执行过程
4. **资源优化**：合理分配拖车资源
5. **异常管理**：及时发现和处理异常


