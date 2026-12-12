---
type: component
status: draft
tags:
  - component
  - account
---

# MyProfile

## Overview

Komposisi halaman profil akun. Mengelola data akun dan layout antarkomponen.

## Relationships

- [Layout](Layout.md): App Frame `header-only` dengan ContentArea `single`.
- [Hero](Hero.md): sapaan dan navigasi utama profil.
- [ProfileSummary](ProfileSummary.md): identitas dan ringkasan akun.
- [AccountOverview](AccountOverview.md): kontak, akses aplikasi, status dan keanggotaan.

## Implementation

- [Source](../src/components/Account/MyProfile.tsx)
- [Styles](../src/components/Account/MyProfile.module.css)
- [Route](../src/app/account/page.tsx)

[Component Notes](README.md)
