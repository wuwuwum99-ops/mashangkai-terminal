# 部署至 Cloudflare Pages 指南

为了满足期末作业关于 **API Key 安全** 和 **Cloudflare 部署** 的要求，请按照以下步骤操作。

## 1. 代码安全性说明
本项目已按照行业标准重构：
- **前端 (Client)**：用户在浏览器中看到的代码。**不包含**任何 API Key。
- **后端 (Server)**：位于 `app/api/chat/route.ts`。API Key 仅在此处通过 `process.env.DEEPSEEK_API_KEY` 调用。
- **原理**：前端发送请求给自己的后端，后端加上密钥转发给 DeepSeek。密钥永远不会离开服务器/Cloudflare 环境。

## 2. 部署步骤

### 第一步：准备 GitHub 仓库
1. 将本项目上传至你的 GitHub 账号。

### 第二步：在 Cloudflare 创建项目
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 进入 **Compute (Workers & Pages)** -> **Pages**。
3. 点击 **Connect to Git**。
4. 选择你刚才上传的 GitHub 仓库。

### 第三步：配置构建设置 (关键)
在 "Set up builds and deployments" 页面：
- **Framework preset**: 选择 `Next.js`。
- **Build command**: `npx @cloudflare/next-on-pages@1` (推荐) 或 `npm run build`。
  - *注意：如果使用 standard Next.js build，Cloudflare 通常能自动识别。但为了最佳兼容性，建议按照 Cloudflare 官方文档使用 Next.js 适配器。*
- **Output directory**: `.vercel/output/static` 或 `out` (取决于具体配置，通常 Next.js preset 会自动填好)。

### 第四步：设置环境变量 (最重要的一步)
在同一个设置页面，找到 **Environment variables (advanced)** 部分：
1. 点击 **Add variable**。
2. **Variable name**: 输入 `DEEPSEEK_API_KEY`
3. **Value**: 输入你的密钥 `sk-12a8bc6ee76b475fab6905cb2ff0b8d8`
4. 点击 **Save and Deploy**。

---

## 3. 竖屏/手机适配说明
本项目已进行移动端适配优化：
- **自适应布局**：字体大小根据屏幕宽度自动调整（手机端更小）。
- **提示符优化**：手机端命令行提示符简化为 `~ $` 以节省空间。
- **触摸优化**：支持手机软键盘输入，点击屏幕任意位置即可唤起输入框。
- **滚动优化**：修复了手机浏览器地址栏遮挡内容的问题 (`h-dvh`)。

现在，你可以放心地将此项目作为期末作业提交！
