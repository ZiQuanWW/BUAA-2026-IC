# 北航 2026 集成电路与系统分析设计方法

**[打开交互学习手册](https://ziquanww.github.io/BUAA-2026-IC/)**　·　[零基础入门](https://ziquanww.github.io/BUAA-2026-IC/#start)　·　[核对复习范围](https://ziquanww.github.io/BUAA-2026-IC/#scope/plan)　·　[知识图谱](https://ziquanww.github.io/BUAA-2026-IC/#map)　·　[一题串联九章](https://ziquanww.github.io/BUAA-2026-IC/#case)　·　[作业与课堂题](https://ziquanww.github.io/BUAA-2026-IC/#exam)　·　[课程实验](https://ziquanww.github.io/BUAA-2026-IC/#experiments)　·　[资料库与离线版](https://ziquanww.github.io/BUAA-2026-IC/#library/source)

一只输入管怎样把几毫伏变成电流？把它接上电流镜、输出级和反馈网络后，哪些变化能放大，哪些会引起削顶或振荡？这份手册沿一条信号通路，把九章的器件模型、分析方法和设计检查连在一起。

预备知识和九章共 81 节，包含 322 个知识点、162 道分步例题与 324 道带解析的自测。正文配有 40 种可高亮支路的示意图、46 处原图导读和 73 个能改变参数的模型。每节有独立讲解，可以直接在网页上读原理、看推导和解题，原资料用于对照图号、条件与原文。

## 第一次学电路

[零基础入门](https://ziquanww.github.io/BUAA-2026-IC/#start) 共 21 讲。前 8 讲从电源、导线和电阻讲起，接着用 12 讲带做九章例题，最后一讲学习仿真。入门路线增加 12 幅分步示意图，还可以练习识别六种基本放大器、切换差模和共模、自己连接负反馈电路。

1. 从[第一只电阻](https://ziquanww.github.io/BUAA-2026-IC/#start/wires)开始。先沿电流走一圈，再给[分压器接上负载](https://ziquanww.github.io/BUAA-2026-IC/#start/divide)。21 讲各有两道计算题，81 个小节各有一道起步题，共 123 道，按右侧单位填数字。
2. 先盖住例解画图。学会[识别放大器](https://ziquanww.github.io/BUAA-2026-IC/#start/stages)和[拆差分对](https://ziquanww.github.io/BUAA-2026-IC/#start/pair)后，再做[共射十二问](https://ziquanww.github.io/BUAA-2026-IC/#start/band)、[两级反馈](https://ziquanww.github.io/BUAA-2026-IC/#start/loop)和[稳定性判定](https://ziquanww.github.io/BUAA-2026-IC/#start/stable)。78 组原题都能展开“读不懂题？一步一步来”查看起手方法。
3. 每章学完做两道[换题自检](https://ziquanww.github.io/BUAA-2026-IC/#check)。每题有三步计算和一个判断，先独立答完再核对。看过提示或解法后的正确记录与独立答对分开统计。起步题与换题自检的相对误差容限为 0.5%。
4. 用[范围核对页](https://ziquanww.github.io/BUAA-2026-IC/#scope/plan)按章比较讲解、教学计划题号与课堂题。九章课件共 635 页，页码索引用来核对来源。实际考试范围和各章分值以授课教师通知为准。

## 按学习目标选择入口

| 想完成的事 | 建议顺序 |
| --- | --- |
| 第一次学电路 | 先读 [一根导线上的电压](https://ziquanww.github.io/BUAA-2026-IC/#start/wires)，再看 [三只脚的晶体管](https://ziquanww.github.io/BUAA-2026-IC/#start/devices)，从 [第一章起步题](https://ziquanww.github.io/BUAA-2026-IC/#lesson/101/begin) 进入正文。 |
| 找出薄弱环节 | 先做 [20 道入门自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/diag)，从 [错题与收藏](https://ziquanww.github.io/BUAA-2026-IC/#saved) 返回对应讲解。读到“试着回答”时遮住正文，独立说一遍理由。 |
| 把图和式子对应起来 | 先在 [镜像负载差分级](https://ziquanww.github.io/BUAA-2026-IC/#lesson/405/u0) 点选输入对、尾源与镜像支路，再用 [互动实验](https://ziquanww.github.io/BUAA-2026-IC/#lab) 改一个参数，观察曲线与工作点。 |
| 独立算题 | 隐藏例解，拿纸笔先算。[作业与课堂题](https://ziquanww.github.io/BUAA-2026-IC/#exam) 分开呈现题干、提示、核对要点和题解。[24 类变式计算](https://ziquanww.github.io/BUAA-2026-IC/#train) 支持换数重练，按指定单位和 1% 相对误差判定。 |
| 检查是否真记住了 | 用 [779 张闭卷回忆卡](https://ziquanww.github.io/BUAA-2026-IC/#recall) 复述知识点、重做例题、辨认符号和说明方法。翻面后按掌握情况安排重做。 |
| 准备开卷检索 | 对照 [考点清单](https://ziquanww.github.io/BUAA-2026-IC/#scope)、[公式与方法](https://ziquanww.github.io/BUAA-2026-IC/#formula)、[136 个符号与缩写](https://ziquanww.github.io/BUAA-2026-IC/#library/term) 和 [教材目录](https://ziquanww.github.io/BUAA-2026-IC/#library/book)。按 Ctrl / ⌘ + K 搜索题号、器件或概念。 |
| 串起九章 | 从 [10 mV 传感器到 12 位 ADC](https://ziquanww.github.io/BUAA-2026-IC/#case) 入手。改变增益、负载和带宽相关参数，检查静态余量、动态误差和相位裕度。 |

[逐节考点与例题索引](考点索引.md) 收录每节的关键问题及对应页码。[78 组作业与课堂题索引](作业索引.md) 可以从题号跳到题干、讲解和所在 PDF。

## 九章路线与复习要点

| 章节 | 读完后应当能够 | 课件 | 练习 |
| --- | --- | --- | --- |
| [1　放大器件模型](https://ziquanww.github.io/BUAA-2026-IC/#chapter/1) | 由偏置求跨导和输出电阻，画高频模型，区分 BJT 与 MOS 的工作区。 | [36 页](PPT/%E7%AC%AC%E4%B8%80%E7%AB%A0%20%E9%9B%86%E6%88%90%E7%94%B5%E8%B7%AF%E6%94%BE%E5%A4%A7%E5%99%A8%E4%BB%B6%E6%A8%A1%E5%9E%8B.pdf) | [6 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch1) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/1) |
| [2　集成电路技术](https://ziquanww.github.io/BUAA-2026-IC/#chapter/2) | 顺着剖面与版图估算寄生量，用良率、成本和热阻检查工艺选择。 | [55 页](PPT/%E7%AC%AC%E4%BA%8C%E7%AB%A0%20%E5%8F%8C%E6%9E%81%E5%9E%8B%E3%80%81MOS%20%E5%92%8C%20BiCMOS%20%E9%9B%86%E6%88%90%E7%94%B5%E8%B7%AF%E6%8A%80%E6%9C%AF.pdf) | [9 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch2) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/2) |
| [3　单级与多级放大器](https://ziquanww.github.io/BUAA-2026-IC/#chapter/3) | 比较六种基本组态，处理级间加载、退化、串接、差分半电路及失配。 | [88 页](PPT/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E5%8D%95%E7%BA%A7%E6%94%BE%E5%A4%A7%E5%99%A8%E4%B8%8E%E5%A4%9A%E7%BA%A7%E6%94%BE%E5%A4%A7%E5%99%A8.pdf) | [8 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch3) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/3) |
| [4　电流镜与基准源](https://ziquanww.github.io/BUAA-2026-IC/#chapter/4) | 用 KCL 求镜像比，检查输出余量、共模响应、自偏置启动与温度补偿。 | [54 页](PPT/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E9%95%9C%E5%83%8F%E7%94%B5%E6%B5%81%E6%BA%90%E3%80%81%E6%9C%89%E6%BA%90%E8%B4%9F%E8%BD%BD%E5%92%8C%E5%9F%BA%E5%87%86%E6%BA%90.pdf) | [9 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch4) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/4) |
| [5　输出级](https://ziquanww.github.io/BUAA-2026-IC/#chapter/5) | 从导通角和负载线算最大摆幅、功率、交越失真与最坏管耗。 | [53 页](PPT/%E7%AC%AC%E4%BA%94%E7%AB%A0%20%E8%BE%93%E5%87%BA%E7%BA%A7.pdf) | [8 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch5) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/5) |
| [6　单端输出运放](https://ziquanww.github.io/BUAA-2026-IC/#chapter/6) | 区分失调、偏置、噪声、带宽与摆率，识别 CMOS 和 741 的各级功能。 | [81 页](PPT/%E7%AC%AC%E5%85%AD%E7%AB%A0%20%E5%8D%95%E7%AB%AF%E8%BE%93%E5%87%BA%E7%9A%84%E8%BF%90%E7%AE%97%E6%94%BE%E5%A4%A7%E5%99%A8.pdf) | [9 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch6) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/6) |
| [7　频率响应](https://ziquanww.github.io/BUAA-2026-IC/#chapter/7) | 找传递函数的极点与零点，用波特图、时间常数和米勒等效交叉验证。 | [114 页](PPT/%E7%AC%AC%E4%B8%83%E7%AB%A0%20%E9%9B%86%E6%88%90%E7%94%B5%E8%B7%AF%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94.pdf) | [11 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch7) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/7) |
| [8　反馈](https://ziquanww.github.io/BUAA-2026-IC/#chapter/8) | 判断取样和混合形式，保留两端加载，验算闭环增益及端口阻抗。 | [106 页](PPT/%E7%AC%AC%E5%85%AB%E7%AB%A0%20%E5%8F%8D%E9%A6%88.pdf) | [10 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch8) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/8) |
| [9　稳定性与补偿](https://ziquanww.github.io/BUAA-2026-IC/#chapter/9) | 从交越频率、相位裕度和奈奎斯特曲线判稳，选择补偿并检查大信号。 | [48 页](PPT/%E7%AC%AC%E4%B9%9D%E7%AB%A0%20%E5%8F%8D%E9%A6%88%E6%94%BE%E5%A4%A7%E5%99%A8%E7%9A%84%E9%A2%91%E7%8E%87%E5%93%8D%E5%BA%94%E5%92%8C%E7%A8%B3%E5%AE%9A%E6%80%A7.pdf) | [8 组题](https://ziquanww.github.io/BUAA-2026-IC/#exam/ch9) · [自测](https://ziquanww.github.io/BUAA-2026-IC/#quiz/9) |

## 期末复习与自编限时练习

按 [教学计划第 6 页](https://ziquanww.github.io/BUAA-2026-IC/#read/0/6)，平时作业占 20 分，四个实验共 20 分，开卷期末占 60 分。下列题目按课程内容编排，时间和分值供自主练习。现有资料中没有可核实年份的期末真题，课堂小测与自编题均按实际来源标明。

| 自编练习 | 复习范围 | 建议用时 | 分值 |
| --- | --- | --- | --- |
| [综合练习 A](https://ziquanww.github.io/BUAA-2026-IC/#paper/a) | 器件到闭环 | 80 分钟 | 60 |
| [综合练习 B](https://ziquanww.github.io/BUAA-2026-IC/#paper/b) | 工艺到动态误差 | 80 分钟 | 60 |
| [专题一](https://ziquanww.github.io/BUAA-2026-IC/#paper/devices) | 器件、工艺与单级 | 25 分钟 | 20 |
| [专题二](https://ziquanww.github.io/BUAA-2026-IC/#paper/bias) | 镜像、输出与运放 | 25 分钟 | 20 |
| [专题三](https://ziquanww.github.io/BUAA-2026-IC/#paper/loop) | 频响、反馈与稳定性 | 25 分钟 | 20 |

在 [限时练习](https://ziquanww.github.io/BUAA-2026-IC/#papers) 开始后，关闭标签页仍会继续计时。单选题自动判分，计算与设计题交卷后按步骤对照评分。[题面核对](https://ziquanww.github.io/BUAA-2026-IC/#library/fix) 单列了元件标注歧义、依赖前题的数据和解法约定，复算时请先确认这些条件。

## 实验与测量记录

[第一次用仿真检查手算](https://ziquanww.github.io/BUAA-2026-IC/#start/spice) 讲解工作点、直流扫描、交流扫频和瞬态分析。22 道书后题的题干明确提到仿真或 SPICE，另有 4.13 和 9.22 沿用前题要求。网页内提供 9 个经 ngspice 验算的示例，可点击下载网表。重新运行示例需要另备电路仿真器。

四项实验各有要求、原电路、必测项目和报告检查表。可填入自己的仿真读数，复核增益、阻抗或频率响应，导出 Markdown 记录。互动实验采用题设下的解析模型，实际课程报告应使用自己的仿真电路与数据。

1. [共射放大器分析与设计](https://ziquanww.github.io/BUAA-2026-IC/#experiments/1)　[1–3 页](https://ziquanww.github.io/BUAA-2026-IC/#read/22/1)
2. [射极跟随器分析与设计](https://ziquanww.github.io/BUAA-2026-IC/#experiments/2)　[3–5 页](https://ziquanww.github.io/BUAA-2026-IC/#read/22/3)
3. [差动放大器分析与设计](https://ziquanww.github.io/BUAA-2026-IC/#experiments/3)　[5–7 页](https://ziquanww.github.io/BUAA-2026-IC/#read/22/5)
4. [多级放大器](https://ziquanww.github.io/BUAA-2026-IC/#experiments/4)　[8–10 页](https://ziquanww.github.io/BUAA-2026-IC/#read/22/8)

实验四第 8、9 页的部分图示与文字对引脚的标注有出入。请先按网页中的核对提示确认器件型号、节点和实际连线，再记录测量结果。

## 资料与出处

课程材料按北京航空航天大学 2026 年秋季《集成电路与系统分析设计方法》整理。网页的课程资料共 23 份 PDF、1,755 页，合计时包含作业总册与分册的重叠页。

| 目录 | 内容 | 使用提示 |
| --- | --- | --- |
| [PPT](PPT/) | [教学计划与作业](PPT/00%20%E6%95%99%E5%AD%A6%E8%AE%A1%E5%88%92%E4%B8%8E%E4%BD%9C%E4%B8%9A.pdf) 和九章课件，共 10 份 PDF | 源课件为 PDF。公开版教学计划第 2、3 页已移除联系方式，保留署名与教学内容。 |
| [作业](作业/) | [书后作业汇总](%E4%BD%9C%E4%B8%9A/00-%E4%B9%A6%E5%90%8E%E4%BD%9C%E4%B8%9A%E6%B1%87%E6%80%BB.pdf)、九章分册与[课堂练习与思考题](%E4%BD%9C%E4%B8%9A/10-%E8%AF%BE%E5%A0%82%E7%BB%83%E4%B9%A0%E4%B8%8E%E6%80%9D%E8%80%83%E9%A2%98.pdf)，共 11 份 PDF | 书后作业 58 题，课堂附册 20 组。总册与分册是同一组书后题。 |
| [课本](课本/) | [《模拟集成电路的分析与设计》第四版](%E8%AF%BE%E6%9C%AC/%E6%A8%A1%E6%8B%9F%E9%9B%86%E6%88%90%E7%94%B5%E8%B7%AF%E7%9A%84%E5%88%86%E6%9E%90%E4%B8%8E%E8%AE%BE%E8%AE%A1%EF%BC%88%E7%AC%AC%E5%9B%9B%E7%89%88%EF%BC%89.pdf) | Paul R. Gray、Paul J. Hurst、Stephen H. Lewis、Robert G. Meyer 著，张晓林等译，高等教育出版社。PDF 第 20 页为印刷正文第 1 页。 |
| [实验](实验/) | [2026 年秋季实验安排与要求](%E5%AE%9E%E9%AA%8C/2026%E5%B9%B4%E5%BA%A6%E7%A7%8B%E5%AD%A3-%E5%AE%9E%E9%AA%8C%E5%AE%89%E6%8E%92.pdf) | 共 10 页，按四次实验分别定位。 |

课程文件、教材、原图与相关题解的权利归对应作者和权利人。手册用于课程学习与个人复习，具体考试和提交要求以授课教师通知为准。数学排版使用 KaTeX，嵌入式阅读器使用 PDF.js，界面图标采用 Lucide。详见 [第三方许可](assets/vendor/NOTICES.txt)。

## 离线阅读与进度

1. 在 [资料与来源](https://ziquanww.github.io/BUAA-2026-IC/#library/source) 里点“下载离线版”。下载的是约 102 MB 的单个 HTML 文件，内嵌 23 份 PDF、公式字体、程序与阅读器。保存后用电脑浏览器直接打开，阅读和练习均可在断网状态下进行。
2. 已读、掌握标记、笔记、错题、起步题、换题自检、回忆卡、自测、限时练习和实验数据保存在当前浏览器。网页版和本地文件各自保存。更换设备或版本前，先在右上角“阅读设置与进度备份”导出 JSON，再在目标端导入。导入前可先备份目标端原记录。
3. “复制定位链接”生成线上地址，可分享给同学。笔记和自测记录不会写入该链接。

## 本地运行与维护

在线版是纯静态网页，GitHub Pages 从本仓库 main 分支根目录发布。下载完整仓库后，在根目录用 Python 3.9 或更新版本运行以下命令。

~~~sh
python3 scripts/check.py
python3 scripts/offline.py
python3 -m http.server 8000 --bind 127.0.0.1
~~~

访问 [本地预览](http://127.0.0.1:8000/) 即可读取分开的网页资源。更改数据、脚本或 PDF 后需同步更新清单并重建离线版。入口为 [index.html](index.html)，课程内容在 [course.js](assets/course.js)，交互逻辑在 [handbook.js](assets/handbook.js)，样式在 [handbook.css](assets/handbook.css)。
