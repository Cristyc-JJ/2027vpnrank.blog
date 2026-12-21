---
title: 机场订阅链接格式全解析：YAML、Base64 与 sing-box JSON 导入报错排查指南
description: 讲清 Clash YAML、通用 Base64 与 sing-box JSON 三大订阅格式的区别与客户端对应关系，提供一套按报错现象快速定位原因的排查清单。
---

# 机场订阅链接格式全解析：YAML、Base64 与 sing-box JSON 导入报错排查指南

> **首屏直接结论：** 导入订阅报错的第一大原因，是 **“格式拿错了”**——比如把给 Clash 用的 YAML 链接填进了只认 Base64 的 v2rayN，或者把通用链接塞进了原生 sing-box。先认清格式与客户端的对应关系，80% 的导入失败都能在 1 分钟内解决。

---

## 一、三大常见订阅格式与客户端对照表

| 订阅格式 | 内容特征 | 适用客户端 | 常见错配坑 |
| --- | --- | --- | --- |
| **Clash / Mihomo YAML** | 包含 `proxies:`、`proxy-groups:`、`rules:` | Clash Verge Rev、Clash Meta for Android、FlClash、Stash | 直接粘贴到旧版 Shadowrocket 或原生 sing-box 会报错 |
| **通用 Base64 / V2Ray** | 一大段编码字符串，含 `ss://` / `vless://` / `trojan://` 等节点 URI | v2rayN、v2rayNG、Shadowrocket、Hiddify | 不含完整的 Clash 规则分流组，需客户端自带规则 |
| **sing-box JSON** | 标准 JSON 结构，含 `outbounds`、`route`、`dns` | sing-box (SFA / SFI)、Karing、Hiddify | 不能直接粘贴进 Clash 内核客户端 |

## 二、6 类高频导入报错与秒解步骤

### 报错 1：`HTTP 403 / 401 / Invalid Token`
- **原因：** 订阅链接过期、套餐流量耗尽、账号已在后台重置过订阅地址，或复制 URL 时漏掉了末尾字符。
- **解法：** 重新登录机场后台复制最新链接；确认账号套餐处于有效期内。

### 报错 2：`TLS handshake timeout` 或 `Connection refused`
- **原因：** 当前网络环境无法直接拉取订阅域名（DNS 污染或防火墙拦截），或电脑系统时间偏差过大。
- **解法：** 开启系统自动对时 → 切换手机热点重试拉取 → 检查是否需要先关闭已开启的其他代理软件。

### 报错 3：`YAML parse error` / `Parse config failed`
- **原因：** 你复制的链接返回的是网页登录提示（HTML）或 Base64 文本，而不是 Clash 配置文件。
- **解法：** 在机场后台明确点选 **「复制 Clash 订阅」** 或使用「一键导入到 Clash」。

### 报错 4：导入成功了，但节点列表全是空的
- **原因：** 部分老版本客户端不识别机场新采用的协议（如 `VLESS Reality`、`Hysteria2`）。
- **解法：** 前往 [客户端中心](/clients/) 更新至官方最新稳定版（推荐内置 Mihomo 内核的 Clash Verge Rev 或 sing-box）。

### 报错 5：订阅能更新，但所有节点延迟都显示 `-1 / Timeout`
- **原因：** 90% 的情况是 **设备系统时间与标准时间相差超过 1 分钟**，导致 TLS/AEAD 加密校验失败；剩余 10% 是本地双代理冲突或防火墙拦截。
- **解法：** 校准系统时间 → 关闭杀毒软件或 Windows 防火墙临时验证 → 切手机热点测试是否为当前宽带限制。

### 报错 6：导入后能开浏览器，但终端/App 连不上
- **原因：** 只开启了「系统代理（HTTP Proxy）」，未接管进程或移动 App 流量。
- **解法：** 桌面端开启 **TUN 模式**（详见 [AI 工具掉线与风控排查手册](/guide/ai-client-selection/)）。

## 三、订阅安全必守的 3 条底线

1. **订阅链接 = 你的私人钥匙：** 截图发群聊求助时，务必把订阅 URL 和 token 打码。
2. **怀疑泄露立刻重置：** 一旦误传到公开页面，立即去机场后台点击「重置订阅链接」，旧地址会立刻作废。
3. **关闭不必要的高频自动更新：** 一般设置每天（24 小时）自动更新 1 次订阅即可，既保持节点新鲜又避免频繁请求触发机场限流。

延伸阅读：[Clash Verge Rev 完全上手](/guide/clash-guide/) ｜ [Shadowrocket 避坑教程](/guide/shadowrocket-guide/) ｜ [v2rayN 深度配置](/guide/v2rayn-guide/)。
