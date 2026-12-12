---
type: component
status: draft
tags:
  - component
  - auth
---

# AuthContent

## Overview

Komposisi konten bersama untuk halaman autentikasi. Memusatkan grid, spacing, alignment, dan responsive layout.

## Relationships

- [Artwork](Artwork.md): artwork editorial.
- [Panel](Auth.Panel.md): pembungkus internal konten Form dan Status pada children slot.
- [Footer](Footer.md): informasi pendukung.
- [Login](Login.md), [Onboarding](Onboarding.md), dan [OnboardingStatus](OnboardingStatus.md): consumer dengan konten spesifik melalui children.

## Implementation

- [Source](../src/components/Auth/AuthContent.tsx)
- [Public entry point](../src/components/Auth/index.ts)

[Component Notes](README.md)
