# Specification

## Summary
**Goal:** Build a modern media-sharing social app on the Internet Computer with Internet Identity-only authentication, user profiles with public/private visibility, following (including private follow requests), and image/≤30s video posting with privacy-aware viewing.

**Planned changes:**
- Add an authenticated app shell using Internet Identity (sign in/out, show principal when signed in) and gate all social features behind authentication.
- Implement persisted user profiles keyed by principal (display name, optional bio, optional avatar, public/private visibility) with create/edit UI.
- Implement follow/unfollow, follower/following lists, and private-profile follow requests with approve/deny workflow.
- Implement posting with media uploads (images and videos up to 30 seconds) stored on the Internet Computer, with post metadata (author, timestamp, media type, optional caption).
- Enforce access control for viewing private profiles and posts (owner + approved followers only) with restricted-state UI for non-approved viewers.
- Create core screens and navigation: Home feed, Explore/User search, Profile (self/others), Upload flow, Settings (edit profile + privacy + sign out).
- Apply a coherent visual theme/design system across screens with a primary palette that is not blue/purple.
- Add basic validation and error handling (profile updates, follow requests/approvals, file type + video duration checks) with English user-facing errors and loading states.

**User-visible outcome:** Users can sign in with Internet Identity, create a public or private profile, follow others (requesting access for private accounts), upload image or ≤30s video posts with captions, browse feeds/search users, and view profiles/posts according to privacy rules, all with consistent styling and clear errors/loading states.
