# 山林棋社 · 斗兽棋

[打开棋盘，直接开玩](https://joeywang.github.io/doushouqi-web/)

中文浏览器小游戏，无需注册，无框架、无外部资源。默认红方先手，与本地电脑对战；选择「双人同屏」即可在同一台设备上轮流走棋。棋盘显示合法落点，支持悔棋及重开。刷新页面会开始新局。

## 离线运行
下载并解压源码后，用浏览器打开 `index.html` 即可。也可在项目目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000`。

## 开发
`engine.js` 实现走法、陷阱、胜负及两层搜索电脑对手；`app.js` 负责交互，`index.html` 提供界面与规则说明。运行 `node --test game.test.cjs`（Node.js 22）验证规则。GitHub Pages 从 main 分支根目录提供静态文件。
