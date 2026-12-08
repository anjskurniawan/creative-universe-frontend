# DD-012: Messages Mobile List Boundary

Date: 2026-12-08
Status: Approved

## Decision

- Di bawah breakpoint `md`, conversation list pada halaman Messages menggunakan item edge-to-edge tanpa horizontal inset atau corner radius pada interaction background.
- Pertahankan internal horizontal padding 16px, compact density, pressed, hover, selected dan focus states.
- Pada breakpoint `md` dan di atasnya, pertahankan inset serta styling existing.
- Navbar popover, sticky header, scroll ownership, dan conversation thread tidak berubah.

## Rationale

Menyatukan visual conversation list pada mobile, memperluas area interaksi, dan menyelaraskan avatar dengan margin header.

## References

- [DD-011: Messages Conversation List Density](DD-011-messages-conversation-list-density.md)
- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
