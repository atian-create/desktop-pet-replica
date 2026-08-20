# 阿甜的桌面一人公司

简体中文 · [English](README_EN.md)

四个 AI 小员工常驻桌面、偶尔做一点小事的可交互桌宠。

![阿甜的桌面一人公司运行画面](docs/screenshots/desktop-company.png)

启动后，他们会：

- 随机整理一下窗口或卡片；
- 提醒喝水和休息；
- 给刚完成的小事盖章；
- 点击某个员工，让指定角色立即行动；
- 只有主动点击“今日收摊”，才播放完整收摊动画。

不会读取、移动或删除任何真实文件。

## 立即试玩

```bash
npm install
npm run demo
```

打开后小员工会自动入场并常驻。按空格键或点击“让他们忙一下”，可以立刻触发一次随机小动作。

主动点击“今日收摊”后，完整动画约 7 秒：

1. 关窗、整理文件；
2. 收起当天工作；
3. 打印完成认证卡；
4. 举牌“老板，该下班了”；
5. 桌面进入“今晚已收摊”状态。

常驻模式下，非角色和按钮区域允许鼠标穿透，不影响操作下面的应用。

## 浏览器预览

不启动桌面程序也可以查看：

```bash
python3 -m http.server 4173
```

然后打开：

`http://127.0.0.1:4173/company.html`

## 复制给 Agent

```text
请帮我克隆 https://github.com/atian-create/desktop-pet-replica，阅读 README，安装依赖并启动演示版。不要读取或修改我的真实文件。
```

## 打包

macOS：

```bash
npm run pack:mac
```

Windows：

```bash
npm run pack:win
```

## 项目结构

- `company-main.js`：透明、无边框、始终置顶的桌面窗口。
- `company.html`：完整桌面舞台。
- `company.css`：角色进场、关窗、搬文件、打印完成卡和收摊动画。
- `company.js`：约 9 秒的剧情状态机和重播控制。
- `assets/staff-*.png`：AI 生成并完成透明背景处理的四个原创角色。
- `assets/concept-桌面一人公司.png`：完整视觉概念稿。

## 隐私

项目不会读取、移动或删除任何真实文件。画面中的文件名与任务都是演示内容。

## License

[MIT](LICENSE)
