# ExeptionalCrew Record Label App - Frontend Proposal Plan

## 1. Design Concept to Reuse from `biglogisticss`

The reference app is a strong mobile-first shell:

- Single-page layout inside a centered device frame
- Sticky header with brand mark, current screen title, role switch, and theme toggle
- Role-based views rendered in one app shell
- Bottom navigation for quick switching
- Compact cards, metric tiles, chips, and stacked content blocks
- Soft gradients, rounded corners, blurred surfaces, and dark/light theme support
- Heavy use of Bootstrap + Bootstrap Icons with custom CSS variables

The new record label preview should keep that same product feel, but swap the logistics language for music, artists, fans, releases, video, chat, and admin tools.

## 2. Product Goal

Build a production-ready looking frontend-only web app that feels like a mobile music app and a record label operations portal at the same time.

The demo should show three experiences:

- Fan / customer view
- Artist view
- Admin view

It should present the label as active, premium, and operational, even though it is only a static frontend preview.

## 3. Core App Structure

### Shell

- Full-height mobile app container
- Top header with label logo, active screen title, and utilities
- Bottom nav with role-specific tabs
- Smooth in-app view switching without page reloads
- Optional device preview frame on desktop

### Global UI Patterns

- Dark and light theme toggle
- Rounded cards and sheets
- Sticky action bars where needed
- Floating audio bar / mini player
- Chat drawer or compact messaging panel
- Toast notifications for demo actions

## 4. Role Experience

### Fan / Customer POV

Primary purpose: discover, listen, watch, buy, follow, and engage.

Main tabs:

- Home
- Discover
- Music
- Video
- Community
- Events
- Store
- Account

### Artist POV

Primary purpose: manage profile, uploads, fan interaction, bookings, and earnings.

Main tabs:

- Dashboard
- Uploads
- Releases
- Chat
- Analytics
- Store
- Booking
- Settings

### Admin POV

Primary purpose: label oversight, publishing, moderation, scheduling, and business management.

Main tabs:

- Overview
- Content
- Artists
- Users
- Revenue
- Calendar
- Messages
- Settings

## 5. Page Map

### Public / Home

- Hero label banner
- Featured artists
- Latest releases
- Trending songs
- New videos
- Upcoming events
- Featured playlists
- News and announcements
- Newsletter signup

### Artist Mini-Site

- Artist biography
- Gallery
- Discography
- Music videos
- Social links
- Upcoming shows
- Merchandise
- Fan club signup
- Booking/contact request

### Music

- Audio player
- Song previews
- Full streaming states
- Playlists
- Albums
- Singles
- Recently played
- Favorites
- Share actions

### Video Center

- Music videos
- Behind-the-scenes clips
- Interviews
- Live performances
- Video playlists
- Embedded stream cards

### Release Pages

- Cover art
- Track listing
- Credits
- Lyrics
- Producer info
- Streaming links
- Download links
- Share tools

### Fan Accounts

- Register
- Login
- Saved items
- Follow artists
- Playlist builder
- Notification settings
- Purchase history

### Events

- Event list
- Calendar strip
- Venue details
- Ticket CTA
- RSVP state
- Reminder toggle

### Store

- Merch catalog
- Product cards
- Cart drawer
- Checkout preview
- Order tracking

### Community

- Comments
- Announcements
- Discussion threads
- Fan-generated posts
- Polls and voting
- Contest cards

### News / Blog

- Release news
- Artist updates
- Tour announcements
- Interviews
- Press notes

### Search / Discovery

- Search artists
- Search songs
- Search albums
- Search events
- Search merch
- Similar artists
- Recommended content
- Trending filters

### Direct Communication

- In-app chat
- Newsletter signup
- Push notification style feed
- SMS/email alert mockups

### Booking / Business Enquiries

- Booking request form
- Partnership request form
- Sponsorship form
- Media request form

### Membership / Support

- Fan club membership tiers
- Exclusive content teaser
- Early access messaging
- VIP ticket mockups
- Tip / support cards

## 6. Frontend Architecture

### Tech Stack

- HTML
- CSS
- JavaScript
- Bootstrap 5
- Bootstrap Icons

### Data Approach

- Use local mock data objects for artists, releases, playlists, events, orders, chat threads, and notifications
- Use render functions to generate each screen
- Keep all demo interactions client-side

### State Model

- Active role
- Active tab
- Selected artist
- Selected release
- Selected media item
- Cart items
- Favorites
- Chat thread
- Auth state
- Theme state

## 7. Component Plan

Build reusable pieces first:

- App shell
- Header
- Bottom nav
- Role tabs
- Hero banner
- Metric cards
- Media cards
- Track list rows
- Artist cards
- Event cards
- Store product cards
- Chat bubbles
- Upload cards
- Notification toasts
- Mini player
- Modal sheet / drawer

## 8. Functional Demo Interactions

Even without a backend, the frontend should simulate real app behavior:

- Sign in / sign up flows
- Role switching
- Browse and search
- Favorite and follow actions
- Open artist mini-sites
- Play audio previews
- Open video overlays
- Add merch to cart
- Submit booking requests
- Send chat messages
- Trigger upload progress states
- Show notifications and unread badges

## 9. Visual Direction

The app should feel like a premium music product, not an admin dashboard.

Suggested direction:

- Deep charcoal base with warm accent color
- Neon or metallic highlight for music energy
- Large album-art driven hero sections
- Rounded glass cards
- Animated equalizer, waveform, or spotlight motifs
- Strong typography hierarchy with short, punchy copy

## 10. Build Phases

### Phase 1: Shell and System

- Create the mobile shell
- Add theming
- Add bottom navigation
- Add reusable components
- Wire demo state

### Phase 2: Public and Fan Experience

- Home page
- Artist pages
- Music player
- Video center
- Releases
- Events
- Store

### Phase 3: Artist Workspace

- Artist dashboard
- Upload flows
- Chat
- Release management
- Analytics preview
- Booking requests

### Phase 4: Admin Workspace

- Admin overview
- Content moderation
- Artist management
- User management
- Revenue cards
- Scheduling / calendar
- Message center

### Phase 5: Polish

- Motion
- Empty states
- Badges and alerts
- Responsive tuning
- Accessibility pass
- Content cleanup

## 11. Deliverables

- One polished frontend-only mobile app preview
- One role-based app shell
- Fan, artist, and admin screen sets
- Demo data and interactions
- Responsive desktop preview mode

## 12. Implementation Note

Keep copy short and actionable. The app should communicate a working label ecosystem through visual structure, content density, and interaction patterns rather than long explanations.
