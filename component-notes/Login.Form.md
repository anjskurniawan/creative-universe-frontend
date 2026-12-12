---
type: component
status: draft
tags:
  - component
  - login
---

# Form

## Overview

Form autentikasi pada Login.

## Relationships

- [Panel](Auth.Panel.md): shared pembungkus konten.
- [Login](Login.md): parent component.
- [Form (Onboarding)](Onboarding.Form.md): kandidat konsolidasi shared Form.

## Design & behavior

Dua tahap: username dan kata sandi. Menangani validasi input, transisi tahap, status submit, dan akses bantuan login. Submit merupakan simulasi lokal.

## Implementation

- [Source](../src/components/Login/Form/Form.tsx)

## Next

- [ ] Draft: evaluasi konsolidasi Form Login dan Onboarding menjadi satu shared `Form` di modul Auth. Gunakan API yang fleksibel untuk header, field dan tahapan, actions, status validasi/submission, serta konten tambahan. Pertahankan state, validasi, dan logic spesifik pada masing-masing fitur. Petakan kebutuhan kedua form sebelum menentukan kontrak shared.

[Component Notes](README.md)
