---
type: component
status: draft
tags:
  - component
  - navigation
---

# AppSideNav

## Overview

Fondasi navigasi side menggunakan native Spectrum SideNavPanel dan SideNav.

## Relationships

- [Layout](Layout.md): mengatur komposisi dan koordinasi state serta trigger.
- [Navbar](Navbar.md): dapat menerima trigger dari Layout; bukan owner state AppSideNav.

## Design & behavior

Aktual menurut registry: sidebar dan fixed rail; desktop collapse dan mobile overlay. Item memiliki peran semantik berbeda meskipun dapat berbagi layout geometry.

## Implementation

- [Source module](../src/components/AppSideNav/)
- [Public entry point](../src/components/AppSideNav/index.ts)
- [Component Registry](../docs/system/COMPONENT_REGISTRY.md)

## Open questions

- Catat kebutuhan variant dan item tambahan di sini sebelum mengubah public API.

## References

- [Component Guidelines](../docs/system/COMPONENT_GUIDELINES.md)
- [Spectrum](https://spectrum.adobe.com/)

[Component Second Brain](README.md)
