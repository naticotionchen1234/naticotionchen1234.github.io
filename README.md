# naticotionchen1234.github.io

个人静态网站仓库，由 **GitHub Pages** 托管。

- 在线地址：https://naticotionchen1234.github.io
- 技术栈：纯原生 HTML / CSS / JavaScript（零构建依赖，推送即发布）

## 特性

- 暖色纸张质感与深浅色主题切换（自动记忆偏好）
- 自动通过 GitHub API 同步你账号下的公开仓库
- 响应式布局，适配桌面端与移动端

## 如何自定义内容

直接编辑 [index.html](./index.html) 即可修改：

- **个人简介与标题**：修改 `#about` 区块中的 `<h1>` 和 `<p>` 文案
- **关注方向**：修改 `#focus` 区块中的三项卡片
- **更新记录**：在 `#journal` 列表中新增 `<li>` 条目
- **样式与配色**：调整 [styles.css](./styles.css) 顶部的 CSS 变量

修改完成后提交并推送到 `main` 分支，GitHub Pages 通常会在 1~2 分钟内自动更新线上页面。
