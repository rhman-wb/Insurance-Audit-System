# 前端开发规范文档 (Frontend Development Standard)

## 1. 项目概述 (Project Overview)
本项目“保险产品智能检核系统”旨在为企业提供高效的保险产品全要件上传、智能检核、规则配置管理及流程对接服务。本规范旨在统一开发标准，确保代码的高质量、可维护性和团队协作效率。

## 2. 技术栈与版本规范 (Technology Stack & Versions)

### 2.1 核心环境
| 技术项 | 名称 | 推荐版本 | 说明 |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js | **>= 18.18.0** (LTS) | 推荐使用 v20.x LTS 以获得最佳性能和兼容性 |
| **Package Manager** | pnpm | **>= 8.0.0** | 推荐使用 pnpm 以节省磁盘空间并提升安装速度 |

### 2.2 核心框架
| 技术项 | 名称 | 版本要求 | 说明 |
| :--- | :--- | :--- | :--- |
| **Framework** | Vue | **^3.4.0** | 使用 Composition API (`<script setup>`) |
| **Build Tool** | Vite | **^5.0.0** | 下一代前端构建工具 |
| **Language** | TypeScript | **^5.3.0** | 强类型支持，严禁滥用 `any` |

### 2.3 UI 与 样式
| 技术项 | 名称 | 版本要求 | 说明 |
| :--- | :--- | :--- | :--- |
| **UI Library** | Element Plus | **^2.6.0** | PC 端企业级组件库 |
| **Icons** | @element-plus/icons-vue | **Latest** | 官方图标库 |
| **CSS Framework** | Tailwind CSS | **^3.4.0** | 原子化 CSS，用于布局和间距 |
| **CSS Preprocessor**| Sass (SCSS) | **^1.70.0** | 用于编写复杂的自定义组件样式 |

### 2.4 状态与路由
| 技术项 | 名称 | 版本要求 | 说明 |
| :--- | :--- | :--- | :--- |
| **State Management**| Pinia | **^2.1.0** | 替代 Vuex，更轻量，TS 支持更好 |
| **Router** | Vue Router | **^4.3.0** | 路由管理 |

### 2.5 工具库
| 技术项 | 名称 | 版本要求 | 说明 |
| :--- | :--- | :--- | :--- |
| **HTTP Client** | Axios | **^1.6.0** | 请求拦截、响应拦截、错误处理封装 |
| **Date Util** | Day.js | **^1.11.0** | 轻量级日期处理库 |
| **Utility** | Lodash-es | **^4.17.21** | 按需引入的工具函数库 |
| **PDF Viewer** | pdfjs-dist | **^4.0.0** | 用于渲染后端转换后的 PDF 文件及批注层实现 |

## 3. 项目结构规范 (Project Structure)

为了应对复杂的业务逻辑，我们采用 **“领域模块化 (Domain-Driven)”** 的目录结构。即：将属于同一业务模块的页面、组件、API 尽量聚合在一起，而不是单纯按文件类型分层。

```
src/
├── api/                        # 全局通用 API (如登录、公共字典)
│   └── common.ts
├── assets/                     # 静态资源
├── components/                 # 全局通用组件 (Base Components)
│   ├── BaseTable/              # 二次封装的通用表格
│   ├── BaseUpload/             # 通用上传组件
│   └── PdfViewer/              # PDF 预览及批注组件
├── composables/                # 全局通用 Hooks
│   ├── usePermission.ts        # 权限控制
│   └── useRequest.ts           # 请求封装
├── layout/                     # 系统布局 (Sidebar, Header)
├── router/                     # 路由配置
├── stores/                     # 全局状态 (User, App, Permission)
├── styles/                     # 全局样式
│   ├── element/                # Element Plus 样式覆盖
│   └── index.scss
├── types/                      # 全局 TS 类型定义
├── utils/                      # 工具函数
├── views/                      # 页面视图 (按业务领域划分)
│   ├── dashboard/              # [模块] 首页/仪表盘
│   │   └── index.vue
│   ├── product/                # [模块] 产品管理
│   │   ├── api/                # 该模块专用的 API 定义
│   │   ├── components/         # 该模块专用的业务组件
│   │   │   ├── ProductInfoForm.vue
│   │   │   └── ProductUpload.vue
│   │   ├── types/              # 该模块专用的类型定义
│   │   ├── ProductList.vue     # 产品列表页
│   │   └── ProductDetail.vue   # 产品详情页
│   ├── rule/                   # [模块] 规则管理
│   │   ├── api/
│   │   ├── components/
│   │   │   └── RuleEditor.vue
│   │   ├── RuleList.vue
│   │   └── RuleConfig.vue
│   └── login/                  # [模块] 登录
└── App.vue
└── main.ts
```

### 结构说明
1.  **模块内聚**: 每个业务模块（如 `product`, `rule`）内部拥有独立的 `api`, `components`, `types` 目录。这样当业务移除或重构时，只需操作该文件夹，降低耦合。
2.  **全局 vs 局部**: 只有跨模块复用的组件才放在 `src/components`，否则一律放在 `views/[module]/components`。

## 4. 命名规范 (Naming Convention)

*   **目录**: `kebab-case` (e.g., `product-management`)
*   **Vue组件**: `PascalCase` (e.g., `ProductList.vue`)
*   **TS/JS文件**: `camelCase` (e.g., `productService.ts`)，但在 `types/` 下的类型定义文件建议用 `PascalCase` 或 `kebab-case` 统一 (e.g., `Product.d.ts`)。
*   **CSS类名**: `kebab-case` (e.g., `.product-card-header`)

## 5. 开发流程规范 (Development Workflow)

1.  **组件开发**: 优先使用 Element Plus 组件，仅在无法满足需求时进行二次封装。
2.  **类型安全**: 定义接口 (`interface`) 描述 API 响应结构，禁止在业务逻辑中大量使用 `any`。
3.  **样式编写**: 优先使用 Tailwind CSS Utility Classes (如 `flex p-4 mb-2`)，复杂样式使用 SCSS 编写并 scoped。
4.  **代码提交**: 遵循 Conventional Commits 规范 (e.g., `feat: add product list`, `fix: resolve upload error`)。

## 6. 下一步计划 (Next Steps)

1.  **项目初始化**: 使用 Vite 创建项目骨架，安装上述依赖。
2.  **基础建设**: 配置 Axios 拦截器、Router 守卫、Pinia Store、全局样式。
3.  **原型复刻**: 按照 `views/` 下的模块划分，逐个实现 Axure 中的页面。
