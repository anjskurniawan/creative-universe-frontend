# Crea AI

Status: Frontend implementation, prototype only.

Route: `/crea-ai`. The existing Home AI disclosure has an entry link; its prompt behavior is unchanged.

## Baseline

- Isolated full-viewport Crea AI shell with compact Container and an initially closed, responsive sidebar.
- Native Spectrum AI Chat, Thread, UserMessage, PromptField, attachments, suggestions, response status and feedback.
- Native Spectrum 2 list, search, dialogs, and actions.
- Local in-memory conversation creation, selection, search, simulated streaming response, stop (preserving partial output), and copy.
- Attachments are selected locally; sent messages use native AttachmentGrid and retain local image previews. No AI request or workspace data access occurs.
- Conversation state is not persisted and resets on reload. The current conversation is view state on the single route.
- Real model selection and production tools are outside this prototype.

Crea AI does not render the Global Navbar at any viewport. Responsive layout and accessibility require browser validation.

## Conversation management

- Native ActionMenu in chat history and conversation header supports rename, pin/unpin, and delete. Pinned items are grouped separately; other items are grouped by latest conversation activity.
- Native Dialog and AlertDialog handle rename, destructive deletion, and prompt editing.
- Edit a previous user prompt to regenerate from that point. The dialog explicitly warns that subsequent messages are replaced; prior turns and attachment references are retained.
- Regenerate the latest completed or stopped response only. Both editing and regeneration are disabled during generation. Feedback is controlled per response and stays with the conversation in memory.
- All actions operate locally and do not call an AI service. Browser and build validation remain outstanding.

## Workspace refinement

- Contextual chat header uses a 48px minimum height, quiet native icon actions with tooltips, and no independent bottom border. The Global Navbar is omitted only within Crea AI.
- The native PromptField disclaimer uses 12px of external top spacing (Spectrum spacing-200) through its content slot. Native input styling is unchanged.

## Context and workspace refinements

- Home and Crea AI reuse the public PromptContext module; existing Home prompt behavior remains unchanged.
- Role-based suggestions insert native tokens. Typing @ opens context completions; / opens the existing summarize, review, and plan commands. The native insert menu provides attachments, context references, and command shortcuts.
- Mock response text reflects the chosen command, context labels, and attachment count without accessing workspace records or analyzing files. Regeneration repeats the same simulation; editing a submitted prompt converts its context references to plain text.
- The history toggle remains mounted for keyboard focus across viewport sizes. Filtered history selection, scroll containment, bottom safe-area spacing, and streamed message announcements are addressed in source.
- No real model picker, web search, image generation, microphone service, or production context retrieval is simulated as a working integration. Runtime validation is still outstanding.

## Native attachment example

