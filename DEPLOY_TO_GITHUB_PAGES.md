# Next.js 静态站点部署到 GitHub Pages 教程

## 问题背景

将 Next.js 应用（使用 Tailwind CSS + shadcn/ui）部署到 GitHub Pages 时遇到以下问题：
- ❌ 页面没有 CSS 样式，只显示纯文本
- ❌ 所有静态资源（CSS、JS、字体）返回 404
- ❌ 链接无法正常跳转

## 根本原因分析

### 1. GitHub Pages 的子路径特性

GitHub Pages 默认将项目部署在子路径下：

```
https://username.github.io/repository-name/
```

而不是根路径：

```
https://username.github.io/
```

这导致 Next.js 生成的资源路径（如 `/_next/static/...`）无法正确访问。

### 2. Jekyll 处理下划线目录

GitHub Pages 默认使用 Jekyll 静态站点生成器，Jekyll 会特殊处理以 `_` 开头的目录（如 `_next`），将这些目录视为特殊目录并忽略，不会部署。

## 解决方案

### 配置文件：next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',              // 静态导出
  basePath: '/semantic-toolkit-prototype',  // GitHub Pages 子路径
  assetPrefix: '/semantic-toolkit-prototype', // 资源前缀
  images: {
    unoptimized: true,  // 静态导出需要禁用图片优化
  },
};

export default nextConfig;
```

**关键配置说明：**

| 配置项 | 说明 | 示例值 |
|--------|------|---------|
| `output: 'export'` | 启用静态导出模式 | 必须设置 |
| `basePath` | 应用的基础路径 | `/仓库名` |
| `assetPrefix` | 静态资源路径前缀 | 与 basePath 相同 |
| `images.unoptimized: true` | 禁用图片优化 | 静态导出必须 |

### 部署脚本：package.json

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "deploy": "gh-pages -d out --dotfiles"
  }
}
```

**重要：** 使用 `--dotfiles` 参数，确保 `.nojekyll` 文件被包含在部署中。

### 创建 .nojekyll 文件

在静态导出目录创建 `.nojekyll` 文件：

```bash
# 构建后会自动创建
touch out/.nojekyll
```

或者在构建脚本中自动创建：

```json
{
  "scripts": {
    "build": "next build && touch out/.nojekyll"
  }
}
```

## 完整部署步骤

### 1. 安装依赖

```bash
npm install gh-pages --save-dev
```

### 2. 配置 Next.js

编辑 `next.config.ts`：

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/你的仓库名',
  assetPrefix: '/你的仓库名',
  images: {
    unoptimized: true,
  },
};
```

### 3. 添加部署脚本

编辑 `package.json`：

```json
{
  "scripts": {
    "deploy": "gh-pages -d out --dotfiles"
  }
}
```

### 4. 构建静态文件

```bash
npm run build
```

构建完成后，`out/` 目录包含：
- `index.html` - 首页
- `tools/*.html` - 各工具页面
- `_next/static/` - CSS、JS、字体等静态资源

### 5. 创建 .nojekyll 文件

```bash
touch out/.nojekyll
```

### 6. 部署到 GitHub

```bash
npm run deploy
```

### 7. 配置 GitHub Pages

1. 打开 GitHub 仓库
2. 进入 **Settings** → **Pages**
3. 在 **Source** 中选择：
   - **Source**: Deploy from a branch
   - **Branch**: gh-pages
4. 点击 Save

等待部署完成（通常 1-3 分钟），访问：

```
https://你的用户名.github.io/仓库名/
```

## 常见问题排查

### 问题 1：页面显示但没有样式

**原因：** `.nojekyll` 文件未部署

**解决：**
```bash
# 确认文件存在
ls out/.nojekyll

# 使用 --dotfiles 参数部署
gh-pages -d out --dotfiles
```

### 问题 2：资源返回 404

**原因：** basePath 或 assetPrefix 配置错误

**解决：**
```typescript
// 确认仓库名正确
basePath: '/正确的仓库名',
assetPrefix: '/正确的仓库名',
```

### 问题 3：链接点击后 404

**原因：** 链接使用相对路径但 basePath 未生效

**解决：** 重新构建并部署

```bash
rm -rf out
npm run build
npm run deploy
```

### 问题 4：页面空白或加载失败

**原因：** JavaScript 加载失败

**检查步骤：**
1. 打开浏览器开发者工具（F12）
2. 查看 Console 标签页
3. 检查是否有 404 错误

**解决：** 确认所有 JS 文件已正确部署

## 技术栈特定注意事项

### Tailwind CSS

✅ **无特殊配置** - Tailwind CSS 可以正常静态导出

### shadcn/ui

✅ **无特殊配置** - 组件会在构建时正常处理

### Recharts

✅ **无特殊配置** - 图表库在客户端正常工作

### 动态导入

❌ **不支持** - 静态导出下不能使用动态路由（如 `[id].js`）

如果需要动态路由，必须预生成所有路径：

```typescript
export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    // ... 所有可能的 ID
  ];
}
```

## 不支持的功能

静态导出模式下，以下功能**不可用**：

| 功能 | 说明 |
|------|------|
| `getServerSideProps` | 需要服务器端渲染 |
| `getInitialProps` | 需要服务器端渲染 |
| API Routes (`/api/*`) | 需要服务器 |
| Middleware | 需要服务器 |
| 图片优化 | 已通过 `unoptimized: true` 禁用 |
| 字体优化 | 已自动处理 |

## 推荐替代方案

如果你的项目需要以下功能：

- 用户登录/认证
- API 调用
- 数据库连接
- 实时更新

**建议使用 Vercel**：

1. 连接 GitHub 账户
2. 导入仓库
3. 自动部署（零配置）

Vercel 完全支持 Next.js 的所有功能。

## 完整示例

### next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/semantic-toolkit-prototype',
  assetPrefix: '/semantic-toolkit-prototype',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

### package.json

```json
{
  "name": "semantic-toolkit",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build && touch out/.nojekyll",
    "start": "next start",
    "lint": "eslint",
    "deploy": "gh-pages -d out --dotfiles"
  },
  "dependencies": {
    "next": "16.1.6",
    "react": "19.2.3",
    "react-dom": "19.2.3"
  },
  "devDependencies": {
    "gh-pages": "^6.3.0"
  }
}
```

### 一键部署

```bash
# 开发
npm run dev

# 构建并部署
npm run build && npm run deploy
```

## 验证部署

部署完成后，访问以下 URL 验证：

```bash
# 首页
curl -I https://你的用户名.github.io/仓库名/

# CSS 文件
curl -I https://你的用户名.github.io/仓库名/_next/static/chunks/*.css

# JS 文件
curl -I https://你的用户名.github.io/仓库名/_next/static/chunks/*.js
```

## 总结

1. **配置 basePath 和 assetPrefix** - 匹配 GitHub Pages 的子路径
2. **添加 .nojekyll 文件** - 禁用 Jekyll 处理
3. **使用 --dotfiles 参数** - 确保 .nojekyll 被部署
4. **禁用图片优化** - 静态导出的必要配置

遵循以上步骤，Next.js 应用可以完美部署到 GitHub Pages！
