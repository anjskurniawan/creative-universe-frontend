# DD-016: Messages Conversation Header

Date: 2026-12-08
Status: Approved

## Decision

- Conversation workspace menyatu dengan app frame tanpa outer inset atau corner radius; desktop mempertahankan split view dan global Navbar, dengan subtle vertical divider antara list dan thread. Mobile mempertahankan focused conversation navigation.
- ConversationHeader menggunakan flat layer-2 surface, full width, subtle bottom divider, height 56px mengikuti Navbar, horizontal padding 8px pada mobile dan 24px pada desktop. Konten vertically centered tanpa tambahan vertical padding.
- Avatar native 32px; gap Back–Avatar dan Avatar–Identity 8px, gap Title–Subtitle 2px, gap Identity–Action minimum 12px. Title memakai ui-sm dengan fontWeight medium dan subtitle detail dengan neutral-subdued.
- Native quiet ActionButton M untuk Back (mobile), native ActionMenu M selalu tersedia untuk conversation yang sudah dibuat. Gunakan kembali action Pin/Unpin, Archive/Unarchive, dan Delete (destructive confirmation); direct draft tanpa record tidak menampilkan actions.
- Pertahankan Message Timeline, Message Composer, scroll ownership, dan shared mock state.

## References

- [Layout Guidelines](../system/LAYOUT_GUIDELINES.md)
- [DD-010](DD-010-messages-mobile-navigation.md)
- [DD-014](DD-014-messages-conversation-actions.md)
- [DD-015](DD-015-messages-conversation-creation.md)
