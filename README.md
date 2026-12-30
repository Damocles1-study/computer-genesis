# 计算机创世记

**[读上卷 · 一沙一世界](https://damocles1-study.github.io/computer-genesis/)** · [读下卷 · 第二次创世](https://damocles1-study.github.io/computer-genesis/second.html) · [拨动四位加法器](https://damocles1-study.github.io/computer-genesis/#fig-adder) · [下载双卷源码](https://github.com/Damocles1-study/computer-genesis/archive/refs/heads/main.zip)

一部能动手读的网页编年史。上卷从人怎样把规则写进机器讲起，下卷换了个问题，如果人写不出规则，机器能不能从例子里学？

[![四位加法器的开关与进位灯，七加一得到八](docs-preview/screen.jpg)](https://damocles1-study.github.io/computer-genesis/#fig-adder)

*把上排拨成 `0111`，下排拨成 `0000`，再点下排最右边的开关。加的是 1，底下却有四盏灯都变了。*

保持下排不变，把上排改成 `1111`。现在下面的四位全是 0。沿着小箭头看，结果里的 16 到了哪里？还可以翻到[图灵机](https://damocles1-study.github.io/computer-genesis/#fig-tm)，看最简单的一步如何重复成一段计算。

## 四个点，一条线

下卷的[感知机一章](https://damocles1-study.github.io/computer-genesis/second.html#d2)把异或的四种输入摆在平面上。让单层模型试一试，它每次总有至少一个点分错。换成两层，再看中间那条带子。

[![两个隐藏神经元划出两条边界，橙色落在中间](docs-preview/xor.jpg)](https://damocles1-study.github.io/computer-genesis/second.html#d2)

*第一个隐藏神经元做「或」，第二个做「与非」，最后取「与」。用的还是上卷里见过的逻辑。*

[![梯度下降从右侧走了三十步，轨迹留在曲线上](docs-preview/slope.jpg)](https://damocles1-study.github.io/computer-genesis/second.html#d4)

*[在「下山」里](https://damocles1-study.github.io/computer-genesis/second.html#d4)换一个起点或步长，再走 30 步。比较最后停在了哪一侧。*

[![把句尾改成因为它太宽了，观察不同词获得的注意力](docs-preview/attention.jpg)](https://damocles1-study.github.io/computer-genesis/second.html#d7)

*[「它」指什么](https://damocles1-study.github.io/computer-genesis/second.html#d7)？只改句尾，条形的长短跟着变动。这里用简化示例说明注意力，没有调用在线模型。*

## 本地阅读

解压后双击 `index.html` 或 `second.html`，两卷均为单文件 HTML。浏览器无法加载可选的 Google Fonts 时会使用后备字体。两卷也在[创世书房](https://damocles1-study.github.io/genesis-library/#his)中保留了入口。正文和装置有 Claude 协助，史实有错漏欢迎指出。

[浏览器回归](tests/browser.cjs)按位拨动实际开关，遍历 16 × 16 种输入，比较五盏灯与十进制读数，再切换异或和指代示例。先用 `python3 -m http.server 8080 --bind 127.0.0.1` 启动，再打开另一个终端。

在有 Node.js 和 Chrome 的独立测试副本中，可安装 `playwright` 复查交互。下面两条命令需要保持本地服务运行。

```sh
npm install --no-save --package-lock=false playwright
node tests/browser.cjs
```
