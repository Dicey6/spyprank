# Spanish Chat UI

This package contains the finished Spanish chat-list mockup from the preview.

## Included

- `SpanishChat.tsx` — the complete React component used for the mockup
- `reference.jpeg` — the original visual reference

The component includes its own styling and interaction behavior:

- Four-second Spanish server-update loading state
- Spanish chat list with profile photos and longer previews
- Search filtering
- Chat permission overlay with blurred content
- Mobile bottom navigation feedback

## Use

Copy `SpanishChat.tsx` into a React or Vite project and render the exported
`SpanishChat` component. The component expects `lucide-react` to be installed.
The profile photos use public Unsplash image URLs, so an internet connection is
needed for the portraits to load.