- Follow the official [Spectrum AI attachments and chat thread examples](https://react-spectrum.adobe.com/ai-components): PromptFieldAttachmentList and AttachmentGrid are wrapped in LightboxTrigger with LightboxCarousel, LightboxPicker, and LightboxItems.
- Selected files support the native insert menu, removal, paste, and drag/drop. Images retain their local preview after submission; other files show a native placeholder with filename and MIME type in the lightbox. No files are uploaded or analyzed.
- Local image object URLs are released when no draft or conversation references them, and on workspace unmount. Existing context and command actions are unchanged. Browser/build verification is outstanding.

## Insert menu refinement

- Match the official Spectrum AI overview example using the native InsertMenuButton with AttachFileMenuItem, Commands, Skills, and Reference an object submenus, native icons, item labels, and descriptions.
- Commands retain the existing summarize/review/plan prompt insertion; object references retain the current role-scoped workspace contexts. The example's /docx and /pptx skills insert native prompt tokens only, labeled as demo; no document or slide generation service is connected. Existing slash autocomplete is unchanged.

## Prompt suggestion refinement

- Native role-based Try asking suggestions appear above the composer in both welcome and conversation views when the editable prompt receives focus. They remain available while focus moves within the composer and suggestions, disappear when focus leaves or a response is generating, and return focus to the prompt on selection.
- Composer-to-suggestions spacing is 12px. Shared Home suggestions and native PromptField styling remain unchanged.

- The welcome heading and Try asking suggestions share the same composer focus state. The heading is visible in the inactive welcome view and hidden as soon as the editable prompt receives focus, regardless of draft content. Suggestions replace the heading while the composer is active and generation is idle. The heading returns when focus leaves the composer. The editor remains mounted to preserve focus.

- The welcome heading and suggestion layers share one intrinsic-height grid slot, preserving the prompt position when focus changes, including wrapped suggestions on narrow screens. Heading clearance remains 24px and suggestion clearance 12px. The active layer fades and settles by 4px after the outgoing layer fades, with hidden content inert. In an existing conversation, the suggestion region expands above the bottom-anchored prompt. Reduced-motion users receive immediate state changes. Runtime validation remains outstanding.

## Header and history refinement

- Remove the default Crea AI title from the contextual header and the sidebar. Retain the active conversation title when applicable.
- The initially closed sidebar uses a dedicated sidebar icon and open/close labels. It remains a 280px inline panel on desktop and opens from the left over the still-visible workspace on mobile (maximum 85% viewport width), rather than replacing the entire view. Mobile backdrop and Escape dismiss the sidebar, the workspace is inert while it is open, and selecting a conversation closes it. The header toggle remains accessible.
- New chat in the header appears only when the current draft contains text/tokens, attachments, or a submitted conversation exists. New chat in the sidebar is always available as the primary create action. New chat resets the draft even when the current conversation is not yet submitted; existing conversation history is preserved.

## Chat sidebar content

- Sidebar uses a subtle native layer-2 surface, fixed search and always-available New chat controls, and a separately scrollable conversation list.
- Native SideNav sections show Pinned, Today, Yesterday, Previous 7 days, and Older when populated. Activity timestamps are recorded locally at submission or regeneration/edit; grouping uses local calendar dates. Chat titles remain single-line and row action menus use native small sizing.
- Search matches title, message text, and attachment names within existing in-memory conversations and shows a flat Search results list. Empty states distinguish new workspace and no results. No synthetic history, duplicate account controls, or placeholder navigation is added.
- The contextual header New chat visibility rule and desktop/mobile sidebar behavior are preserved. Runtime validation remains outstanding.

## Crea AI module navigation

- Projects and Explore are workspace destinations above chat history; Settings is anchored below it. They are specific to Crea AI, independent of the global navbar. Navigation remains local view state at /crea-ai.
- Initial prototype views: local project groups can be created and associated with the currently selected conversation; Explore reuses role-specific prompt suggestions; Settings controls prompt suggestions and identifies demo model status. No production service or persistence. Detailed feature designs remain open for review.

## Isolated sub-app

- Crea AI uses its own full-viewport app frame and contextual header. Global Navbar is not rendered. Root providers, role context, design system, route and other portal screens are preserved.
- The fixed sidebar footer places a native 32px Avatar, name and role-specific division below Settings with 12px spacing. It is an informational profile row, not a new account menu. Home, existing Account Menu defaults, and Crea AI consume the same prototype identity fixture. No authentication, separate deployment or production integration is added.

- Standalone app frame uses a full-height sidebar, with its toggle aligned to the panel top and a full-height mobile backdrop. The workspace owns its own contextual header. Module destinations and chat history use native SideNav items and sections. Settings and profile form the end section.

## Spectrum browsing-context sidebar

- Reference: [App frame side navigation (browsing context)](https://spectrum.adobe.com/foundations/app-frame/side-navigation-browsing-context), [React Spectrum SideNav](https://react-spectrum.adobe.com/SideNav), and [App frame overview](https://spectrum.adobe.com/foundations/app-frame/overview).
- Native accent Button is the always-visible New chat create action. Search remains native. Projects, Explore, chat history groups and Settings use native SideNav items, links, section headers, current-route indicators and focus behavior, without list-row separators. A locally scoped RouterProvider retains prototype view state, following the existing SideNav playground pattern.
- Main history scrolls independently; short viewport heights allow the outer sidebar to scroll so the end section stays reachable. A single top divider distinguishes Settings/profile. Native Avatar remains below Settings. Mobile uses a hamburger to show the existing full-height overlay at below 768px; the existing top-positioned sidebar panel toggle is retained on desktop as the chat-specific adaptation. No global navbar or dependency is added.
- The sidebar remains initially closed as previously implemented. Runtime and responsive verification remain outstanding.
