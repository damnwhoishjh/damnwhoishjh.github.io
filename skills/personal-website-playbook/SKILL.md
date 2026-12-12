---
name: personal-website-playbook
description: "Create, redesign, launch, or maintain a personal website or portfolio. Use for interactive Playground comparisons, multiple-choice design interviews, GitHub and Vercel setup, Alibaba Cloud DNS and domain troubleshooting, release verification, and handoff."
---

# 个人网站建站流程

先判断用户要做的是构思、预览、实施、上线、域名配置，还是现网排障。只推进当前授权范围，已有站点先读取项目约定和上一版交付，复用已确认的方向。

## 选择工作阶段

- **构思或改版**：用[建站手册第 1–2 节](references/website-workflow.md)列出可做的 Playground 和每种解决的访客任务。以真实内容制作能点击的预览。每轮优先问 1–3 道选择题，允许自由选项或混合；用可用的用户输入工具呈现。记录可调区块、固定分区、源素材和选中版本。反馈是否定时先诊断视觉层级或交互问题，再换方案。
- **实现与媒体**：按[第 3、6 节](references/website-workflow.md)选最小架构。保留既有入口、分区和公开内容，落实当前选中的版本。检查响应式、键盘、放大/关闭、附件、跳转和隐私。用独立浏览器验证；遵守用户关于桌面操作的偏好。
- **部署和更新**：按[第 4、7 节](references/website-workflow.md)确认仓库、Team、项目和目标环境。能用 Git 就保持源码可追溯。预览验证后根据已获授权发布。对既有站点优先复用原项目与公开资产边界。以正式域名切到正确版本、内容和资源验证成功为交付依据。
- **域名与国内访问**：按[第 5 节](references/website-workflow.md)区分注册、权威 NS、记录、托管与网络。实际记录值从当前 Vercel 项目取，操作前核查官方文档。只在授权范围内修改 DNS；保持邮箱等无关记录。验证 HTTPS、域名跳转、目标网络访问。国内环境不可测时清楚标明。
- **专项排障**：从复现和现网证据出发，定位构建、路由、媒资、DNS、TLS 或网络层。保留上一可用版本，修正后复验，更新变更和故障记录。若用户只求建议或判断，交付诊断和可执行步骤。

## 交付记录

提供用户正在验收的入口、可见变化、实际验证、仍待确认处；线上任务保留 commit 或 deployment 和回滚点。若用户未要求持续提醒，单轮复验即可。将批准的结构与视觉写回项目规则或交接文档，方便下一位协作者继续。
