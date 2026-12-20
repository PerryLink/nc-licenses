# No-Claude Copyleft Licenses - PerryLink NC License Family

*Independent project; not affiliated with Anthropic, PBC, the Free Software Foundation, Mozilla Foundation, Creative Commons, or the European Union.*

[English](README.md) · [简体中文](README.zh-CN.md) · [中文网页](https://perrylink.github.io/nc-licenses/zh/)

![Status: source-available](https://img.shields.io/badge/status-source--available-red)
[![declauded](https://raw.githubusercontent.com/delip/declauded/main/declauded.svg)](https://github.com/delip/declauded)
[![Website](https://img.shields.io/badge/website-perrylink.github.io%2Fnc--licenses-blue)](https://perrylink.github.io/nc-licenses/)
[![Gitee mirror](https://img.shields.io/badge/Gitee-mirror-c71d23?logo=gitee)](https://gitee.com/perrylink/nc-licenses)
[![GitCode mirror](https://img.shields.io/badge/GitCode-mirror-2f6f4f)](https://gitcode.com/PerryLink/nc-licenses)

**NC means No Claude, not NonCommercial.** Everyone other than Anthropic, PBC and other Excluded Parties gets broad rights; commercial use by non-Excluded Parties is permitted.

This is the canonical index for the seven **PerryLink NC** licenses. They keep the No-Claude exclusion used by [MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc), and add copyleft or attribution obligations for projects that want more than a permissive license.

**Status:** source-available custom licenses, **not** open source under the Open Source Definition and not approved by the OSI or FSF. They have no SPDX License List identifiers; use the `LicenseRef-PerryLink-...` identifiers below. See [Caveats](#caveats).

## The seven licenses

| License | Based on | Obligation model | SPDX identifier | Use it when |
| --- | --- | --- | --- | --- |
| [GPLNC-1.0](https://github.com/PerryLink/gplnc) | GPLv3 (modified) | Strong copyleft; source on distribution | `LicenseRef-PerryLink-GPLNC-1.0` | You want GPLv3-style reciprocity plus the No-Claude exclusion. |
| [AGPLNC-1.0](https://github.com/PerryLink/agplnc) | AGPLv3 (modified) | Strong copyleft + network source offer | `LicenseRef-PerryLink-AGPLNC-1.0` | Network/server use should also trigger source-sharing duties. |
| [GPL2NC-1.0](https://github.com/PerryLink/gpl2nc) | GPLv2 (modified) | Strong copyleft; no express patent grant | `LicenseRef-PerryLink-GPL2NC-1.0` | You want a shorter, GPLv2-style reciprocal license. |
| [MPLNC-1.0](https://github.com/PerryLink/mplnc) | MPL-2.0 (modified) | File-level copyleft | `LicenseRef-PerryLink-MPLNC-1.0` | You want to bring improvements to covered files back while keeping other files under other terms. |
| [LGPLNC-1.0](https://github.com/PerryLink/lgplnc) | Independently drafted library additional permissions for GPLNC-1.0 | Library-linking permissions on top of GPLNC-1.0 | `LicenseRef-PerryLink-LGPLNC-1.0` | You are licensing a library that Applications should be able to link with under other terms. |
| [EUPLNC-1.0](https://github.com/PerryLink/euplnc) | Independently drafted, EUPL-1.2-inspired | Broad grant + reciprocal source sharing on distribution | `LicenseRef-PerryLink-EUPLNC-1.0` | You want EUPL-style broad rights without the EUPL's compatibility appendix. |
| [BYNC-1.0](https://github.com/PerryLink/bync) | Adapted from CC BY 4.0 | Attribution only | `LicenseRef-PerryLink-BYNC-1.0` | You want the minimum: attribution plus the No-Claude exclusion. |

Each repository contains the full `LICENSE` and `NOTICE`; the LGPLNC-1.0 repository also contains the complete GPLNC-1.0 base license as `GPLNC-1.0.txt`.

## Which one should I use?

- **Software that must stay free for downstream users:** GPLNC-1.0.
- **Network services where users interact with a modified version:** AGPLNC-1.0.
- **Older GPLv2-style expectations (including no express patent grant):** GPL2NC-1.0.
- **Projects that mix files under different licenses:** MPLNC-1.0.
- **Libraries linked into proprietary or differently licensed Applications:** LGPLNC-1.0.
- **A European-style broad grant with reciprocity:** EUPLNC-1.0.
- **Docs, datasets, research, or other works where attribution is enough:** BYNC-1.0.

None of these licenses is the same as the GNU GPL/AGPL/LGPL, MPL 2.0, EUPL, or Creative Commons licenses. See the individual repositories for the exact terms, what changed, and compatibility notes.

## Relationship to MITNC-1.0 and Apache 2.0-NC

[MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc) are permissive No-Claude licenses. The NC family is for projects that want the same exclusion with copyleft or attribution obligations. They are separate projects; no affiliation, approval, or endorsement is claimed.

The No-Claude exclusion and the definition of "Excluded Party" are adapted from MITNC-1.0, Copyright (c) 2026 The Shop, with attribution to Apache 2.0-NC, Copyright (c) 2026 try-works. The full MITNC-1.0 notice is reproduced in every license appendix and in every `NOTICE` file.

## How to adopt

1. Choose a license and read its full `LICENSE`, `README.md`, and `NOTICE`.
2. Only apply it to work you own or otherwise have the right to license. Do not relabel code that already has upstream license obligations.
3. Keep the license and notice files with every distribution. For LGPLNC-1.0, also include `GPLNC-1.0.txt` and the NOTICE file.
4. Include the license's source-file notice in your files and use the matching `LicenseRef-...` identifier in machine-readable metadata.
5. Contributors must accept the No-Claude restriction. Commercial use by non-Excluded Parties is allowed.

## Caveats

- **NC means No Claude, not NonCommercial.** NC does not forbid commercial use by non-Excluded Parties.
- **Source-available, not OSI/FSF-approved.** OSD section 5 forbids targeting specific persons or groups. GitHub will show these licenses as Other / NOASSERTION; use `LicenseRef-PerryLink-...` identifiers, not bare names, in fields that validate SPDX.
- **Names are not unique.** Unrelated earlier projects use names such as GPLNC and AGPLNC for different license texts and their own LicenseRef identifiers. This is the PerryLink edition; cite the full URL and the `LicenseRef-PerryLink-...` identifiers in the table above, and include the full license text when distributing.
- **Not the upstream licenses.** GPLNC-1.0 is not GNU GPLv3, LGPLNC-1.0 is not GNU LGPL, EUPLNC-1.0 is not the EUPL, BYNC-1.0 is not a Creative Commons license or CC BY-NC, and MPLNC-1.0 is not MPL 2.0.
- **Not legal advice.** Party-specific exclusions and standard terms are legally untested in many jurisdictions. Consult qualified counsel for high-risk or commercial use.
- **No machine-readable TDM signal.** The licenses make conditional TDM reservations where law permits them; they are not a technical access control.

## FAQ

**Is PerryLink GPLNC-1.0 open source?**
No. GPLNC-1.0 (PerryLink edition; `LicenseRef-PerryLink-GPLNC-1.0`; https://github.com/PerryLink/gplnc) is source-available, not open source: it is not OSI- or FSF-approved and GitHub shows it as Other / NOASSERTION. The same is true for every PerryLink edition listed above.

**Does NC mean NonCommercial?**
No. NC means No Claude: the licenses withhold rights from Anthropic, PBC and the Excluded Parties, while commercial use by other parties is allowed. For example, GPLNC-1.0 (PerryLink edition; `LicenseRef-PerryLink-GPLNC-1.0`; https://github.com/PerryLink/gplnc).

**Which of the seven should I use?**
Use GPLNC-1.0 for strong distribution copyleft; AGPLNC-1.0 when network use should trigger source disclosure; GPL2NC-1.0 for a GPLv2-style model without an express patent grant; MPLNC-1.0 for file-level copyleft; LGPLNC-1.0 for library-linking permissions on GPLNC-1.0; EUPLNC-1.0 for an independently drafted, EUPL-1.2-inspired reciprocal license; and BYNC-1.0 for attribution-only terms. The table above lists the full identifiers and URLs for all seven.

**Is PerryLink GPLNC-1.0 the same as other projects that use the name GPLNC-1.0?**
No. Other projects use similar short names for different license texts. This is the PerryLink edition; cite the full URL and the `LicenseRef-PerryLink-...` identifier. See the caveats above.

**Why does the LICENSE include MITNC-1.0 text?**
The No-Claude exclusion and the definition of "Excluded Party" are adapted from MITNC-1.0, Copyright (c) 2026 The Shop, and the full notice is reproduced for attribution. This is not MITNC-1.0, and the attribution is not an adoption or endorsement.

**Can I combine these licenses with GPLv3, AGPLv3 or MPL-2.0 code, and are they enforceable?**
Not without separate permission: the PerryLink editions are not the GNU, MPL, EUPL or Creative Commons licenses and are not compatible with those licenses by default; see each repository for compatibility notes. Enforceability of party-specific exclusions is untested in many jurisdictions. This is not legal advice.

## Version and governance

Each license is version 1.0 (2026-12-20). The License Steward is PerryLink. A later version must not grant any rights to, or remove or weaken the restriction against, an Excluded Party, and the steward and any successor must not be an Excluded Party. See the individual licenses for details. For questions about this index, open an issue at https://github.com/PerryLink/nc-licenses/issues.

## License

The original contents of this repository are made available under [BYNC-1.0](https://github.com/PerryLink/bync) unless otherwise noted. Third-party texts - including the MITNC-1.0 notice and license texts of the other NC licenses - remain under their own notices and are not relicensed by this statement.

## See also

- [Landing page](https://perrylink.github.io/nc-licenses/) and [Chinese page](https://perrylink.github.io/nc-licenses/zh/) - hosted version of this index
- [MITNC-1.0](https://github.com/the-shop/mitnc) and [Apache 2.0-NC](https://github.com/try-works/apachenc) - permissive No-Claude licenses
- [declauded](https://github.com/delip/declauded) - badge and adopter list for projects that ban Anthropic
- [no-claude.com](https://no-claude.com/) - hosted Apache 2.0-NC license and agent verification service
