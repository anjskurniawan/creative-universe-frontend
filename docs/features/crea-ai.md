# Crea AI

Status: Initial frontend implementation, prototype only.

Route: `/crea-ai`. The existing Home AI disclosure has an entry link; its prompt behavior is unchanged.

## Baseline

- Existing AppShell and compact Container, collapsible desktop history and mobile history dialog.
- Native Spectrum AI Chat, Thread, UserMessage, PromptField, attachments, suggestions, response status and feedback.
- Native Spectrum 2 list, search, dialogs, and actions.
- Local in-memory conversation creation, selection, search, simulated streaming response, stop (preserving partial output), and copy.
- Attachments are selected locally; sent messages use native AttachmentGrid with file-type previews and accessible filenames, not uploaded content. No AI request or workspace data access occurs.
- Conversation state is not persisted and resets on reload. The current conversation is view state on the single route.
- Model selection, tool integration, advanced history actions, and shared role context are deferred.

This baseline keeps existing global navigation on mobile. Responsive layout and accessibility require browser validation.
