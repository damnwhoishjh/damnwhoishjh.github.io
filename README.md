# 个人作品集网站

这是一个从 0 到 1 建立、持续迭代并最终公开部署的个人作品集网站项目。

## 当前状态

- 阶段：个人作品集 Demo 与 X11 交互成果接入完成，等待真实素材和部署确认
- GitHub 仓库：[damnwhoishjh/damnwhoishjh.github.io](https://github.com/damnwhoishjh/damnwhoishjh.github.io)
- 目标公开地址：`https://damnwhoishjh.github.io`
- 当前情况：已完成蓝白天空视觉 Demo、全屏动态视频开场占位、带键盘鼠标与桌面装饰的无标题电脑桌面目录、直接展开的个人介绍/X11 分组实习经历/校内经历、浏览器框缩略图和项目放大层；网站文案已同步 11 月更新简历；尚未接入真实 Supabase 项目或发布真实个人素材

## 整站预览

- 启动开发服务器后，直接打开：[打开整站 Demo（本地）](http://localhost:5173/)
- 如果不想使用 Codex 内部浏览器，可在资源管理器中双击项目根目录的 [打开整站Demo-默认浏览器.url](打开整站Demo-默认浏览器.url)，它会调用 Windows 当前默认浏览器。
- 如果点击后打不开，在项目根目录执行：

  ```powershell
  pnpm install
  pnpm dev
  ```

- 启动完成后再次访问：[http://localhost:5173/](http://localhost:5173/)。这个地址只在本机开发服务器运行期间有效，不是公开互联网地址。
- 生产构建预览：`pnpm build` → `pnpm preview` → [http://localhost:4173/](http://localhost:4173/)
- 生产预览也可以双击 [打开生产预览-默认浏览器.url](打开生产预览-默认浏览器.url)；前提是 `pnpm preview` 已经启动。
- 当前暂无公开互联网链接，因为网站尚未部署到 GitHub Pages 或 Vercel。

> 说明：Markdown 链接本身不能强制指定“系统浏览器”还是“Codex 内部浏览器”，这个选择由当前阅读 Markdown 的应用决定。在 Codex 内点击 `http://` 或 `https://` 链接时，通常会使用 Codex 内部浏览器；从资源管理器、VS Code 或其他 Markdown 阅读器点击时，则会使用对应应用的外部浏览器行为。需要外部打开时，优先使用项目根目录的 `.url` 快捷方式，或复制链接到 Edge / Chrome 地址栏。

## 项目文档

- [PROJECT_RULES.md](PROJECT_RULES.md)：总目标、技术边界、协作规则和验收标准。每次修改前必须先阅读。
- [CHANGELOG.md](CHANGELOG.md)：记录每次需求、代码、配置和部署修改。
- [ERROR_LOG.md](ERROR_LOG.md)：记录错误、复现过程、根因、修复和回滚信息。
- [docs/PORTFOLIO_SETUP.md](docs/PORTFOLIO_SETUP.md)：GitHub 项目调研、网站配置、设计基础和图片/视频/PDF 上传方案。
- [DELIVERABLES.md](DELIVERABLES.md)：当前正式成果总览、文件位置、验证结果和待确认事项。
- [docs/PPT_PORTFOLIO_TEMPLATE_DIRECTION.md](docs/PPT_PORTFOLIO_TEMPLATE_DIRECTION.md)：蓝白天空风格 PPT 模板的设计方向、页结构和素材替换方法。
- [HJH_作品集PPT模板_蓝白天空版.pptx](HJH_作品集PPT模板_蓝白天空版.pptx)：可编辑的 8 页作品集演示模板。
- [supabase/schema.sql](supabase/schema.sql)：项目内容与媒体素材的数据结构及 RLS 参考策略。

## 基本工作流

1. 先阅读 `PROJECT_RULES.md`。
2. 明确本次修改的目标、范围和验收条件。
3. 实现修改，并完成本地检查与浏览器验证。
4. 将修改写入 `CHANGELOG.md`；若出现问题，补充 `ERROR_LOG.md`。
5. 通过 GitHub Actions 后再进入正式部署或发布。

简历内容、个人照片、作品素材和联系方式以用户后续提供的信息为准，不在信息缺失时自行编造。

