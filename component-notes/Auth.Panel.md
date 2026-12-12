---
type: component
status: draft
tags:
  - component
  - auth
---

# Panel

## Overview

Pembungkus internal Form dan Status pada halaman autentikasi. Memusatkan lebar, alignment horizontal, dan padding responsif.

## Relationships

- [AuthContent](AuthContent.md): komposisi halaman yang menyediakan children slot.
- [Form (Login)](Login.Form.md), [Form (Onboarding)](Onboarding.Form.md), dan [Status (Onboarding)](Onboarding.Status.md): consumer.

## Design & behavior

Menerima konten melalui children. Mendukung wrapper dan refs opsional untuk transisi Form Login; spacing dan alignment khusus konten tetap dikendalikan consumer.

## Implementation

- [Source](../src/components/Auth/Panel.tsx)
- [Public entry point](../src/components/Auth/index.ts)

[Component Notes](README.md)
