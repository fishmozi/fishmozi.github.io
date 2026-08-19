# 个人博客模板

黑白极简风格的静态博客模板，基于 Jekyll，专为托管在 GitHub Pages 设计。免费、无需服务器、写 Markdown 就能发布文章。

## 效果预览

- 报头式首页，文章列表带有编辑排版感的日期标记
- 支持深色/浅色模式切换（自动跟随系统，也可手动切换，记住偏好）
- 响应式布局，手机上体验也做了适配
- 自带归档页、关于页、RSS 订阅

## 快速开始

### 第一步：托管到 GitHub Pages

1. 在 GitHub 新建一个仓库，命名为 `你的用户名.github.io`（比如用户名是 `zhangsan`，仓库名就是 `zhangsan.github.io`）
2. 把这个模板的所有文件上传/推送到这个仓库
3. 打开仓库的 **Settings → Pages**，Source 选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`
4. 等 1-2 分钟，访问 `https://你的用户名.github.io` 就能看到博客了

如果不想用 `用户名.github.io` 这种主域名形式，也可以用任意仓库名，博客地址会是 `https://你的用户名.github.io/仓库名/`，这种情况下需要把 `_config.yml` 里的 `baseurl` 改成 `/仓库名`。

### 第二步：改成你自己的信息

打开 `_config.yml`，把这几项改成你自己的：

```yaml
title: 你的博客名称
description: 一句话描述
author: 你的名字
email: your-email@example.com
url: "https://你的用户名.github.io"
github_username: 你的GitHub用户名
```

打开 `about.md`，把"关于"页面的内容换成你自己的介绍。

### 第三步：写文章

在 `_posts/` 目录下新建文件，命名格式是 `年-月-日-标题.md`，例如：

```
_posts/2026-08-20-my-first-post.md
```

文件内容格式：

```markdown
---
title: "文章标题"
tags: [标签1, 标签2]
---

正文内容，支持 Markdown 语法。
```

保存后推送到 GitHub，1-2 分钟后网站会自动更新，不需要做任何额外操作。

模板自带了两篇示例文章（`_posts/` 目录下），可以直接删掉。

## 本地预览（可选）

如果想在发布前先在自己电脑上看效果，需要装 Ruby 和 Jekyll：

```bash
# 安装依赖（只需要执行一次）
bundle install

# 启动本地预览服务器
bundle exec jekyll serve

# 然后打开浏览器访问 http://localhost:4000
```

如果不想折腾本地环境，直接跳过这步，每次改动推送到 GitHub 后线上会自动更新，用这种方式来看效果也可以。

## 目录结构说明

```
.
├── _config.yml       ← 博客的基本设置（标题、作者等）
├── _posts/           ← 所有文章放在这里
├── _layouts/          ← 页面模板，一般不用改
├── assets/css/main.css   ← 所有样式都在这一个文件里
├── index.html         ← 首页
├── archive.html       ← 归档页
└── about.md            ← 关于页
```

## 常见问题

**网站没有更新？**
GitHub Pages 部署一般需要 1-3 分钟，可以在仓库的 Actions 标签页看部署进度。

**想换字体或颜色？**
打开 `assets/css/main.css`，最上面 `:root` 里的变量控制了整个网站的颜色和字体，改这里就行，不用逐个页面改。

**想加评论功能？**
可以接入 [Giscus](https://giscus.app/zh-CN)（基于 GitHub Discussions，免费），或者 [Utterances](https://utteranc.es/)。

## License

随意使用、修改、分发。
