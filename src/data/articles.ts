export interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  summary?: string;
  contentSections: { title: string; text: string; code?: string }[];
  tags: string[];
}

const articlesData: Article[] = [
  {
    id: 1,
    title: "理解 JavaScript 闭包",
    date: "2026-04-20",
    author: "xh",
    summary: "闭包是JavaScript中最重要的概念之一，本文带你彻底理解闭包原理及应用。",
    contentSections: [
      { title: "什么是闭包？", text: "闭包是指有权访问另一个函数作用域中的变量的函数。创建闭包的常见方式是在一个函数内部创建另一个函数。" },
      { title: "实际应用场景", text: "闭包常用于模块化、数据私有化、函数柯里化等场景。例如，可以使用闭包创建私有变量：", code: `function createCounter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}` }
    ],
    tags: ["JavaScript", "前端"]
  },
  {
    id: 2,
    title: "CSS Grid 入门",
    date: "2026-04-15",
    author: "xh",
    summary: "Grid布局是现代CSS布局神器，本文带你掌握二维布局的核心。",
    contentSections: [
      { title: "什么是Grid布局？", text: "Grid 是二维布局系统，可同时处理行和列。通过将容器定义为网格，可以轻松地将子元素放置到任何你想要的位置。" }
    ],
    tags: ["CSS", "布局"]
  },
  {
    id: 3,
    title: "React入门基础",
    date: "2026-04-15",
    author: "xh",
    summary: "React入门布局是现代CSS布局神器，本文带你掌握二维布局的核心。",
    contentSections: [
      { title: "什么是Grid布局？", text: "Grid 是二维布局系统，可同时处理行和列。通过将容器定义为网格，可以轻松地将子元素放置到任何你想要的位置。" }
    ],
    tags: ["CSS", "布局"]
  },
  {
    id: 4,
    title: "TypeScript 类型系统入门",
    date: "2026-04-22",
    author: "xh",
    summary: "TS是JS的超集，本文带你掌握类型注解、接口、联合类型核心用法。",
    contentSections: [
      { title: "什么是TypeScript？", text: "TypeScript是微软推出的JavaScript静态类型语言，在编译期检查错误，解决JS弱类型问题。" },
      { title: "基础类型与接口", text: "掌握string/number/boolean基础类型，interface接口定义对象结构，让代码更健壮可维护。" }
    ],
    tags: ["TypeScript", "前端"]
  },
  {
    id: 5,
    title: "React Hooks 核心原理详解",
    date: "2026-04-22",
    author: "xh",
    summary: "告别class组件，一文吃透useState、useEffect钩子的使用与执行时机。",
    contentSections: [
      { title: "useState 状态管理", text: "函数组件中定义、修改响应式状态，是React组件最基础的钩子API。" },
      { title: "useEffect 副作用处理", text: "处理DOM操作、接口请求、定时器等副作用，理解依赖数组的执行逻辑。" }
    ],
    tags: ["React", "Hooks"]
  },
  {
    id: 6,
    title: "CSS Flex 弹性布局完全指南",
    date: "2026-04-21",
    author: "xh",
    summary: "前端最常用布局方案，一文掌握居中、均分、换行、对齐所有用法。",
    contentSections: [
      { title: "Flex 容器与项目", text: "设置display:flex开启弹性布局，区分父容器和子项目两个核心概念。" },
      { title: "常用对齐属性", text: "justify-content水平对齐、align-items垂直对齐，轻松实现元素居中布局。" }
    ],
    tags: ["CSS", "布局"]
  },
  {
    id: 7,
    title: "Vite 新一代前端构建工具",
    date: "2026-04-21",
    author: "xh",
    summary: "比Webpack更快的开发构建工具，一文读懂Vite原理与项目配置。",
    contentSections: [
      { title: "Vite 核心优势", text: "基于原生ES模块，冷启动秒开、热更新极速，大幅提升开发体验。" },
      { title: "Vite + React 项目搭建", text: "快速初始化React+TS项目，理解目录结构、插件配置、资源导入规则。" }
    ],
    tags: ["Vite", "工程化"]
  },
  {
    id: 8,
    title: "前端AJAX与Fetch网络请求",
    date: "2026-04-20",
    author: "xh",
    summary: "前端与后端交互核心技术，掌握Fetch、跨域CORS问题解决方案。",
    contentSections: [
      { title: "Fetch API 使用", text: "现代浏览器原生网络请求API，替代旧版XMLHttpRequest异步请求。" },
      { title: "跨域CORS问题解决", text: "理解同源策略，掌握后端代理、CORS配置两种跨域解决方案。" }
    ],
    tags: ["JavaScript", "网络"]
  },
  {
    id: 9,
    title: "Vue3 Composition API 入门",
    date: "2026-04-19",
    author: "xh",
    summary: "Vue3组合式API对比Vue2选项式，更灵活的代码组织与逻辑复用方案。",
    contentSections: [
      { title: "ref/reactive 响应式", text: "Vue3核心响应式API，定义基础类型和对象类型响应式数据。" },
      { title: "组合式逻辑复用", text: "将业务逻辑抽离复用，告别Vue2选项式代码臃肿问题。" }
    ],
    tags: ["Vue3", "前端"]
  },
  {
    id: 10,
    title: "SpringBoot 后端接口开发入门",
    date: "2026-04-18",
    author: "xh",
    summary: "快速开发RESTful接口，前后端分离项目后端核心技术。",
    contentSections: [
      { title: "SpringBoot 快速搭建", text: "自动配置简化Spring开发，无需繁琐XML配置，一键启动Web项目。" },
      { title: "开发GET/POST接口", text: "使用@RestController、@GetMapping注解开发接口，返回JSON数据给前端。" }
    ],
    tags: ["SpringBoot", "后端"]
  },
  {
    id: 11,
    title: "React 组件通信完全指南",
    date: "2026-04-25",
    author: "xh",
    summary: "父子组件、兄弟组件、跨级组件通信方式汇总，适合 React 开发者快速掌握。",
    contentSections: [
      { title: "Props 父子通信", text: "最基础的组件通信方式，父组件通过 Props 传递数据给子组件。" },
      { title: "emit / 自定义事件", text: "子组件通过回调函数向父组件发送消息，实现双向数据交互。" },
      { title: "Context 跨级通信", text: "使用 React Context 实现多层组件之间的数据共享，避免层层传递 Props。" }
    ],
    tags: ["React", "组件通信", "前端"]
  },
  {
    id: 12,
    title: "CSS 现代布局：Grid 布局详解",
    date: "2026-04-25",
    author: "xh",
    summary: "Grid 是目前最强大的 CSS 布局方式，本文带你快速掌握网格布局核心用法。",
    contentSections: [
      { title: "Grid 基本概念", text: "将页面划分为行和列，精确控制每一块区域的位置与大小。" },
      { title: "行列定义与间距", text: "使用 grid-template-columns、grid-template-rows 定义网格结构。" },
      { title: "合并单元格与居中", text: "轻松实现复杂布局，比 Flex 更适合整页、大屏、二维布局场景。" }
    ],
    tags: ["CSS", "Grid", "布局"]
  },
  {
    id: 13,
    title: "TypeScript 高级类型实战",
    date: "2026-04-24",
    author: "xh",
    summary: "泛型、联合类型、交叉类型、类型守卫，让你的 TS 代码更健壮、更优雅。",
    contentSections: [
      { title: "泛型 Generic", text: "让函数、组件支持多种类型，提高代码复用性与类型安全。" },
      { title: "联合与交叉类型", text: "灵活组合类型，满足复杂业务场景的类型定义需求。" },
      { title: "类型守卫与 narrowing", text: "精准缩小变量类型范围，让 TS 推断更智能、更可靠。" }
    ],
    tags: ["TypeScript", "高级类型", "前端"]
  }
];

export function getArticles(): Article[] {
  return articlesData;
}

export function getArticleById(id: number): Article | undefined {
  return articlesData.find(article => article.id === id);
}