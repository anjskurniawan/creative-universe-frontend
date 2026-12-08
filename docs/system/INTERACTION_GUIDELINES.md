# INTERACTION GUIDELINES

Status: Approved v1.0
Approved: 2026-12-08

## 1. Interaction Authority

Gunakan Adobe Spectrum 2 sebagai standar interaction design.

Prioritaskan native interaction behavior. Gunakan React Aria untuk custom interactions yang tidak tersedia pada Spectrum.

## 2. Interaction States

Ikuti state yang tersedia pada masing-masing komponen Spectrum.

- Default
- Hover
- Down / Pressed
- Keyboard Focus
- Selected
- Disabled
- Pending
- Dragged
- Error

Gunakan state sesuai fungsi komponen. Jangan membuat ulang atau mengubah native states tanpa kebutuhan fungsional.

## 3. Interaction Behavior

- Gunakan interaction patterns yang konsisten dan predictable.
- Dukung mouse, touch, keyboard, dan assistive technology.
- Jangan menjadikan hover sebagai satu-satunya akses terhadap tindakan.
- Pertahankan native selection, navigation, disclosure, dan dismissal behavior.
- Gunakan progressive disclosure untuk fungsi dan informasi tambahan.

## 4. Feedback

Gunakan native Spectrum components untuk memberikan feedback terhadap tindakan pengguna dan kondisi sistem.

Pastikan loading, progress, success, warning, error, dan empty state dapat dipahami sesuai konteks.

Jangan menggunakan warna sebagai satu-satunya indikator status.

## 5. Motion

Ikuti prinsip motion Spectrum: purposeful, intuitive, dan seamless.

- Pertahankan native transitions dan microinteractions.
- Gunakan custom motion hanya jika memiliki manfaat fungsional.
- Hindari animasi yang menghambat pekerjaan.
- Hormati prefers-reduced-motion.

## 6. Accessibility

- Pertahankan keyboard navigation, accessible names, dan focus indicators.
- Kelola focus dan focus restoration sesuai interaction pattern.
- Sediakan alternatif aksesibel untuk drag-and-drop dan gesture.
- Jangan menghilangkan native accessibility behavior.

## 7. Error Prevention

Gunakan validation, confirmation, dan undo sesuai kebutuhan serta dampak tindakan.

Hindari confirmation yang tidak diperlukan. Berikan perlindungan yang sesuai untuk tindakan destructive atau irreversible.

## 8. Official References

- [Spectrum States](https://spectrum.adobe.com/foundations/behavior/states)
- [Spectrum Motion](https://spectrum.adobe.com/foundations/behavior/motion)
- [React Spectrum 2](https://react-spectrum.adobe.com/)
- [React Aria](https://react-aria.adobe.com/)

Detail perilaku setiap komponen mengikuti dokumentasi resmi komponen terkait.
