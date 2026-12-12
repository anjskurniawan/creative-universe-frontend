---
type: component
status: draft
tags:
  - component
  - auth
---

# Footer

## Overview

Informasi pendukung untuk halaman autentikasi.

## Relationships

- [Login](Login.md): komposisi utama.
- [Onboarding](../src/components/Onboarding/Onboarding.tsx) dan [OnboardingStatus](../src/components/Onboarding/OnboardingStatus.tsx): menggunakan footer yang sama.

## Design & behavior

Item informasi membuka dialog sesuai konten yang dipilih.

## Implementation

- [Source](../src/components/Auth/Footer/Footer.tsx)
- [Public entry point](../src/components/Auth/index.ts)

[Component Notes](README.md)
