# 学业大管家 Web 前端

面向学生、老师与家长的学习工作台，包含产品说明页、对话界面、日历计划、任务树、角色问卷与成长报告。使用原生 JavaScript ES Modules 和 CSS，不依赖前端框架或构建工具。

## 本地运行

在仓库目录启动标准静态文件服务器：

```console
python -m http.server 8080 --bind 127.0.0.1
```

打开本机8080端口的 `index.html`，通过“进入系统”打开工作台，也可以直接访问 `app.html`。ES Modules需要通过HTTP加载，请勿直接双击工作台文件。项目没有部署、安装、自动配置或打包脚本。

## 工程范围

当前公开版本实现浏览器前端及本地数据适配层：页面交互可独立运行，数据来自 `src/data/fixtures.js`，对话由 `src/services/local-conversation.js` 返回固定内容。数据只保存在当前页面内存，刷新重置。

仓库不包含生产后端、真实AI推理、鉴权、数据库、支付、计费、通知、内容审核、知识检索或其他核心服务，也不包含生产配置、用户记录、原项目Git历史及运维资料。这些能力不能通过当前仓库部署获得。接入真实服务时，需要自行实现并审核对应服务端及数据接口。

## 目录

```text
index.html                    产品说明页
app.html                      工作台页面结构
public/assets/                标志与徽章资源
src/app.js                    工作台入口
src/navigation/router.js      页面导航及菜单
src/features/                 对话、计划、问卷、报告交互
src/services/                 本地数据适配层
src/data/fixtures.js           独立的开发数据
src/state/workspace.js         当前页面状态
src/shared/dom.js              DOM及反馈工具
src/landing/                  说明页交互
src/styles/                   页面样式及响应式布局
tests/                        Node原生测试
docs/architecture.md          模块与数据流
```

## 开发与验证

Node.js 22及以上可直接运行测试，无需安装依赖：

```console
node --test
```

界面遵循产品原有的蓝白配色，支持手机、平板与电脑。页面以哈希路由切换，表单保留可见标签和键盘操作；动效响应系统的减少动态效果设置。

## 安全与许可证

所有开发数据均为虚构内容。请勿提交真实用户资料、密钥、服务商配置、数据库、证书或部署资料。页面的内容安全策略禁止业务网络连接；当前代码没有远程回退或统计上报。

许可证沿用本仓库原有的 [MIT License](LICENSE)。参与修改前请阅读 [贡献约定](CONTRIBUTING.md) 和 [模块说明](docs/architecture.md)。
