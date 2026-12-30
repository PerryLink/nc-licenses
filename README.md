# No-Claude Copyleft & Attribution Licenses - PerryLink NC License Family

*Independent project; not affiliated with Anthropic, PBC, the Free Software Foundation, Mozilla Foundation, Creative Commons, or the European Union.*

**Every licensee is barred from submitting the work to, storing it with, or processing it using Claude, Claude Code, any Anthropic product or service, or any other Excluded Party's model, product, or service, even if training or retention is disabled. Use of those tools for works unrelated to this work is not restricted. Statutory exceptions in some jurisdictions may limit this condition; see [legal notes](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md). No Excluded Party is a licensee.**

 [English page](https://perrylink.github.io/nc-licenses/) · [中文网页](https://perrylink.github.io/nc-licenses/zh/) · [Known adopters](https://perrylink.github.io/nc-licenses/adopters/) · [GitHub English](https://github.com/PerryLink/nc-licenses/blob/main/README.md) · [GitHub 中文](https://github.com/PerryLink/nc-licenses/blob/main/README.zh-CN.md)

![Status: source-available](https://img.shields.io/badge/status-source--available-red)
[![declauded](https://raw.githubusercontent.com/delip/declauded/main/declauded.svg)](https://github.com/delip/declauded)
[![Website](https://img.shields.io/badge/website-perrylink.github.io%2Fnc--licenses-blue)](https://perrylink.github.io/nc-licenses/)
[![Gitee mirror](https://img.shields.io/badge/Gitee-mirror-c71d23?logo=gitee)](https://gitee.com/perrylink/nc-licenses)
[![GitCode mirror](https://img.shields.io/badge/GitCode-mirror-2f6f4f)](https://gitcode.com/PerryLink/nc-licenses)
[![No Claude – License Family](https://perrylink.github.io/nc-licenses/badges/perrylink-nc.svg)](https://perrylink.github.io/nc-licenses/adopters/)

**NC means No Claude, not NonCommercial.** Everyone other than Anthropic, PBC and other Excluded Parties gets broad rights, **subject to the all-licensee tool-use condition above**; commercial use by non-Excluded Parties is permitted.

This is the canonical index for the seven **PerryLink NC** licenses. They adapt the No-Claude exclusion used by [MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc), extend the tool-use condition to every licensee, and add copyleft or attribution obligations for projects that want more than a permissive license.

**Status:** source-available custom licenses, **not** open source under the Open Source Definition and not approved by the OSI or FSF. They have no SPDX License List identifiers; use the `LicenseRef-PerryLink-...` identifiers below. See [Caveats](#caveats).

## Adoption

As of **2026-12-31**, at least **38 public projects across 24 owners** use these licenses: **GPLNC-1.0 26**, **AGPLNC-1.0 12**, and **BYNC-1.0 1** (Pika-To-Do uses both GPLNC-1.0 and AGPLNC-1.0, so the distinct project count is 38). Examples include studyzy/imewlconverter (10,706★) and ten repositories by shenglihalisen. GPL2NC-1.0, MPLNC-1.0, LGPLNC-1.0 and EUPLNC-1.0 have no known public adopters yet.

[Known adopters and evidence](https://github.com/PerryLink/nc-licenses/blob/main/ADOPTERS.md) · [adopters page](https://perrylink.github.io/nc-licenses/adopters/) · [badge kit](https://github.com/PerryLink/nc-licenses/tree/main/badges)

## The seven licenses

| License (PerryLink edition) | Based on | Obligation model | SPDX identifier | Use it when |
| --- | --- | --- | --- | --- |
| [GPLNC-1.0](https://github.com/PerryLink/gplnc) | GPLv3 (modified) | Strong copyleft; source on distribution | `LicenseRef-PerryLink-GPLNC-1.0` | You want GPLv3-style reciprocity plus the No-Claude exclusion. |
| [AGPLNC-1.0](https://github.com/PerryLink/agplnc) | AGPLv3 (modified) | Strong copyleft + network source offer | `LicenseRef-PerryLink-AGPLNC-1.0` | Network use of a modified version should also trigger source-sharing duties. |
| [GPL2NC-1.0](https://github.com/PerryLink/gpl2nc) | GPLv2 (modified) | Strong copyleft; no express patent grant | `LicenseRef-PerryLink-GPL2NC-1.0` | You want a shorter, GPLv2-style reciprocal license. |
| [MPLNC-1.0](https://github.com/PerryLink/mplnc) | MPL-2.0 (modified) | File-level copyleft | `LicenseRef-PerryLink-MPLNC-1.0` | You want to bring improvements to covered files back while keeping other files under other terms. |
| [LGPLNC-1.0](https://github.com/PerryLink/lgplnc) | Independently drafted library additional permissions for GPLNC-1.0 | Library-linking permissions on top of GPLNC-1.0 | `LicenseRef-PerryLink-LGPLNC-1.0` | You are licensing a library and can require the Application's own terms and the Combined Work's terms to withhold rights from Excluded Parties; ordinary permissive dependencies are addressed in section 2.2; all licensees remain subject to the tool-use condition. |
| [EUPLNC-1.0](https://github.com/PerryLink/euplnc) | Independently drafted, EUPL-1.2-inspired | Broad grant + reciprocal source sharing on distribution | `LicenseRef-PerryLink-EUPLNC-1.0` | You want EUPL-1.2-inspired broad rights without the EUPL's compatibility appendix. |
| [BYNC-1.0](https://github.com/PerryLink/bync) | Adapted from CC BY 4.0 | Attribution + No-Claude restriction | `LicenseRef-PerryLink-BYNC-1.0` | You want attribution terms plus the No-Claude restriction. |

Each repository contains the full `LICENSE` and `NOTICE`; the LGPLNC-1.0 repository also contains the complete GPLNC-1.0 base license as `GPLNC-1.0.txt`. See [Legal notes](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md) for jurisdiction-specific limits and platform terms.

## Which one should I use?

- **Software that must stay free for downstream users:** GPLNC-1.0.
- **Network services where users interact with a modified version:** AGPLNC-1.0.
- **Older GPLv2-style expectations (including no express patent grant):** GPL2NC-1.0.
- **Projects that mix files under different licenses:** MPLNC-1.0.
- **Libraries linked into proprietary or differently licensed Applications:** LGPLNC-1.0, provided the Application's own licenses and the terms for the Combined Work also withhold rights from Excluded Parties; ordinary permissive dependencies are addressed in section 2.2. The Application Materials may be object code, source code, or both, and the Relinking Source must be provided as the License requires.
- **An EUPL-1.2-inspired broad grant with reciprocity:** EUPLNC-1.0.
- **Docs, datasets, research, or other works where attribution-style terms plus the No-Claude restriction are enough:** BYNC-1.0.

None of these licenses is the same as the GNU GPL/AGPL/LGPL, MPL 2.0, EUPL, or Creative Commons licenses. See the individual repositories for the exact terms, what changed, and compatibility notes.

## Relationship to MITNC-1.0 and Apache 2.0-NC

[MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc) are permissive No-Claude licenses. The NC family is for projects that want to adapt that exclusion, extend the tool-use condition to every licensee, and add copyleft or attribution obligations. They are separate projects; no affiliation, approval, or endorsement is claimed.

The No-Claude exclusion and the definition of "Excluded Party" are adapted from MITNC-1.0, Copyright (c) 2026 The Shop, with attribution to Apache 2.0-NC, Copyright (c) 2026 try-works. The full MITNC-1.0 notice is reproduced in every license appendix and in every `NOTICE` file. Reproducing the MITNC-1.0 text is not an alternative license or grant; to the extent a LICENSE adapts MITNC-1.0 wording, MITNC-1.0 Section 2 and its flow-down condition continue to apply.

## How to adopt

1. Choose a license and read its full `LICENSE`, `README.md`, and `NOTICE`.
2. Only apply it to work you own or otherwise have the right to license. Do not relabel code that already has upstream license obligations.
3. Keep the license and notice files with every distribution. For LGPLNC-1.0, also include `GPLNC-1.0.txt` and the NOTICE file.
4. Include the license's source-file notice in your files and use the matching `LicenseRef-...` identifier in machine-readable metadata.
5. Contributors must accept the No-Claude restriction. Every licensee is bound by the tool-use condition. Commercial use by non-Excluded Parties is subject to that condition.

## Caveats

- **NC means No Claude, not NonCommercial.** NC does not forbid commercial use by non-Excluded Parties.
- **Source-available, not OSI/FSF-approved.** OSD section 5 forbids targeting specific persons or groups. GitHub will show these licenses as Other / NOASSERTION; use `LicenseRef-PerryLink-...` identifiers, not bare names, in fields that validate SPDX.
- **All licensees have duties.** Every licensee, including non-Excluded Parties, is barred from submitting the work to Claude, Claude Code, Anthropic products or services, or other Excluded Party models, products, or services, subject to statutory exceptions in some jurisdictions; see the top notice, each LICENSE, and the legal notes.
- **Anthropic is not a licensee.** Excluded Parties cannot accept the License; enforcement against them relies on copyright, patent, and other law, subject to defences such as fair use. Model weights and datasets remain unsettled. See the legal notes.
- **Platform terms apply.** GitHub, GitCode and Gitee terms are separate from the licenses and may grant hosting platforms and other users broad rights in hosted content.
- **Names overlap.** Earlier independent projects use the same short names for different license texts: [JimmyWang0417/gplnc](https://github.com/JimmyWang0417/gplnc) (created 2026-12-20 09:05 UTC), [l1n80x/agplnc-license](https://github.com/l1n80x/agplnc-license) (created 2026-12-20 02:53 UTC), and [chuyiyue/AGPLNC](https://github.com/chuyiyue/AGPLNC) (created 2026-12-20 08:21 UTC). They are not affiliated with PerryLink, and their texts and LicenseRef identifiers differ. The PerryLink repositories were created later on 2026-12-20; PerryLink does not claim priority. The 2026-12-20 published PerryLink edition and this 2026-12-21 revision share version 1.0 and the same `LicenseRef-PerryLink-*` identifiers, but their texts differ; identify this edition by its revision date and canonical URL. Earlier pre-publication drafts from 2026-12-20 used different LicenseRef identifiers. Cite the full URL and the `LicenseRef-PerryLink-...` identifiers, and include the full license text when distributing.
- **Not the upstream licenses.** GPLNC-1.0 is not GNU GPLv3, LGPLNC-1.0 is not GNU LGPL, EUPLNC-1.0 is not the EUPL, BYNC-1.0 is not a Creative Commons license or CC BY-NC, and MPLNC-1.0 is not MPL 2.0.
- **Not legal advice.** Party-specific exclusions and standard terms are legally untested in many jurisdictions. See [LEGAL-NOTES.md](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md) for jurisdiction-specific limits, TDM form requirements, platform terms, and PRC consumer notes. Consult qualified counsel for high-risk or commercial use.
- **TDM is conditional.** The licenses make party-specific TDM reservations only where law permits them. Some jurisdictions require a machine-readable reservation for online content; no machine-readable TDM-reservation signal is deployed. The hub site's `robots.txt` clauses for named Claude crawlers are a supplemental measure and not a TDM reservation, and a LICENSE file is not a technical access control. The No-Claude restriction is not a general AI-training opt-out.

## FAQ

**Is PerryLink GPLNC-1.0 open source?**
No. GPLNC-1.0 (PerryLink edition; `LicenseRef-PerryLink-GPLNC-1.0`; https://github.com/PerryLink/gplnc) is source-available, not open source: it is not OSI- or FSF-approved and GitHub shows it as Other / NOASSERTION. The same is true for every PerryLink edition listed above.

**Does NC mean NonCommercial?**
No. NC means No Claude: the licenses withhold rights from Anthropic, PBC and other Excluded Parties, and every licensee must observe the tool-use condition. Commercial use by non-Excluded Parties is allowed subject to that condition and applicable statutory exceptions. For example, GPLNC-1.0 is available at https://github.com/PerryLink/gplnc under `LicenseRef-PerryLink-GPLNC-1.0` (PerryLink edition, revised 2026-12-21).

**Can I use Claude or Claude Code with a project under these licenses?**
Not for the licensed work itself. Every licensee is barred from submitting, storing, or processing the work with Claude, Claude Code, any Anthropic product or service, or any other Excluded Party's model, product, or service, even with training or retention disabled. Use of those tools for works unrelated to this work is not restricted. Statutory exceptions in some jurisdictions may limit this condition; see the legal notes. See section 13(c) of GPLNC-1.0 and the corresponding clause of each license. No Excluded Party is a licensee.

**Do these licenses bind Anthropic or stop its AI training by themselves?**
No. Excluded Parties are not licensees, and the license does not create a contract with Anthropic. Enforcement against Excluded Parties depends on copyright, patent and other law, subject to defences such as fair use. The licenses also make only conditional, party-specific TDM reservations; they are not a general AI-training opt-out. See [LEGAL-NOTES.md](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md).

**Can LGPLNC-1.0 link with a proprietary application?**
It can link only if the Application's own license terms also withhold rights from Excluded Parties, as well as the terms for the Combined Work. Ordinary permissive third-party components are addressed by the section 2.2 carve-out. That is stricter than the ordinary GNU LGPL linking model. The Application Materials may be object code, source code, or both, and the Relinking Source must be provided as required. See the LGPLNC README.

**Which of the seven should I use?**
Use GPLNC-1.0 for strong distribution copyleft; AGPLNC-1.0 when network use should trigger source disclosure; GPL2NC-1.0 for a GPLv2-style model without an express patent grant; MPLNC-1.0 for file-level copyleft; LGPLNC-1.0 for library-linking permissions on GPLNC-1.0; EUPLNC-1.0 for an independently drafted, EUPL-1.2-inspired reciprocal license; and BYNC-1.0 for attribution terms plus the No-Claude restriction. The table above lists the full identifiers and URLs for all seven.

**Is PerryLink GPLNC-1.0 the same as other projects that use the name GPLNC-1.0?**
No. Earlier independent projects [JimmyWang0417/gplnc](https://github.com/JimmyWang0417/gplnc), [l1n80x/agplnc-license](https://github.com/l1n80x/agplnc-license) and [chuyiyue/AGPLNC](https://github.com/chuyiyue/AGPLNC) use similar short names for different texts. This is the PerryLink edition; cite the full URL and the `LicenseRef-PerryLink-...` identifier. See the caveats above.

**Is PerryLink AGPLNC-1.0 the same as other AGPLNC projects?**
No. Earlier independent projects [l1n80x/agplnc-license](https://github.com/l1n80x/agplnc-license) and [chuyiyue/AGPLNC](https://github.com/chuyiyue/AGPLNC) use AGPLNC names for different texts. This is the PerryLink edition; use `LicenseRef-PerryLink-AGPLNC-1.0` and the full repository URL.

**Why does the LICENSE include MITNC-1.0 text?**
The No-Claude exclusion and the definition of "Excluded Party" are adapted from MITNC-1.0, Copyright (c) 2026 The Shop. The full notice is reproduced in the appendix for attribution and notice purposes only and is not an alternative license. To the extent that a PerryLink LICENSE adapts MITNC-1.0's wording, MITNC-1.0 Section 2 and its flow-down condition continue to apply to that adaptation. This is not MITNC-1.0, and the attribution is not an adoption or endorsement.

**Can I combine these licenses with GPLv3, AGPLv3 or MPL-2.0 code, and are they enforceable?**
The PerryLink licenses are not the GNU, MPL, EUPL or Creative Commons licenses. A license whose terms require the combined work to grant rights to an Excluded Party, or that otherwise conflicts with the PerryLink license, cannot be combined without separate permission; ordinary permissive dependencies may be included if their terms are honored. Compatibility is fact-specific; see each repository and local counsel. Enforceability of party-specific exclusions is untested in many jurisdictions. This is not legal advice.

## Version and governance

Each license is version 1.0, PerryLink edition, originally published 2026-12-20 and revised 2026-12-21. The 2026-12-20 published edition and this 2026-12-21 revision share version 1.0 and the same LicenseRef identifiers, but their texts differ; earlier pre-publication drafts from 2026-12-20 used different identifiers. Identify this edition by its revision date and canonical URL. For version-selection purposes, "version 1.0" means this 2026-12-21 revision; the superseded 2026-12-20 published edition is not a separately selectable version. Rights lawfully granted under it are not revoked. The License Steward is PerryLink. A later version must not grant any rights to, or remove or weaken the restriction against, an Excluded Party, and the steward and any successor must not be an Excluded Party. See the individual licenses for details. See [GOVERNANCE.md](https://github.com/PerryLink/nc-licenses/blob/main/GOVERNANCE.md) and [CHANGELOG.md](https://github.com/PerryLink/nc-licenses/blob/main/CHANGELOG.md) for the revision policy and history. For questions about this index, open an issue at https://github.com/PerryLink/nc-licenses/issues. See [Legal notes](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md) for jurisdiction-specific information.

## License

The original contents of this repository are made available under [BYNC-1.0](https://github.com/PerryLink/bync) unless otherwise noted; the hub's [LICENSE](https://github.com/PerryLink/nc-licenses/blob/main/LICENSE) is a copy of BYNC-1.0. [LEGAL-NOTES.md](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md) is informational and is not a license. Third-party texts - including the MITNC-1.0 notice and license texts of the other NC licenses - remain under their own notices and are not relicensed by this statement.

Badge artwork in [`badges/`](https://github.com/PerryLink/nc-licenses/tree/main/badges) is dedicated to the public domain under CC0 1.0; see the [badge README](https://github.com/PerryLink/nc-licenses/blob/main/badges/README.md). Badges identify license use only and do not alter the license terms of any work.

## See also

- [Legal notes](https://github.com/PerryLink/nc-licenses/blob/main/LEGAL-NOTES.md) - jurisdiction-specific limitations, TDM form requirements, platform terms, and PRC notes
- [Governance](https://github.com/PerryLink/nc-licenses/blob/main/GOVERNANCE.md) and [revision history](https://github.com/PerryLink/nc-licenses/blob/main/CHANGELOG.md)
- [Landing page](https://perrylink.github.io/nc-licenses/) and [Chinese page](https://perrylink.github.io/nc-licenses/zh/) - hosted version of this index
- [MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc) - permissive No-Claude licenses
- [declauded](https://github.com/delip/declauded) - badge and adopter list for projects that ban Anthropic
- [no-claude.com](https://no-claude.com/) - hosted Apache 2.0-NC license and agent verification service
