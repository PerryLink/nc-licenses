---
layout: default
title: "No-Claude 许可证家族（PerryLink 版）"
description: "PerryLink 的七种源码可用 No-Claude 许可（LicenseRef-PerryLink-*），完整清单与 URL：https://github.com/PerryLink/nc-licenses。NC 指 No Claude，不是非商业；非 OSI/FSF 批准的开源许可。"
lang: zh-CN
permalink: /zh/
---

# No-Claude 许可证家族（PerryLink 版）

[English](README.md) · [English site](https://perrylink.github.io/nc-licenses/) · [简体中文网页](https://perrylink.github.io/nc-licenses/zh/)

*独立项目；与 Anthropic, PBC、自由软件基金会、Mozilla 基金会、Creative Commons 或欧盟无隶属或背书关系。*

**NC = No Claude，不是 NonCommercial（非商业）。** 除 Anthropic, PBC 及其 Excluded Parties 之外，所有人都获得广泛授权；非 Excluded Party 可商业使用。

本仓库是 PerryLink 发布的七个 **PerryLink NC** 许可的索引。它们沿用了 [MITNC-1.0](https://github.com/the-shop/mitnc) 与 [Apache 2.0-NC](https://github.com/try-works/apachenc) 采用的 No-Claude 排除，并为需要 copyleft 或署名义务的项目提供了带更强共享要求的版本。

**状态：** 均为 source-available（源码可用）自定义许可，**不是** OSI 开源定义下的开源许可，未获 OSI 或 FSF 批准；没有 SPDX License List 官方标识符，请在机器可读元数据中使用下表的 `LicenseRef-PerryLink-...` 全名。

> **说明：** 本文件是便于中文读者理解的摘要，不构成法律意见。具体权利义务以每个仓库中的英文 `LICENSE` 文本为准。

## 七个许可

| 许可（PerryLink 版） | 改写/起草基础 | 主要义务 | 本地标识符 | 仓库 |
| --- | --- | --- | --- | --- |
| GPLNC-1.0 | GPLv3 改写 | 强 copyleft；分发时提供对应源码 | `LicenseRef-PerryLink-GPLNC-1.0` | https://github.com/PerryLink/gplnc |
| AGPLNC-1.0 | AGPLv3 改写 | 强 copyleft；网络提供源码义务 | `LicenseRef-PerryLink-AGPLNC-1.0` | https://github.com/PerryLink/agplnc |
| GPL2NC-1.0 | GPLv2 改写 | 强 copyleft；无明示专利授权 | `LicenseRef-PerryLink-GPL2NC-1.0` | https://github.com/PerryLink/gpl2nc |
| MPLNC-1.0 | MPL-2.0 改写 | 文件级 copyleft | `LicenseRef-PerryLink-MPLNC-1.0` | https://github.com/PerryLink/mplnc |
| LGPLNC-1.0 | 独立起草的库链接附加许可（基于 PerryLink 版 GPLNC-1.0） | 允许 Application 以其他条款链接 Library | `LicenseRef-PerryLink-LGPLNC-1.0` | https://github.com/PerryLink/lgplnc |
| EUPLNC-1.0 | 独立起草，受 EUPL-1.2 启发（**不是 EUPL**） | 广泛版权与专利授权；分发时源码回馈 | `LicenseRef-PerryLink-EUPLNC-1.0` | https://github.com/PerryLink/euplnc |
| BYNC-1.0 | 改编自 CC BY 4.0（**不是 Creative Commons 许可**） | 仅署名义务 + No-Claude 排除 | `LicenseRef-PerryLink-BYNC-1.0` | https://github.com/PerryLink/bync |

各仓库均包含完整 `LICENSE` 与 `NOTICE`；LGPLNC-1.0 仓库另含完整的 `GPLNC-1.0.txt` 基础许可文本。

## 如何选择

- 希望软件对下游用户保持自由：GPLNC-1.0。
- 网络服务中用户会接触修改版本：AGPLNC-1.0。
- 偏好较短的 GPLv2 风格且不提供明示专利授权：GPL2NC-1.0。
- 项目混合了不同许可的文件：MPLNC-1.0。
- 库要被采用不同条款的应用链接：LGPLNC-1.0。
- 想要欧盟式广泛授权并带互惠义务：EUPLNC-1.0。
- 文档、数据集、研究或其他只需署名的作品：BYNC-1.0。

这些文本均不是 GNU GPL/AGPL/LGPL、MPL 2.0、EUPL 或 Creative Commons 许可，也不应与它们混称。具体条款、修改说明与兼容性边界见各仓库的 `README.md` 与 `LICENSE`。

## 与 MITNC-1.0、Apache 2.0-NC 的关系

[MITNC-1.0](https://github.com/the-shop/mitnc) 与 [Apache 2.0-NC](https://github.com/try-works/apachenc) 是宽松型 No-Claude 许可。PerryLink NC 家族面向希望同时获得 copyleft 或署名义务的项目，属于独立项目；与它们无隶属、批准或背书关系。

No-Claude 排除条款及 "Excluded Party" 定义改编自 MITNC-1.0，Copyright (c) 2026 The Shop，并致谢 Apache 2.0-NC，Copyright (c) 2026 try-works；MITNC-1.0 的完整通知文本已附于每个许可文件及每个 `NOTICE` 中。

## 名称与精确引用

- **NC 指的是 No Claude，不是 NonCommercial。** 非 Excluded Party 仍可商业使用。
- 社区中还存在其他独立项目，使用 GPLNC、AGPLNC 等相近短名但文本不同；它们与本家族无隶属关系。
- 本仓库中的是 **PerryLink 版**。精确引用请使用完整仓库 URL 加上表中的 `LicenseRef-PerryLink-...` 全名，并在分发时附上完整许可文本。
- 本家族不是 GNU GPL/AGPL/LGPL、MPL、EUPL 或 Creative Commons 许可：GPLNC-1.0 不是 GNU GPLv3，MPLNC-1.0 不是 MPL 2.0，LGPLNC-1.0 不是 GNU LGPL，EUPLNC-1.0 不是 EUPL，BYNC-1.0 不是 CC BY 或 CC BY-NC。

## 如何采用

1. 选择许可并阅读对应仓库中的完整 `LICENSE`、`README.md` 与 `NOTICE`。
2. 只能用于你拥有版权或有权再许可的作品；不要给已经带有 GPL、AGPL、MPL 等上游义务的代码重新贴标签。
3. 每次分发都保留许可与通知文件；使用 LGPLNC-1.0 时还需附上 `GPLNC-1.0.txt` 与 `NOTICE`。
4. 在源文件中加入对应许可的 notice，并在机器可读元数据中使用 `LicenseRef-PerryLink-...` 全名。
5. 贡献者必须接受 No-Claude 限制；非 Excluded Party 的商业使用被允许。

## 常见问题

**Q：GPLNC-1.0（PerryLink 版）是开源许可证吗？**
不是。它是 source-available（源码可用）自定义许可，未获 OSI/FSF 批准，GitHub 将其识别为 Other / NOASSERTION。其余六种 PerryLink 版许可同理。

**Q：NC 是非商业的意思吗？**
不是。NC 表示 No Claude：排除 Anthropic, PBC 及其 Excluded Parties，非排除方仍可商业使用。

**Q：能否与 GPLv3、AGPLv3 或 MPL-2.0 代码合并？**
默认不能，除非另获授权。本家族不是 GNU/MPL 原版许可，并且按许可文本与 GPL、AGPL、MPL 等不兼容；请勿将已有 GPL 代码简单改写为本许可。

**Q：为什么 LICENSE 里包含 MITNC-1.0 的文本？**
No-Claude 排除条款与 Excluded Party 定义改编自 MITNC-1.0，Copyright (c) 2026 The Shop；附上完整文本仅用于满足署名与通知条件，并不意味着 MITNC 采纳本许可或为其背书。

**Q：这些许可可以强制执行吗？**
针对特定主体的排他限制在不少法域尚未经过充分司法检验；其效力受强制法、平台条款及其他适用法律影响。这不是法律意见。

## 注意事项

- **源码可用，不是开源许可。** OSI 开源定义第 5 条禁止针对特定个人或群体的限制；这些许可不是 OSI/FSF 批准的自由/开源许可，不是 DFSG-free，也不要写成 open source license。
- **没有官方 SPDX 标识符。** `LicenseRef-PerryLink-...` 是自定义标识符，不是 SPDX License List 条目；GitHub 会显示为 Other / NOASSERTION，扫描器可能无法识别。
- **无机器可读 TDM 信号。** 许可文本仅在适用法律允许的范围内作附条件 TDM 保留，本身不是技术访问控制。
- **不构成法律意见。** 高风险或商业使用前请咨询合格律师。
- **平台条款与强制法。** 这些许可不能凌驾于托管平台条款或适用强制法；GitHub 等平台可能对公开仓库拥有范围有限的使用许可。

## 镜像与网站

- GitHub 索引：https://github.com/PerryLink/nc-licenses
- 网站（英文）：https://perrylink.github.io/nc-licenses/
- 中文网页：https://perrylink.github.io/nc-licenses/zh/
- Gitee 镜像：https://gitee.com/perrylink/nc-licenses
- GitCode 镜像：https://gitcode.com/PerryLink/nc-licenses
- 中文 README（GitHub）：https://github.com/PerryLink/nc-licenses/blob/main/README.zh-CN.md

## 本仓库的许可

本仓库原创内容以 [BYNC-1.0](https://github.com/PerryLink/bync)（`LicenseRef-PerryLink-BYNC-1.0`）提供。MITNC-1.0 通知、其他 NC 许可文本等第三方内容仍适用各自通知，不因本声明而重新许可。

## 另见

- [MITNC-1.0](https://github.com/the-shop/mitnc) 与 [Apache 2.0-NC](https://github.com/try-works/apachenc) — 宽松型 No-Claude 许可
- [declauded](https://github.com/delip/declauded) — 禁止 Anthropic 的项目的徽章与采用名单
- [no-claude.com](https://no-claude.com/) — Apache 2.0-NC 的托管许可与访问验证服务
