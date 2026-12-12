---
type: component
status: draft
tags:
  - component
  - onboarding
---

# Form

## Overview

Form pengisian profil awal pada Onboarding.

## Relationships

- [Panel](Auth.Panel.md): shared pembungkus konten.
- [Onboarding](Onboarding.md): parent component.
- [Form (Login)](Login.Form.md): kandidat konsolidasi shared Form.

## Design & behavior

Dua tahap: nama lengkap, kemudian divisi dan nomor WhatsApp. Mengelola state, validasi, dan submission.

## Implementation

- [Source](../src/components/Onboarding/Form.tsx)

## Next

- [ ] Draft: evaluasi konsolidasi Form Login dan Onboarding menjadi satu shared `Form` di modul Auth. Gunakan API yang fleksibel untuk header, field dan tahapan, actions, status validasi/submission, serta konten tambahan. Pertahankan state, validasi, dan logic spesifik pada masing-masing fitur. Petakan kebutuhan kedua form sebelum menentukan kontrak shared.

[Component Notes](README.md)
