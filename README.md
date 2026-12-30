# 计算机创世记

**[打开上卷](https://damocles1-study.github.io/computer-genesis/)** · [看进位](https://damocles1-study.github.io/computer-genesis/#fig-adder) · [下卷](https://damocles1-study.github.io/computer-genesis/second.html)

一部讲人类怎样造出计算机、又怎样造出 AI 的网页编年史，配有可以动手玩的可视化装置。

[![把两排开关拨成 0111 和 0001，观察进位如何从最低位一直传到最高位。](./docs-preview/screen.jpg)](https://damocles1-study.github.io/computer-genesis/#fig-adder)

*页面截图 · 把两排开关拨成 0111 和 0001，观察进位如何从最低位一直传到最高位。 点击图片进入页面。*

<details>
<summary>展开图解</summary>

[![四位开关加法器的逐位进位](./docs-preview/guide.svg)](https://damocles1-study.github.io/computer-genesis/#fig-adder)

</details>

## 加一，为什么四个灯都变了？

打开[四位加法器](https://damocles1-study.github.io/computer-genesis/#fig-adder)，从左到右把上排开关调成 `0111`，下排调成 `0000`。点一下下排最右边的开关，相当于给 7 加 1。沿着小箭头看，哪几位把进位传给了左边？

保持下排的 `0001`，把上排改成 `1111`。这次底下四位全是 0，结果却是 16。看看最左边的「最高进位」，试着解释为什么多出来的这一位不能丢。

- 上卷《计算机创世记》：从提花织机、差分机、开关和导线，一路讲到晶体管、CPU、互联网和今天撞上的墙。
- 下卷《第二次创世》：从 1943 年纸上的神经元到 Transformer 与 ChatGPT。

纯静态单文件 HTML，无框架、无构建步骤，只从 Google Fonts 加载字体。
正文由 Claude 协助写作，史实已尽量核对，如有错漏欢迎指出。
