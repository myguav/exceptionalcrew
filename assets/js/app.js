(function () {
  const STORAGE_KEY = "exeptionalcrew.label.preview.v1";
  const root = document.documentElement;
  const audio = document.getElementById("audioEngine");
  const appMain = document.getElementById("appMain");
  const authView = document.getElementById("authView");
  const screenHost = document.getElementById("screenHost");
  const roleTabs = document.getElementById("roleTabs");
  const bottomNav = document.getElementById("bottomNav");
  const miniPlayerHost = document.getElementById("miniPlayerHost");
  const overlayHost = document.getElementById("overlayHost");
  const modalHost = document.getElementById("modalHost");
  const toastHost = document.getElementById("toastHost");
  const screenTitle = document.getElementById("screenTitle");
  const themeToggle = document.getElementById("themeToggle");
  const notifyButton = document.getElementById("notifyButton");

  let activeModal = null;

  const currency = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  });

  const dateShort = new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric"
  });

  const dateLong = new Intl.DateTimeFormat("en-NG", {
    weekday: "short",
    month: "short",
    day: "numeric"
  });

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        theme: saved.theme || "night",
        authenticated: saved.authenticated || false,
        role: saved.role || "fan",
        authMode: saved.authMode || "login",
        view: saved.view || "fan-home",
        activeArtistId: saved.activeArtistId || "artist-nala",
        activeReleaseId: saved.activeReleaseId || "release-after-hours",
        activeEventId: saved.activeEventId || "event-rooftop",
        activeVideoId: saved.activeVideoId || "video-night-call",
        activeTrackId: saved.activeTrackId || "track-midnight-call",
        artistTab: saved.artistTab || "music",
        discoverQuery: saved.discoverQuery || "",
        searchQuery: saved.searchQuery || "",
        drawer: null,
        notifications: saved.notifications || [],
        favoriteTrackIds: saved.favoriteTrackIds || ["track-midnight-call"],
        followArtistIds: saved.followArtistIds || ["artist-nala"],
        playlistTrackIds: saved.playlistTrackIds || ["track-midnight-call", "track-city-fever"],
        cartIds: saved.cartIds || ["merch-hoodie"],
        recentViews: saved.recentViews || [],
        recentlyPlayedIds: saved.recentlyPlayedIds || ["track-midnight-call"],
        messageDraft: "",
        communityDraft: "",
        bookingDraft: "",
        uploadProgress: saved.uploadProgress || {
          audio: 74,
          video: 52,
          artwork: 89
        },
        notificationPrefs: saved.notificationPrefs || {
          email: true,
          push: true,
          sms: false,
          releases: true,
          events: true
        },
        accountMode: saved.accountMode || "login",
        fanPollVote: saved.fanPollVote || null,
        communityFilter: saved.communityFilter || "All",
        musicFilter: saved.musicFilter || "All"
      };
    } catch (error) {
      return {
        theme: "night",
        authenticated: false,
        role: "fan",
        authMode: "login",
        view: "fan-home",
        activeArtistId: "artist-nala",
        activeReleaseId: "release-after-hours",
        activeEventId: "event-rooftop",
        activeVideoId: "video-night-call",
        activeTrackId: "track-midnight-call",
        artistTab: "music",
        discoverQuery: "",
        searchQuery: "",
        drawer: null,
        notifications: [],
        favoriteTrackIds: ["track-midnight-call"],
        followArtistIds: ["artist-nala"],
        playlistTrackIds: ["track-midnight-call", "track-city-fever"],
        cartIds: ["merch-hoodie"],
        recentViews: [],
        recentlyPlayedIds: ["track-midnight-call"],
        messageDraft: "",
        communityDraft: "",
        bookingDraft: "",
        uploadProgress: {
          audio: 74,
          video: 52,
          artwork: 89
        },
        notificationPrefs: {
          email: true,
          push: true,
          sms: false,
          releases: true,
          events: true
        },
        accountMode: "login",
        fanPollVote: null,
        communityFilter: "All",
        musicFilter: "All"
      };
    }
  }

  const state = loadState();

  function persistState() {
    const snapshot = {
      theme: state.theme,
      authenticated: state.authenticated,
      role: state.role,
      authMode: state.authMode,
      view: state.view,
      activeArtistId: state.activeArtistId,
      activeReleaseId: state.activeReleaseId,
      activeEventId: state.activeEventId,
      activeVideoId: state.activeVideoId,
      activeTrackId: state.activeTrackId,
      artistTab: state.artistTab,
      discoverQuery: state.discoverQuery,
      searchQuery: state.searchQuery,
      notifications: state.notifications.slice(0, 8),
      favoriteTrackIds: state.favoriteTrackIds,
      followArtistIds: state.followArtistIds,
      playlistTrackIds: state.playlistTrackIds,
      cartIds: state.cartIds,
      recentViews: state.recentViews.slice(0, 8),
      recentlyPlayedIds: state.recentlyPlayedIds.slice(0, 8),
      uploadProgress: state.uploadProgress,
      notificationPrefs: state.notificationPrefs,
      accountMode: state.accountMode,
      fanPollVote: state.fanPollVote,
      communityFilter: state.communityFilter,
      musicFilter: state.musicFilter
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  }

  function $(selector, scope = document) {
    return scope.querySelector(selector);
  }

  function $$ (selector, scope = document) {
    return Array.from(scope.querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function esc(text) {
    return escapeHtml(text);
  }

  function money(amount) {
    return currency.format(amount);
  }

  function shortDate(value) {
    return dateShort.format(new Date(value));
  }

  function longDate(value) {
    return dateLong.format(new Date(value));
  }

  function initials(name) {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }

  function makeArt(title, colors, subtitle, symbol) {
    const [a, b, c] = colors;
    const safeTitle = escapeHtml(title);
    const safeSubtitle = escapeHtml(subtitle || "");
    const safeSymbol = escapeHtml(symbol || "EC");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-label="${safeTitle}">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${a}"/>
            <stop offset="55%" stop-color="${b}"/>
            <stop offset="100%" stop-color="${c}"/>
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="36%" r="72%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
            <stop offset="70%" stop-color="#ffffff" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="800" fill="#080b11"/>
        <rect width="800" height="800" rx="0" fill="url(#bg)" opacity="0.98"/>
        <circle cx="128" cy="136" r="246" fill="url(#glow)"/>
        <circle cx="688" cy="188" r="164" fill="#ffffff" opacity="0.08"/>
        <circle cx="622" cy="592" r="164" fill="#ffffff" opacity="0.06"/>
        <path d="M0 144L800 0V116L0 264Z" fill="#ffffff" opacity="0.08"/>
        <path d="M0 652C158 560 264 534 404 602S638 714 800 630V800H0Z" fill="#080b11" opacity="0.18"/>
        <path d="M80 612C200 534 290 510 412 548S618 646 736 586" fill="none" stroke="#ffffff" stroke-opacity="0.36" stroke-width="16" stroke-linecap="round"/>
        <path d="M94 642C220 564 302 540 416 572S612 682 716 626" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="10" stroke-linecap="round"/>
        <path d="M184 232C262 188 346 176 426 214S592 296 684 248" fill="none" stroke="url(#shine)" stroke-width="16" stroke-linecap="round" opacity="0.7"/>
        <rect x="54" y="58" width="242" height="44" rx="22" fill="#fff" opacity="0.14"/>
        <text x="72" y="88" fill="#fff" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="800" letter-spacing="5">${safeSubtitle}</text>
        <text x="58" y="682" fill="#fff" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="900">${safeTitle}</text>
        <text x="58" y="744" fill="#fff" fill-opacity="0.86" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="4">${safeSymbol}</text>
      </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function pushNote(title, message, icon = "bi-bell") {
    state.notifications.unshift({
      id: `note-${Date.now()}`,
      title,
      message,
      icon,
      time: new Date().toISOString()
    });
    state.notifications = state.notifications.slice(0, 8);
    persistState();
    render();
    showToast(title, message, icon);
  }

  function showToast(title, message, icon = "bi-bell") {
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.innerHTML = `
      <i class="bi ${icon}" aria-hidden="true"></i>
      <div>
        <strong class="d-block">${esc(title)}</strong>
        <span class="muted-copy">${esc(message)}</span>
      </div>
    `;
    toastHost.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function currentArtist() {
    return artists.find((item) => item.id === state.activeArtistId) || artists[0];
  }

  function currentRelease() {
    return releases.find((item) => item.id === state.activeReleaseId) || releases[0];
  }

  function currentEvent() {
    return events.find((item) => item.id === state.activeEventId) || events[0];
  }

  function currentVideo() {
    return videos.find((item) => item.id === state.activeVideoId) || videos[0];
  }

  function currentTrack() {
    return tracks.find((item) => item.id === state.activeTrackId) || tracks[0];
  }

  function currentDrawerItems() {
    if (state.drawer === "notifications") {
      return state.notifications;
    }
    if (state.drawer === "cart") {
      return state.cartIds.map((id) => merch.find((item) => item.id === id)).filter(Boolean);
    }
    return [];
  }

  function defaultView(role) {
    if (role === "artist") return "artist-dashboard";
    if (role === "admin") return "admin-overview";
    return "fan-home";
  }

  function roleLabel(role) {
    return role === "fan" ? "Fan" : role === "artist" ? "Artist" : "Admin";
  }

  function screenLabel(view) {
    return screenTitles[view] || "Preview";
  }

  function routeBelongsToRole(view, role) {
    const shared = [
      "artist-profile",
      "release-detail",
      "event-detail",
      "search",
      "fan-checkout"
    ];
    if (shared.includes(view)) return true;
    return navByRole[role].some((item) => item.view === view) || view === `${role}-more`;
  }

  function setRole(role) {
    state.role = role;
    activeModal = null;
    if (!routeBelongsToRole(state.view, role)) {
      state.view = defaultView(role);
    }
    persistState();
    render(true);
  }

  function setView(view) {
    state.view = view;
    activeModal = null;
    if (view.startsWith("fan-") || view === "search" || view === "release-detail" || view === "event-detail" || view === "artist-profile" || view === "fan-checkout") {
      state.role = view.startsWith("artist-") ? "artist" : view.startsWith("admin-") ? "admin" : "fan";
    }
    persistState();
    render(true);
  }

  function setAuthMode(mode) {
    state.authMode = mode;
    persistState();
    render();
  }

  function openDrawer(type) {
    state.drawer = type;
    render();
  }

  function closeDrawer() {
    state.drawer = null;
    render();
  }

  function toggleTheme() {
    state.theme = state.theme === "night" ? "paper" : "night";
    persistState();
    render();
  }

  function setActiveArtist(id) {
    state.activeArtistId = id;
    state.recentViews = [{ type: "artist", id }, ...state.recentViews.filter((item) => !(item.type === "artist" && item.id === id))].slice(0, 6);
    persistState();
  }

  function setActiveRelease(id) {
    state.activeReleaseId = id;
    state.recentViews = [{ type: "release", id }, ...state.recentViews.filter((item) => !(item.type === "release" && item.id === id))].slice(0, 6);
    persistState();
  }

  function setActiveEvent(id) {
    state.activeEventId = id;
    state.recentViews = [{ type: "event", id }, ...state.recentViews.filter((item) => !(item.type === "event" && item.id === id))].slice(0, 6);
    persistState();
  }

  function setActiveVideo(id) {
    state.activeVideoId = id;
    state.recentViews = [{ type: "video", id }, ...state.recentViews.filter((item) => !(item.type === "video" && item.id === id))].slice(0, 6);
    persistState();
  }

  function setTrack(id, autoplay = true) {
    state.activeTrackId = id;
    if (!state.recentlyPlayedIds.includes(id)) {
      state.recentlyPlayedIds.unshift(id);
      state.recentlyPlayedIds = state.recentlyPlayedIds.slice(0, 6);
    }
    persistState();
    audio.src = demoAudioUrl;
    audio.currentTime = 0;
    audio.loop = true;
    if (autoplay) {
      audio.play().catch(() => {});
    }
    render();
  }

  function togglePlay(id) {
    const track = tracks.find((item) => item.id === id);
    if (!track) return;
    if (state.activeTrackId !== id) {
      setTrack(id, false);
    }
    if (audio.paused) {
      audio.play().catch(() => {});
      pushNote("Playing", `${track.title} is now live in the preview player.`, "bi-play-circle");
    } else {
      audio.pause();
      pushNote("Paused", `${track.title} playback paused.`, "bi-pause-circle");
    }
    render();
  }

  function toggleFavoriteTrack(id) {
    if (state.favoriteTrackIds.includes(id)) {
      state.favoriteTrackIds = state.favoriteTrackIds.filter((item) => item !== id);
      showToast("Removed", "Track removed from favorites.", "bi-heart");
    } else {
      state.favoriteTrackIds = [id, ...state.favoriteTrackIds];
      showToast("Saved", "Track added to favorites.", "bi-heart-fill");
    }
    persistState();
    render();
  }

  function toggleFollowArtist(id) {
    if (state.followArtistIds.includes(id)) {
      state.followArtistIds = state.followArtistIds.filter((item) => item !== id);
      showToast("Unfollowed", "Artist removed from your following list.", "bi-person-dash");
    } else {
      state.followArtistIds = [id, ...state.followArtistIds];
      showToast("Following", "Artist added to your feed.", "bi-person-plus");
    }
    persistState();
    render();
  }

  function toggleCart(id) {
    if (state.cartIds.includes(id)) {
      state.cartIds = state.cartIds.filter((item) => item !== id);
      showToast("Removed", "Item removed from cart.", "bi-cart-dash");
    } else {
      state.cartIds = [...state.cartIds, id];
      showToast("Added", "Item added to cart.", "bi-cart-plus");
    }
    persistState();
    render();
  }

  function toggleReminder(id) {
    const event = events.find((item) => item.id === id);
    if (!event) return;
    event.reminder = !event.reminder;
    pushNote(event.reminder ? "Reminder on" : "Reminder off", `${event.title} reminder updated.`, "bi-alarm");
  }

  function toggleRsvp(id) {
    const event = events.find((item) => item.id === id);
    if (!event) return;
    event.rsvp = !event.rsvp;
    pushNote(event.rsvp ? "RSVP saved" : "RSVP removed", `${event.title} RSVP updated.`, "bi-calendar-heart");
  }

  function shareText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast("Copied", `${label} copied to clipboard.`, "bi-share");
      }).catch(() => {
        showToast("Share", label, "bi-share");
      });
      return;
    }
    showToast("Share", label, "bi-share");
  }

  function submitAuth(event) {
    event.preventDefault();
    state.authenticated = true;
    state.role = state.authMode === "admin" ? "admin" : state.authMode === "artist" ? "artist" : "fan";
    state.view = defaultView(state.role);
    persistState();
    render(true);
    pushNote("Welcome back", `Opened ${roleLabel(state.role)} preview.`, "bi-door-open");
  }

  function switchAuthMode(mode) {
    state.authMode = mode;
    if (mode !== "login") {
      state.role = mode;
    }
    persistState();
    render();
  }

  function submitNewsletter(event) {
    event.preventDefault();
    const input = event.target.querySelector("[name='newsletter']");
    const email = input ? input.value.trim() : "";
    if (!email) return;
    pushNote("Newsletter joined", `${email} will receive label drops and announcements.`, "bi-envelope-paper");
    event.target.reset();
  }

  function submitCommunity(event) {
    event.preventDefault();
    const input = event.target.querySelector("[name='community']");
    const text = input ? input.value.trim() : "";
    if (!text) return;
    communityThreads.unshift({
      id: `fan-${Date.now()}`,
      author: "You",
      title: "Fan post",
      text,
      reactions: 0,
      kind: "Fan content"
    });
    state.communityDraft = "";
    persistState();
    render();
    pushNote("Posted", "Your fan post is now in the community feed.", "bi-chat-heart");
  }

  function submitBooking(event) {
    event.preventDefault();
    const fields = new FormData(event.target);
    const name = fields.get("name") || "Booking request";
    state.bookingDraft = "";
    pushNote("Request sent", `${name} submitted to the label team.`, "bi-send");
    event.target.reset();
  }

  function submitEnquiry(event) {
    event.preventDefault();
    const fields = new FormData(event.target);
    const type = fields.get("type") || "Enquiry";
    pushNote("Enquiry sent", `${type} will be reviewed by the team.`, "bi-inbox");
    event.target.reset();
  }

  function savePlaylist(event) {
    event.preventDefault();
    const trackId = event.target.querySelector("[name='playlistTrack']")?.value || currentTrack().id;
    if (!state.playlistTrackIds.includes(trackId)) {
      state.playlistTrackIds = [trackId, ...state.playlistTrackIds];
    }
    persistState();
    render();
    pushNote("Playlist updated", `${trackById(trackId).title} added to your playlist builder.`, "bi-music-note-list");
  }

  function simulateUpload(kind) {
    const progress = Math.min(100, (state.uploadProgress[kind] || 0) + 8);
    state.uploadProgress[kind] = progress;
    persistState();
    render();
    if (progress >= 100) {
      pushNote("Upload complete", `${kind} upload is ready for review.`, "bi-upload");
    }
  }

  function votePoll(option) {
    state.fanPollVote = option;
    persistState();
    render();
    pushNote("Vote cast", `You voted for ${option}.`, "bi-check2-circle");
  }

  function trackById(id) {
    return tracks.find((item) => item.id === id) || tracks[0];
  }

  function artistById(id) {
    return artists.find((item) => item.id === id) || artists[0];
  }

  function releaseById(id) {
    return releases.find((item) => item.id === id) || releases[0];
  }

  function eventById(id) {
    return events.find((item) => item.id === id) || events[0];
  }

  function videoById(id) {
    return videos.find((item) => item.id === id) || videos[0];
  }

  function merchById(id) {
    return merch.find((item) => item.id === id) || merch[0];
  }

  function playlistById(id) {
    return playlists.find((item) => item.id === id) || playlists[0];
  }

  function isFavorite(id) {
    return state.favoriteTrackIds.includes(id);
  }

  function isFollowing(id) {
    return state.followArtistIds.includes(id);
  }

  function isInCart(id) {
    return state.cartIds.includes(id);
  }

  function activeAudioPercent() {
    if (!audio.duration || !Number.isFinite(audio.duration)) return 0;
    return Math.min(100, Math.round((audio.currentTime / audio.duration) * 100));
  }

  function currentPlaybackLabel() {
    const track = currentTrack();
    if (!track) return "No track selected";
    return audio.paused ? "Paused" : "Playing";
  }

  function renderRoleTabs() {
    const roles = [
      { id: "fan", label: "Fan", icon: "bi-people" },
      { id: "artist", label: "Artist", icon: "bi-mic" },
      { id: "admin", label: "Admin", icon: "bi-shield-lock" }
    ];
    roleTabs.innerHTML = roles.map((role) => `
      <button class="role-tab ${state.role === role.id ? "active" : ""}" type="button" data-action="set-role" data-role="${role.id}">
        <i class="bi ${role.icon}" aria-hidden="true"></i>
        <span>${role.label}</span>
      </button>
    `).join("");
  }

  const navByRole = {
    fan: [
      { view: "fan-home", label: "Home", icon: "bi-house" },
      { view: "fan-discover", label: "Discover", icon: "bi-compass" },
      { view: "fan-music", label: "Music", icon: "bi-play-btn" },
      { view: "fan-video", label: "Video", icon: "bi-camera-reels" },
      { view: "fan-more", label: "More", icon: "bi-grid" }
    ],
    artist: [
      { view: "artist-dashboard", label: "Dash", icon: "bi-speedometer2" },
      { view: "artist-uploads", label: "Upload", icon: "bi-upload" },
      { view: "artist-releases", label: "Releases", icon: "bi-disc" },
      { view: "artist-chat", label: "Chat", icon: "bi-chat-dots" },
      { view: "artist-more", label: "More", icon: "bi-grid" }
    ],
    admin: [
      { view: "admin-overview", label: "Overview", icon: "bi-grid-1x2" },
      { view: "admin-content", label: "Content", icon: "bi-journal-richtext" },
      { view: "admin-artists", label: "Artists", icon: "bi-people" },
      { view: "admin-revenue", label: "Revenue", icon: "bi-cash-coin" },
      { view: "admin-more", label: "More", icon: "bi-grid" }
    ]
  };

  const screenTitles = {
    "fan-home": "Home",
    "fan-discover": "Discover",
    "fan-music": "Music",
    "fan-video": "Video",
    "fan-community": "Community",
    "fan-events": "Events",
    "fan-store": "Store",
    "fan-account": "Account",
    "fan-news": "News",
    "fan-support": "Support",
    "fan-communications": "Alerts",
    "fan-checkout": "Checkout",
    "fan-more": "More",
    "artist-dashboard": "Dashboard",
    "artist-uploads": "Uploads",
    "artist-releases": "Releases",
    "artist-chat": "Chat",
    "artist-analytics": "Analytics",
    "artist-booking": "Enquiries",
    "artist-store": "Merch",
    "artist-profile": "Artist",
    "artist-more": "More",
    "admin-overview": "Overview",
    "admin-content": "Content",
    "admin-artists": "Artists",
    "admin-users": "Users",
    "admin-revenue": "Revenue",
    "admin-calendar": "Calendar",
    "admin-messages": "Messages",
    "admin-settings": "Settings",
    "admin-more": "More",
    "release-detail": "Release",
    "event-detail": "Event",
    "search": "Search"
  };

  const artists = [
    {
      id: "artist-nala",
      name: "Nala Wave",
      genre: "Afro-fusion",
      bio: "Nala Wave blends city pop, soul, and percussive Afrobeats into warm, late-night records built for streaming, sync, and stage moments.",
      city: "Lagos",
      followers: "2.4M",
      monthListeners: "840K",
      color: ["#ff6b4a", "#ffd166", "#6d4a8a"],
      socials: ["Instagram", "TikTok", "YouTube", "X"],
      shows: ["event-rooftop", "event-all-night"],
      merch: ["merch-hoodie", "merch-cap"],
      tracks: ["track-midnight-call", "track-city-fever", "track-slow-burn"],
      videos: ["video-night-call", "video-backstage"],
      art: makeArt("Nala Wave", ["#ff6b4a", "#ff9f68", "#5b3247"], "NALA", "NW")
    },
    {
      id: "artist-kairo",
      name: "Kairo Twin",
      genre: "Alt-pop",
      bio: "Kairo Twin writes high-contrast pop records with club edges, glossy hooks, and visual concepts that travel well into video and branded content.",
      city: "Abuja",
      followers: "1.8M",
      monthListeners: "590K",
      color: ["#4b8cff", "#66e3c4", "#0f172a"],
      socials: ["Instagram", "TikTok", "Spotify", "Threads"],
      shows: ["event-city-lights"],
      merch: ["merch-poster", "merch-tee"],
      tracks: ["track-city-fever", "track-neon-prayer", "track-orbit"],
      videos: ["video-neon-prayer", "video-interview"],
      art: makeArt("Kairo Twin", ["#3667ff", "#66e3c4", "#132036"], "KAIRO", "KT")
    },
    {
      id: "artist-sani",
      name: "Sani Flame",
      genre: "Dancehall",
      bio: "Sani Flame anchors the label's street energy with chant-ready hooks, dance visuals, and a direct connection to fan communities and live events.",
      city: "Port Harcourt",
      followers: "1.2M",
      monthListeners: "420K",
      color: ["#ff9d42", "#ff6b4a", "#2b1621"],
      socials: ["Instagram", "TikTok", "YouTube", "Snapchat"],
      shows: ["event-pulse"],
      merch: ["merch-vinyl", "merch-tote"],
      tracks: ["track-pulse", "track-radiant", "track-loop"],
      videos: ["video-live-pulse", "video-bts-pulse"],
      art: makeArt("Sani Flame", ["#ff8b37", "#ff6b4a", "#2c1720"], "SANI", "SF")
    },
    {
      id: "artist-lune",
      name: "Lune Mercy",
      genre: "R&B",
      bio: "Lune Mercy delivers intimate vocals, polished visual storytelling, and premium fan experiences around exclusives, membership drops, and live sessions.",
      city: "Benin City",
      followers: "980K",
      monthListeners: "310K",
      color: ["#ffce70", "#ff7b88", "#342131"],
      socials: ["Instagram", "TikTok", "YouTube", "Facebook"],
      shows: ["event-intimate"],
      merch: ["merch-collector", "merch-poster"],
      tracks: ["track-soft-light", "track-afterglow", "track-private-room"],
      videos: ["video-afterglow", "video-live-intimate"],
      art: makeArt("Lune Mercy", ["#ffcd6e", "#ff7d8f", "#342131"], "LUNE", "LM")
    }
  ];

  const releases = [
    {
      id: "release-after-hours",
      artistId: "artist-nala",
      title: "After Hours",
      type: "EP",
      date: "2026-06-02",
      label: "Lead release",
      featured: true,
      licensed: true,
      cover: makeArt("After Hours", ["#ff6b4a", "#ffc35a", "#4d2f66"], "EP", "EC"),
      credits: "Written by Nala Wave. Mixed by Tobi Keys. Art direction by ExeptionalCrew Studio.",
      producer: "Tobi Keys",
      lyrics: "Late lights, soft sirens, no signal. We move in the glow...",
      streaming: ["Spotify", "Audiomack", "Boomplay"],
      download: "HQ MP3",
      tracks: [
        { id: "track-midnight-call", title: "Midnight Call", duration: "03:18", plays: "1.2M", licensed: true, mood: "Preview + full stream", vibe: "Lead single" },
        { id: "track-city-fever", title: "City Fever", duration: "02:54", plays: "874K", licensed: true, mood: "Full stream", vibe: "Club cut" },
        { id: "track-slow-burn", title: "Slow Burn", duration: "03:41", plays: "530K", licensed: false, mood: "Preview only", vibe: "Exclusive preview" }
      ]
    },
    {
      id: "release-neon-season",
      artistId: "artist-kairo",
      title: "Neon Season",
      type: "Album",
      date: "2026-05-18",
      label: "Album",
      featured: true,
      licensed: true,
      cover: makeArt("Neon Season", ["#3b73ff", "#66e3c4", "#14243b"], "ALBUM", "KT"),
      credits: "Recorded at Crew House. Production by Kairo Twin, Jide Miles, and Novea.",
      producer: "Jide Miles",
      lyrics: "Step into the pressure, turn the lens, keep shining...",
      streaming: ["Spotify", "Audiomack", "Boomplay", "Apple Music"],
      download: "Lossless / MP3",
      tracks: [
        { id: "track-neon-prayer", title: "Neon Prayer", duration: "03:05", plays: "940K", licensed: true, mood: "Single", vibe: "Main cut" },
        { id: "track-orbit", title: "Orbit", duration: "03:11", plays: "700K", licensed: true, mood: "Full stream", vibe: "Fan favorite" },
        { id: "track-skyline", title: "Skyline Echo", duration: "02:49", plays: "410K", licensed: false, mood: "Preview only", vibe: "Teaser" }
      ]
    },
    {
      id: "release-pulse",
      artistId: "artist-sani",
      title: "Pulse Tape",
      type: "Mixtape",
      date: "2026-04-30",
      label: "Street heat",
      featured: true,
      licensed: true,
      cover: makeArt("Pulse Tape", ["#ff9d42", "#ff6b4a", "#2a1620"], "TAPE", "SF"),
      credits: "Written and arranged by Sani Flame. Executive produced by ExeptionalCrew.",
      producer: "DJ Kreet",
      lyrics: "Bass on the wall, crowd on the move, no time to slow...",
      streaming: ["Audiomack", "Boomplay", "YouTube Music"],
      download: "MP3",
      tracks: [
        { id: "track-pulse", title: "Pulse", duration: "02:46", plays: "1.4M", licensed: true, mood: "Full stream", vibe: "Street anthem" },
        { id: "track-radiant", title: "Radiant", duration: "03:02", plays: "605K", licensed: true, mood: "Preview + full stream", vibe: "Club fuel" },
        { id: "track-loop", title: "Loop City", duration: "02:34", plays: "298K", licensed: false, mood: "Preview only", vibe: "Exclusive preview" }
      ]
    },
    {
      id: "release-afterglow",
      artistId: "artist-lune",
      title: "Afterglow Room",
      type: "EP",
      date: "2026-03-22",
      label: "Premium drop",
      featured: false,
      licensed: true,
      cover: makeArt("Afterglow", ["#ffce70", "#ff7b88", "#32203a"], "EP", "LM"),
      credits: "Written by Lune Mercy. Strings by Ayo Glass. Mixed at Crew House.",
      producer: "Ayo Glass",
      lyrics: "Hold the light close, let the night breathe slow...",
      streaming: ["Spotify", "Audiomack", "Boomplay", "Tidal"],
      download: "HQ MP3",
      tracks: [
        { id: "track-soft-light", title: "Soft Light", duration: "03:28", plays: "815K", licensed: true, mood: "Full stream", vibe: "Mood opener" },
        { id: "track-afterglow", title: "Afterglow", duration: "03:06", plays: "642K", licensed: true, mood: "Single", vibe: "Emotional lead" },
        { id: "track-private-room", title: "Private Room", duration: "03:49", plays: "352K", licensed: false, mood: "Preview only", vibe: "Vault track" }
      ]
    }
  ];

  const tracks = releases.flatMap((release) => release.tracks.map((track) => ({
    ...track,
    releaseId: release.id,
    artistId: release.artistId
  })));

  const videos = [
    {
      id: "video-night-call",
      artistId: "artist-nala",
      title: "Midnight Call",
      type: "Music video",
      source: "Official stream",
      duration: "03:24",
      views: "2.8M",
      art: makeArt("Midnight Call", ["#ff6b4a", "#ffc35a", "#4d2f66"], "VIDEO", "NW"),
      description: "Bright street visuals, label polish, and a hook built for repeat plays."
    },
    {
      id: "video-backstage",
      artistId: "artist-nala",
      title: "After Hours - BTS",
      type: "Behind the scenes",
      source: "Label vlog",
      duration: "07:08",
      views: "620K",
      art: makeArt("After Hours BTS", ["#10243d", "#ff6b4a", "#66e3c4"], "BTS", "NW"),
      description: "Shot on set with the creative director, stylists, and A&R team."
    },
    {
      id: "video-neon-prayer",
      artistId: "artist-kairo",
      title: "Neon Prayer",
      type: "Music video",
      source: "Premiere",
      duration: "03:11",
      views: "1.7M",
      art: makeArt("Neon Prayer", ["#3667ff", "#66e3c4", "#132036"], "VIDEO", "KT"),
      description: "Bold choreography and streaming-first framing for social clips."
    },
    {
      id: "video-interview",
      artistId: "artist-kairo",
      title: "Kairo Twin Interview",
      type: "Interview",
      source: "Label media",
      duration: "11:02",
      views: "410K",
      art: makeArt("Kairo Interview", ["#14395f", "#3667ff", "#66e3c4"], "INTERVIEW", "KT"),
      description: "Short-form answers on the album, live sets, and the next campaign."
    },
    {
      id: "video-live-pulse",
      artistId: "artist-sani",
      title: "Pulse Live",
      type: "Live performance",
      source: "Stage replay",
      duration: "05:18",
      views: "980K",
      art: makeArt("Pulse Live", ["#ff8c3b", "#ff6b4a", "#2a1620"], "LIVE", "SF"),
      description: "Festival-ready performance with a crowd-first camera plan."
    },
    {
      id: "video-live-intimate",
      artistId: "artist-lune",
      title: "Afterglow Session",
      type: "Live performance",
      source: "Private stream",
      duration: "04:51",
      views: "305K",
      art: makeArt("Afterglow Session", ["#ffce70", "#ff7b88", "#32203a"], "LIVE", "LM"),
      description: "Minimal session for premium fans, memberships, and replay sales."
    }
  ];

  const events = [
    {
      id: "event-rooftop",
      title: "ExeptionalCrew Rooftop Night",
      artistId: "artist-nala",
      venue: "Skyline Deck",
      city: "Lagos",
      date: "2026-07-12",
      time: "8:00 PM",
      price: 18000,
      tickets: "Sellout risk",
      art: makeArt("Rooftop Night", ["#ff6b4a", "#ffd166", "#16324d"], "EVENT", "EC"),
      details: "Label showcase, fan RSVP, ticket purchase, reminders, and merch bundle upsell.",
      reminder: true,
      rsvp: true
    },
    {
      id: "event-city-lights",
      title: "City Lights Live",
      artistId: "artist-kairo",
      venue: "Pulse Arena",
      city: "Abuja",
      date: "2026-07-24",
      time: "7:30 PM",
      price: 22000,
      tickets: "1.1K left",
      art: makeArt("City Lights", ["#3667ff", "#66e3c4", "#132036"], "TOUR", "KT"),
      details: "Concert calendar card, venue info, ticket purchase, and RSVP reminders.",
      reminder: false,
      rsvp: false
    },
    {
      id: "event-pulse",
      title: "Pulse After Dark",
      artistId: "artist-sani",
      venue: "Harbour Hall",
      city: "Port Harcourt",
      date: "2026-08-02",
      time: "9:00 PM",
      price: 15000,
      tickets: "Hot",
      art: makeArt("Pulse After Dark", ["#ff8c3b", "#ff6b4a", "#2a1620"], "SHOW", "SF"),
      details: "Dancehall room with fan voting, live requests, and event alerts.",
      reminder: true,
      rsvp: false
    },
    {
      id: "event-intimate",
      title: "Afterglow Private Room",
      artistId: "artist-lune",
      venue: "Crew House",
      city: "Benin City",
      date: "2026-08-18",
      time: "6:30 PM",
      price: 32000,
      tickets: "Members first",
      art: makeArt("Private Room", ["#ffce70", "#ff7b88", "#32203a"], "VIP", "LM"),
      details: "Membership-driven event with early access, private livestream replay, and tipping.",
      reminder: false,
      rsvp: true
    }
  ];

  const merch = [
    {
      id: "merch-hoodie",
      artistId: "artist-nala",
      title: "After Hours Hoodie",
      category: "Clothing",
      price: 28000,
      stock: "Low",
      art: makeArt("Hoodie", ["#ff6b4a", "#ff9d6b", "#4d2f66"], "SHOP", "NW"),
      featured: true
    },
    {
      id: "merch-cap",
      artistId: "artist-nala",
      title: "Crew Cap",
      category: "Caps",
      price: 12000,
      stock: "In stock",
      art: makeArt("Crew Cap", ["#202a39", "#ff6b4a", "#ffd166"], "SHOP", "EC"),
      featured: false
    },
    {
      id: "merch-poster",
      artistId: "artist-kairo",
      title: "Neon Season Poster",
      category: "Posters",
      price: 9000,
      stock: "In stock",
      art: makeArt("Poster", ["#3667ff", "#66e3c4", "#132036"], "SHOP", "KT"),
      featured: true
    },
    {
      id: "merch-tee",
      artistId: "artist-kairo",
      title: "Kairo Tee",
      category: "Clothing",
      price: 15000,
      stock: "Preorder",
      art: makeArt("Kairo Tee", ["#10243d", "#3667ff", "#66e3c4"], "SHOP", "KT"),
      featured: false
    },
    {
      id: "merch-vinyl",
      artistId: "artist-sani",
      title: "Pulse Tape Vinyl",
      category: "Albums",
      price: 24000,
      stock: "Limited",
      art: makeArt("Vinyl", ["#ff8c3b", "#ff6b4a", "#2a1620"], "SHOP", "SF"),
      featured: true
    },
    {
      id: "merch-tote",
      artistId: "artist-sani",
      title: "Street Tote",
      category: "Collectibles",
      price: 8000,
      stock: "In stock",
      art: makeArt("Tote", ["#ff8c3b", "#ffd166", "#2a1620"], "SHOP", "SF"),
      featured: false
    },
    {
      id: "merch-collector",
      artistId: "artist-lune",
      title: "Afterglow Collector Pack",
      category: "Collectibles",
      price: 36000,
      stock: "Members",
      art: makeArt("Collector", ["#ffce70", "#ff7b88", "#32203a"], "SHOP", "LM"),
      featured: true
    }
  ];

  const playlists = [
    {
      id: "playlist-night-drive",
      title: "Night Drive",
      type: "Featured playlist",
      art: makeArt("Night Drive", ["#ff6b4a", "#66e3c4", "#0f172a"], "PLAY", "EC"),
      trackIds: ["track-midnight-call", "track-city-fever", "track-orbit"]
    },
    {
      id: "playlist-late-bloom",
      title: "Late Bloom",
      type: "Fan favorite",
      art: makeArt("Late Bloom", ["#ffce70", "#ff7b88", "#32203a"], "PLAY", "LM"),
      trackIds: ["track-soft-light", "track-afterglow", "track-private-room"]
    },
    {
      id: "playlist-label-first",
      title: "Label First Plays",
      type: "Editorial",
      art: makeArt("Label First", ["#3667ff", "#66e3c4", "#132036"], "PLAY", "KT"),
      trackIds: ["track-neon-prayer", "track-pulse", "track-radiant"]
    }
  ];

  const news = [
    {
      id: "news-1",
      title: "Nala Wave drops After Hours this Friday",
      tag: "New release",
      date: "2026-06-16",
      text: "The EP ships with premium art, streaming links, and a companion visual campaign."
    },
    {
      id: "news-2",
      title: "Rooftop Night opens fan RSVP early access",
      tag: "Events",
      date: "2026-06-15",
      text: "Label members get early tickets, reminders, and merch bundle access."
    },
    {
      id: "news-3",
      title: "Kairo Twin unveils Neon Season visual pack",
      tag: "Interview",
      date: "2026-06-13",
      text: "Press notes, interviews, and social-ready clips are now in the blog feed."
    },
    {
      id: "news-4",
      title: "Private livestream membership opens for Lune Mercy",
      tag: "Membership",
      date: "2026-06-12",
      text: "Exclusive content, early access, and premium replay views are active."
    },
    {
      id: "news-5",
      title: "ExeptionalCrew announces summer tour dates",
      tag: "Tour",
      date: "2026-06-11",
      text: "City-by-city tour announcements now live for event reminders and ticket drops."
    },
    {
      id: "news-6",
      title: "New press release for After Hours campaign",
      tag: "Press",
      date: "2026-06-10",
      text: "Official press release, media quote pack, and label announcement are now published."
    }
  ];

  const communityThreads = [
    {
      id: "thread-1",
      author: "Maya",
      title: "Best track on After Hours?",
      text: "Vote and drop a comment. I'm between Midnight Call and Slow Burn.",
      reactions: 48,
      kind: "Discussion"
    },
    {
      id: "thread-2",
      author: "Crew Admin",
      title: "Contest: design the next fan poster",
      text: "Fan-generated artwork gets featured on the store page and in merch bundles.",
      reactions: 23,
      kind: "Contest"
    },
    {
      id: "thread-3",
      author: "Nala Wave",
      title: "Label announcement",
      text: "New release, new clip, and a live session replay this weekend.",
      reactions: 91,
      kind: "Announcement"
    }
  ];

  const polls = [
    {
      id: "poll-1",
      title: "Which preview should go to the homepage?",
      options: ["Midnight Call", "Neon Prayer", "Pulse", "Afterglow"]
    }
  ];

  const memberships = [
    {
      id: "tier-crew",
      name: "Crew Member",
      price: 2500,
      perks: ["Early drops", "Limited comments", "Newsletter"],
      badge: "Starter"
    },
    {
      id: "tier-vip",
      name: "VIP Pass",
      price: 12000,
      perks: ["Exclusive videos", "Pre-sale tickets", "Private livestreams"],
      badge: "Best value"
    },
    {
      id: "tier-circle",
      name: "Inner Circle",
      price: 35000,
      perks: ["Meetups", "Crowdfunding votes", "Direct support access"],
      badge: "Premium"
    }
  ];

  const supportCampaigns = [
    {
      id: "camp-1",
      title: "Tip the artist",
      goal: 1000000,
      raised: 640000,
      text: "One-off tips to support sessions, video shoots, and live production."
    },
    {
      id: "camp-2",
      title: "Crowdfund the tour bus",
      goal: 5000000,
      raised: 2720000,
      text: "Fan contributions for travel, crew, and premium backstage content."
    }
  ];

  const orders = [
    {
      id: "order-1007",
      title: "After Hours Hoodie",
      status: "Packed",
      amount: 28000,
      date: "2026-06-14",
      tracking: "EC-448291"
    },
    {
      id: "order-1008",
      title: "Rooftop Night ticket",
      status: "Confirmed",
      amount: 18000,
      date: "2026-06-15",
      tracking: "EC-448392"
    }
  ];

  const alerts = [
    {
      id: "alert-1",
      title: "Release alert",
      text: "After Hours drops in 2 days.",
      icon: "bi-broadcast-pin"
    },
    {
      id: "alert-2",
      title: "Event reminder",
      text: "Rooftop Night is available for RSVP.",
      icon: "bi-calendar-event"
    },
    {
      id: "alert-3",
      title: "Premium video",
      text: "Private Room replay unlocked for members.",
      icon: "bi-camera-reels"
    }
  ];

  function buildWavePoints() {
    const bars = Array.from({ length: 24 }, (_, index) => {
      const height = 26 + ((index * 17) % 68);
      return `<span style="height:${height}%"></span>`;
    });
    return bars.join("");
  }

  function demoAudioData() {
    const sampleRate = 22050;
    const seconds = 10;
    const samples = sampleRate * seconds;
    const bytesPerSample = 2;
    const buffer = new ArrayBuffer(44 + samples * bytesPerSample);
    const view = new DataView(buffer);
    const writeString = (offset, value) => {
      for (let i = 0; i < value.length; i += 1) {
        view.setUint8(offset + i, value.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + samples * bytesPerSample, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * bytesPerSample, true);
    view.setUint16(32, bytesPerSample, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, samples * bytesPerSample, true);
    const freqs = [220, 277, 330, 392, 330, 277, 247, 196];
    for (let i = 0; i < samples; i += 1) {
      const t = i / sampleRate;
      const step = Math.floor((t / 1.25) % freqs.length);
      const base = freqs[step];
      const overtone = base * 2;
      const pulse = Math.sin(2 * Math.PI * base * t) * 0.45 + Math.sin(2 * Math.PI * overtone * t) * 0.15;
      const envelope = Math.min(1, t / 0.35) * Math.min(1, (seconds - t) / 0.35);
      const shaped = Math.max(-1, Math.min(1, pulse * envelope * 0.9));
      view.setInt16(44 + i * 2, shaped * 0x7fff, true);
    }
    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  const demoAudioUrl = demoAudioData();
  audio.src = demoAudioUrl;
  audio.loop = true;

  function renderAuth() {
    const roleCards = [
      { id: "fan", title: "Fan", text: "Browse, listen, buy, follow." },
      { id: "artist", title: "Artist", text: "Upload, chat, track growth." },
      { id: "admin", title: "Admin", text: "Publish, moderate, manage." }
    ];

    authView.innerHTML = `
      <div class="auth-shell">
        <section class="hero-card">
          <div class="hero-topline">
            <i class="bi bi-vinyl-fill" aria-hidden="true"></i>
            Label pitch deck
          </div>
          <h1>The label in one app.</h1>
          <p class="screen-subcopy">Stream the music, ship the merch, surface the artists, and show the owner a platform that feels launch-ready.</p>
          <div class="hero-grid hero-metrics metric-grid">
            <div class="stat-card">
              <span>Artists</span>
              <strong>4</strong>
            </div>
            <div class="stat-card">
              <span>Releases</span>
              <strong>12</strong>
            </div>
            <div class="stat-card">
              <span>Streams</span>
              <strong>3.8M</strong>
            </div>
            <div class="stat-card">
              <span>Live dates</span>
              <strong>8</strong>
            </div>
          </div>
        </section>

        <section class="glass-card p-3">
          <div class="section-head">
            <div>
              <span class="eyebrow">Login</span>
              <h2 class="screen-title">Open the demo</h2>
            </div>
            <span class="status-pill live">Frontend only</span>
          </div>

          <form class="form-grid" id="authForm">
            <input class="text-input" type="email" name="email" value="manager@exeptionalcrew.com" placeholder="Email">
            <input class="text-input" type="password" name="password" value="exeptionalcrew" placeholder="Password">
            <div class="chip-row">
              ${roleCards.map((role) => `
                <button class="chip ${state.authMode === role.id ? "active" : ""}" type="button" data-action="switch-auth-mode" data-mode="${role.id}">${role.title}</button>
              `).join("")}
            </div>
            <button class="primary-button w-100" type="submit">Enter preview</button>
          </form>
        </section>

        <section class="glass-card p-3">
          <div class="section-head">
            <div>
              <span class="eyebrow">Pitch mode</span>
              <h3 class="screen-title">What this shows</h3>
            </div>
            <button class="mini-button" type="button" data-action="open-drawer" data-drawer="notifications">Alerts</button>
          </div>
          <div class="label-grid two">
            <div class="stat-card">
              <span>Customer POV</span>
              <strong>Fans</strong>
              <span class="muted-copy">Music, videos, events, store, and community.</span>
            </div>
            <div class="stat-card">
              <span>Artist POV</span>
              <strong>Ops</strong>
              <span class="muted-copy">Uploads, releases, chat, bookings, analytics.</span>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function sectionHead(title, subtitle, actions = "") {
    return `
      <div class="section-head">
        <div>
          <span class="eyebrow">${esc(subtitle || "")}</span>
          <h2>${esc(title)}</h2>
        </div>
        ${actions}
      </div>
    `;
  }

  function artistCard(artist, compact = false) {
    const followed = isFollowing(artist.id);
    return `
      <article class="artist-card">
        <div class="card-head">
          <div class="d-flex gap-3 align-items-start">
            <div class="cover" style="width:${compact ? "72px" : "92px"}; flex:0 0 ${compact ? "72px" : "92px"};">
              <img src="${artist.art}" alt="${esc(artist.name)}">
            </div>
            <div>
              <h3 class="card-title">${esc(artist.name)}</h3>
              <div class="card-subtitle">${esc(artist.genre)} • ${esc(artist.city)}</div>
              <div class="meta-row mt-2">
                <span><i class="bi bi-people" aria-hidden="true"></i> ${esc(artist.followers)}</span>
                <span><i class="bi bi-soundwave" aria-hidden="true"></i> ${esc(artist.monthListeners)} monthly</span>
              </div>
            </div>
          </div>
        </div>
        <p class="micro-copy mt-2 mb-0">${esc(artist.bio.slice(0, compact ? 90 : 120))}${artist.bio.length > (compact ? 90 : 120) ? "..." : ""}</p>
        <div class="card-actions mt-3">
          <button class="secondary-button" type="button" data-action="select-artist" data-id="${artist.id}">Open mini-site</button>
          <button class="follow-button" type="button" data-action="toggle-follow-artist" data-id="${artist.id}">${followed ? "Following" : "Follow"}</button>
        </div>
      </article>
    `;
  }

  function releaseCard(release, compact = false) {
    const artist = artistById(release.artistId);
    const active = state.activeReleaseId === release.id;
    return `
      <article class="release-card">
        <div class="card-head">
          <div class="d-flex gap-3 align-items-start">
            <div class="release-art" style="width:${compact ? "76px" : "96px"}; flex:0 0 ${compact ? "76px" : "96px"};">
              <img src="${release.cover}" alt="${esc(release.title)}">
            </div>
            <div>
              <span class="release-badge">${esc(release.type)}</span>
              <h3 class="card-title mt-2">${esc(release.title)}</h3>
              <div class="card-subtitle">${esc(artist.name)} • ${shortDate(release.date)}</div>
              <div class="meta-row mt-2">
                <span><i class="bi bi-disc" aria-hidden="true"></i> ${esc(release.label)}</span>
                <span><i class="bi bi-lightning-charge" aria-hidden="true"></i> ${release.licensed ? "Licensed" : "Preview"}</span>
              </div>
            </div>
          </div>
        </div>
        ${compact ? "" : `<p class="micro-copy mt-2 mb-0">${esc(release.credits)}</p>`}
        <div class="card-actions mt-3">
          <button class="primary-button" type="button" data-action="select-release" data-id="${release.id}">Open release</button>
          <button class="secondary-button" type="button" data-action="share-release" data-id="${release.id}">Share</button>
          ${active ? `<span class="status-pill live">Open</span>` : ""}
        </div>
      </article>
    `;
  }

  function trackRow(track, options = {}) {
    const artist = artistById(track.artistId);
    const release = releaseById(track.releaseId);
    const fav = isFavorite(track.id);
    const active = state.activeTrackId === track.id;
    return `
      <div class="track-row">
        <div class="track-left">
          <strong class="title">${esc(track.title)}</strong>
          <div class="meta">${esc(artist.name)} • ${esc(release.type)} • ${esc(track.duration)} • ${esc(track.mood)}</div>
        </div>
        <div class="track-actions">
          <span class="track-badge ${track.licensed ? "" : "locked"}">${track.licensed ? "Full stream" : "Preview"}</span>
          <button class="track-button" type="button" data-action="play-track" data-id="${track.id}">${active && !audio.paused ? "Pause" : "Play"}</button>
          <button class="toggle-button" type="button" data-action="toggle-favorite-track" data-id="${track.id}">
            <i class="bi ${fav ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
          </button>
          <button class="share-button" type="button" data-action="share-track" data-id="${track.id}">Share</button>
        </div>
      </div>
    `;
  }

  function videoCard(video, compact = false) {
    const artist = artistById(video.artistId);
    const active = state.activeVideoId === video.id;
    return `
      <article class="video-card">
        <div class="video-stage">
          <img src="${video.art}" alt="${esc(video.title)}" class="w-100 h-100 object-fit-cover" style="opacity:0.18;">
        </div>
        <div class="card-body p-0 pt-3">
          <div class="card-head">
            <div>
              <span class="video-badge">${esc(video.type)}</span>
              <h3 class="card-title mt-2">${esc(video.title)}</h3>
              <div class="card-subtitle">${esc(artist.name)} • ${esc(video.source)}</div>
            </div>
            <span class="status-pill">${esc(video.duration)}</span>
          </div>
          <p class="micro-copy mb-0">${esc(video.description)}</p>
          <div class="card-actions">
            <button class="primary-button" type="button" data-action="select-video" data-id="${video.id}">Open stream</button>
            <button class="secondary-button" type="button" data-action="share-video" data-id="${video.id}">Share</button>
            ${active ? `<span class="status-pill live">Featured</span>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function eventCard(event) {
    const artist = artistById(event.artistId);
    return `
      <article class="event-card">
        <div class="card-head">
          <div class="d-flex gap-3 align-items-start">
            <div class="cover" style="width:84px; flex:0 0 84px;">
              <img src="${event.art}" alt="${esc(event.title)}">
            </div>
            <div>
              <span class="event-badge">${esc(event.city)}</span>
              <h3 class="card-title mt-2">${esc(event.title)}</h3>
              <div class="card-subtitle">${esc(artist.name)} • ${longDate(event.date)} • ${esc(event.time)}</div>
              <div class="meta-row mt-2">
                <span><i class="bi bi-geo-alt" aria-hidden="true"></i> ${esc(event.venue)}</span>
                <span><i class="bi bi-ticket-perforated" aria-hidden="true"></i> ${money(event.price)}</span>
              </div>
            </div>
          </div>
        </div>
        <p class="micro-copy mt-2 mb-0">${esc(event.details)}</p>
        <div class="card-actions mt-3">
          <button class="primary-button" type="button" data-action="select-event" data-id="${event.id}">Open event</button>
          <button class="secondary-button" type="button" data-action="toggle-rsvp" data-id="${event.id}">${event.rsvp ? "RSVP saved" : "RSVP"}</button>
          <button class="secondary-button" type="button" data-action="toggle-reminder" data-id="${event.id}">${event.reminder ? "Reminder on" : "Reminder"}</button>
        </div>
      </article>
    `;
  }

  function merchCard(item) {
    const inCart = isInCart(item.id);
    const artist = artistById(item.artistId);
    return `
      <article class="merch-card">
        <div class="card-head">
          <div class="d-flex gap-3 align-items-start">
            <div class="cover" style="width:84px; flex:0 0 84px;">
              <img src="${item.art}" alt="${esc(item.title)}">
            </div>
            <div>
              <span class="store-badge">${esc(item.category)}</span>
              <h3 class="card-title mt-2">${esc(item.title)}</h3>
              <div class="card-subtitle">${esc(artist.name)} • ${esc(item.stock)}</div>
              <div class="price mt-2">${money(item.price)}</div>
            </div>
          </div>
        </div>
        <div class="card-actions mt-3">
          <button class="primary-button" type="button" data-action="toggle-cart" data-id="${item.id}">${inCart ? "In cart" : "Add to cart"}</button>
          <button class="secondary-button" type="button" data-action="share-merch" data-id="${item.id}">Share</button>
        </div>
      </article>
    `;
  }

  function playlistCard(list) {
    return `
      <article class="playlist-card">
        <div class="d-flex gap-3 align-items-start">
          <div class="playlist-art" style="width:86px; flex:0 0 86px;">
            <img src="${list.art}" alt="${esc(list.title)}">
          </div>
          <div class="flex-grow-1">
            <span class="track-badge">Playlist</span>
            <h3 class="card-title mt-2">${esc(list.title)}</h3>
            <div class="card-subtitle">${esc(list.type)}</div>
            <div class="meta-row mt-2">${list.trackIds.map((id) => `<span>${esc(trackById(id).title)}</span>`).join(" • ")}</div>
          </div>
        </div>
      </article>
    `;
  }

  function newsCard(item) {
    return `
      <article class="news-card">
        <span class="status-pill live">${esc(item.tag)}</span>
        <h3 class="card-title mt-2">${esc(item.title)}</h3>
        <div class="card-subtitle">${shortDate(item.date)}</div>
        <p class="micro-copy mt-2 mb-0">${esc(item.text)}</p>
      </article>
    `;
  }

  function commentCard(thread) {
    return `
      <article class="comment-card">
        <div class="d-flex justify-content-between gap-2 align-items-start">
          <div>
            <span class="status-pill">${esc(thread.kind)}</span>
            <h3 class="card-title mt-2">${esc(thread.title)}</h3>
            <div class="card-subtitle">By ${esc(thread.author)}</div>
          </div>
          <span class="status-pill">${esc(thread.reactions)} reactions</span>
        </div>
        <p class="micro-copy mt-2 mb-0">${esc(thread.text)}</p>
      </article>
    `;
  }

  function statTile(label, value, icon) {
    return `
      <div class="stat-card">
        <div class="meta-row">
          <i class="bi ${icon}" aria-hidden="true"></i>
          <span>${esc(label)}</span>
        </div>
        <strong>${esc(value)}</strong>
      </div>
    `;
  }

  function renderMiniPlayer() {
    const track = currentTrack();
    if (!state.authenticated || !track) {
      miniPlayerHost.innerHTML = "";
      return;
    }
    const artist = artistById(track.artistId);
    miniPlayerHost.innerHTML = `
      <div class="mini-player active">
        <div class="d-flex align-items-center gap-2 min-w-0">
          <div class="avatar-stack">
            <div class="avatar" style="background:${audio.paused ? "linear-gradient(135deg, #ff6b4a, #ffd166)" : "linear-gradient(135deg, #39d98a, #66e3c4)"}">${initials(artist.name)}</div>
          </div>
          <div class="mini-track">
            <strong>${esc(track.title)}</strong>
            <span>${esc(artist.name)} • ${currentPlaybackLabel()} • ${Math.round(activeAudioPercent())}%</span>
          </div>
        </div>
        <div class="mini-controls">
          <button class="secondary-button" type="button" data-action="play-track" data-id="${track.id}"><i class="bi ${audio.paused ? "bi-play-fill" : "bi-pause-fill"}" aria-hidden="true"></i></button>
          <button class="secondary-button" type="button" data-action="set-view" data-view="fan-music"><i class="bi bi-music-note-list" aria-hidden="true"></i></button>
        </div>
      </div>
    `;
  }

  function renderBottomNav() {
    if (!state.authenticated) {
      bottomNav.innerHTML = "";
      return;
    }
    const items = navByRole[state.role] || [];
    bottomNav.innerHTML = `
      <div class="nav-grid" style="grid-template-columns: repeat(${items.length}, minmax(0, 1fr));">
        ${items.map((item) => `
          <button class="nav-item ${state.view === item.view ? "active" : ""}" type="button" data-action="set-view" data-view="${item.view}">
            <i class="bi ${item.icon}" aria-hidden="true"></i>
            <span>${esc(item.label)}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderOverlay() {
    if (!state.drawer) {
      overlayHost.innerHTML = "";
      return;
    }
    if (state.drawer === "notifications") {
      overlayHost.innerHTML = `
        <div class="overlay active" data-action="close-drawer">
          <div class="drawer" role="dialog" aria-modal="true" aria-label="Notifications">
            <div class="drawer-head">
              <div>
                <span class="eyebrow">Direct fan communication</span>
                <h3 class="screen-title">Alerts</h3>
              </div>
              <button class="icon-button" type="button" data-action="close-drawer" aria-label="Close drawer"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="drawer-body">
              ${alerts.map((item) => `
                <div class="track-row">
                  <div class="track-left">
                    <strong class="title">${esc(item.title)}</strong>
                    <div class="meta">${esc(item.text)}</div>
                  </div>
                  <i class="bi ${item.icon}" aria-hidden="true"></i>
                </div>
              `).join("")}
              <div class="panel-card">
                <div class="section-head">
                  <div>
                    <span class="eyebrow">Fan comms</span>
                    <h3>Newsletter / push / SMS</h3>
                  </div>
                </div>
                <div class="micro-copy">Drop alerts, event reminders, and private stream notices flow through this panel.</div>
                <div class="card-actions mt-3">
                  <button class="secondary-button" type="button" data-action="set-view" data-view="fan-communications">Open alerts settings</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const items = currentDrawerItems();
    overlayHost.innerHTML = `
      <div class="overlay active" data-action="close-drawer">
        <div class="drawer" role="dialog" aria-modal="true" aria-label="Cart">
          <div class="drawer-head">
            <div>
              <span class="eyebrow">${state.drawer === "cart" ? "Merch cart" : "Drawer"}</span>
              <h3 class="screen-title">${state.drawer === "cart" ? "Checkout ready" : "Drawer"}</h3>
            </div>
            <button class="icon-button" type="button" data-action="close-drawer" aria-label="Close drawer"><i class="bi bi-x-lg"></i></button>
          </div>
          <div class="drawer-body">
            ${state.drawer === "cart" ? items.length ? items.map((item) => `
              <div class="track-row">
                <div class="track-left">
                  <strong class="title">${esc(item.title)}</strong>
                  <div class="meta">${esc(item.category)} • ${money(item.price)}</div>
                </div>
                <button class="mini-button" type="button" data-action="toggle-cart" data-id="${item.id}">Remove</button>
              </div>
            `).join("") : `<div class="empty-state"><i class="bi bi-cart"></i><strong>Your cart is empty</strong><span>Open the store and add merch.</span></div>` : ""}
          </div>
          ${state.drawer === "cart" ? `
            <div class="drawer-foot">
              <div class="d-flex justify-content-between align-items-center">
                <span class="muted-copy">Total</span>
                <strong>${money(items.reduce((sum, item) => sum + item.price, 0))}</strong>
              </div>
              <div class="card-actions mt-3">
                <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="fan-checkout">Checkout</button>
                <button class="secondary-button" type="button" data-action="close-drawer">Keep browsing</button>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  function finalizeScreen() {
    if (!screenHost.firstElementChild || screenHost.firstElementChild.classList.contains("screen-panel")) {
      return;
    }
    screenHost.innerHTML = `<div class="screen-panel">${screenHost.innerHTML}</div>`;
  }

  function openModal(type, payload) {
    activeModal = { type, payload };
    state.drawer = null;
    render();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal = null;
    render();
  }

  function renderModal() {
    if (!activeModal || !state.authenticated) {
      modalHost.innerHTML = "";
      return;
    }

    const { type, payload } = activeModal;
    let body = "";
    let title = "Preview";
    let subtitle = "";
    let footer = "";

    if (type === "release") {
      const release = releaseById(payload);
      const artist = artistById(release.artistId);
      title = release.title;
      subtitle = `${artist.name} / ${release.type} / ${shortDate(release.date)}`;
      body = `
        <div class="release-art"><img src="${release.cover}" alt="${esc(release.title)}"></div>
        <p class="micro-copy mb-0">${esc(release.credits)}</p>
        <div class="stack-list-tight">
          ${release.tracks.map((track) => `
            <div class="track-row">
              <div class="track-left">
                <strong class="title">${esc(track.title)}</strong>
                <div class="meta">${esc(track.duration)} / ${track.licensed ? "Licensed stream" : "Preview only"}</div>
              </div>
              <button class="track-button" type="button" data-action="play-track" data-id="${track.id}">Play</button>
            </div>
          `).join("")}
        </div>
        <div class="chip-row">${release.streaming.map((item) => `<span class="chip">${esc(item)}</span>`).join("")}</div>
      `;
      footer = `
        <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="release-detail">Open full page</button>
        <button class="secondary-button" type="button" data-action="close-modal">Close</button>
      `;
    } else if (type === "event") {
      const event = eventById(payload);
      const artist = artistById(event.artistId);
      title = event.title;
      subtitle = `${artist.name} / ${event.city} / ${longDate(event.date)}`;
      body = `
        <div class="release-art"><img src="${event.art}" alt="${esc(event.title)}"></div>
        <p class="micro-copy mb-0">${esc(event.details)}</p>
        <div class="label-grid two">
          <div class="panel-card">Venue<div class="muted-copy">${esc(event.venue)}</div></div>
          <div class="panel-card">Ticket<div class="muted-copy">${money(event.price)}</div></div>
        </div>
      `;
      footer = `
        <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="event-detail">Open full page</button>
        <button class="secondary-button" type="button" data-action="close-modal">Close</button>
      `;
    } else if (type === "video") {
      const video = videoById(payload);
      const artist = artistById(video.artistId);
      title = video.title;
      subtitle = `${artist.name} / ${video.type} / ${video.duration}`;
      body = `
        <div class="video-stage"><img src="${video.art}" alt="${esc(video.title)}" class="w-100 h-100 object-fit-cover" style="opacity:0.18;"></div>
        <p class="micro-copy mb-0">${esc(video.description)}</p>
        <div class="chip-row">
          <span class="chip">${esc(video.source)}</span>
          <span class="chip">${esc(video.views)} views</span>
        </div>
      `;
      footer = `
        <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="fan-video">Open video hub</button>
        <button class="secondary-button" type="button" data-action="close-modal">Close</button>
      `;
    } else if (type === "artist") {
      const artist = artistById(payload);
      title = artist.name;
      subtitle = `${artist.genre} / ${artist.city}`;
      body = `
        <div class="cover" style="aspect-ratio: 4 / 5;"><img src="${artist.art}" alt="${esc(artist.name)}"></div>
        <p class="micro-copy mb-0">${esc(artist.bio)}</p>
        <div class="chip-row">${artist.socials.map((item) => `<span class="chip">${esc(item)}</span>`).join("")}</div>
      `;
      footer = `
        <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="artist-profile">Open full page</button>
        <button class="secondary-button" type="button" data-action="close-modal">Close</button>
      `;
    }

    modalHost.innerHTML = `
      <div class="modal-shell">
        <button class="modal-backdrop" type="button" data-action="close-modal" aria-label="Close modal"></button>
        <section class="modal-card" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          <div class="modal-head">
            <div>
              <span class="eyebrow">${esc(subtitle)}</span>
              <h3 class="screen-title">${esc(title)}</h3>
            </div>
            <button class="icon-button" type="button" data-action="close-modal" aria-label="Close modal"><i class="bi bi-x-lg"></i></button>
          </div>
          <div class="modal-body">${body}</div>
          <div class="modal-foot">
            <div class="card-actions">${footer}</div>
          </div>
        </section>
      </div>
    `;
  }

  function renderHome() {
    const featuredArtists = artists.slice(0, 4);
    const featuredReleases = releases.filter((item) => item.featured);
    const trendingTracks = tracks.slice(0, 5);
    const featuredVideos = videos.slice(0, 3);
    const featuredEvents = events.slice(0, 4);
    const playlistsPicked = playlists.slice(0, 3);
    const recent = state.recentViews.length ? state.recentViews : [{ type: "artist", id: "artist-nala" }];

    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card">
          <div class="hero-topline"><i class="bi bi-stars" aria-hidden="true"></i> ExeptionalCrew label</div>
          <h1>Built to drop, stream, and sell.</h1>
          <p class="screen-subcopy">Featured artists, releases, videos, events, merch, and fan support in one polished mobile preview.</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="select-release" data-id="${currentRelease().id}">Open latest release</button>
            <button class="secondary-button" type="button" data-action="set-view" data-view="fan-discover">Discover</button>
            <button class="secondary-button" type="button" data-action="set-view" data-view="fan-support">Support</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Featured artists", "Label roster", `<button class="mini-button" type="button" data-action="set-view" data-view="artist-profile">Mini-site</button>`)}
        <div class="stack-list-tight">
          ${featuredArtists.map((artist) => artistCard(artist, true)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Latest releases", "Fresh drops", `<button class="mini-button" type="button" data-action="set-view" data-view="fan-music">Library</button>`)}
        <div class="stack-list-tight">
          ${featuredReleases.map((release) => releaseCard(release, true)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Trending songs", "Most played")}
        <div class="glass-card p-2">${trendingTracks.map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("New videos", "Video center", `<button class="mini-button" type="button" data-action="set-view" data-view="fan-video">All videos</button>`)}
        <div class="stack-list-tight">
          ${featuredVideos.map((video) => videoCard(video, true)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Upcoming events", "Tickets and RSVPs", `<button class="mini-button" type="button" data-action="set-view" data-view="fan-events">Calendar</button>`)}
        <div class="stack-list-tight">
          ${featuredEvents.map((event) => eventCard(event)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Featured playlists", "Curated by label")}
        <div class="stack-list-tight">
          ${playlistsPicked.map((list) => playlistCard(list)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("News and announcements", "Blog and press", `<button class="mini-button" type="button" data-action="set-view" data-view="fan-news">News</button>`)}
        <div class="stack-list-tight">
          ${news.slice(0, 3).map((item) => newsCard(item)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Recently viewed", "Personalized")}
        <div class="label-grid two">
          ${recent.map((entry) => {
            if (entry.type === "artist") {
              const artist = artistById(entry.id);
              return `<button class="panel-card text-start" type="button" data-action="select-artist" data-id="${artist.id}">${artist.name}<div class="muted-copy">${artist.genre}</div></button>`;
            }
            if (entry.type === "release") {
              const release = releaseById(entry.id);
              return `<button class="panel-card text-start" type="button" data-action="select-release" data-id="${release.id}">${release.title}<div class="muted-copy">${artistById(release.artistId).name}</div></button>`;
            }
            if (entry.type === "event") {
              const event = eventById(entry.id);
              return `<button class="panel-card text-start" type="button" data-action="select-event" data-id="${event.id}">${event.title}<div class="muted-copy">${event.city}</div></button>`;
            }
            return `<button class="panel-card text-start" type="button" data-action="select-video" data-id="${entry.id}">${videoById(entry.id).title}<div class="muted-copy">Video</div></button>`;
          }).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Newsletter", "Direct fan communication")}
        <section class="glass-card p-3">
          <p class="micro-copy">Release alerts, event alerts, and label news.</p>
          <form class="form-grid" data-form="newsletter">
            <input class="text-input" name="newsletter" type="email" placeholder="Email address">
            <button class="primary-button w-100" type="submit">Subscribe</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderDiscover() {
    const query = state.discoverQuery.toLowerCase();
    const resultArtists = artists.filter((artist) => !query || [artist.name, artist.genre, artist.city].some((value) => value.toLowerCase().includes(query)));
    const resultReleases = releases.filter((release) => !query || [release.title, artistById(release.artistId).name, release.type].some((value) => value.toLowerCase().includes(query)));
    const resultTracks = tracks.filter((track) => !query || [track.title, artistById(track.artistId).name, track.vibe].some((value) => value.toLowerCase().includes(query)));
    const resultEvents = events.filter((event) => !query || [event.title, event.city, event.venue].some((value) => value.toLowerCase().includes(query)));
    const resultMerch = merch.filter((item) => !query || [item.title, item.category, artistById(item.artistId).name].some((value) => value.toLowerCase().includes(query)));
    const similarArtists = artists.filter((artist) => artist.id !== state.activeArtistId).slice(0, 3);
    const recommendedTracks = tracks.filter((track) => !state.favoriteTrackIds.includes(track.id)).slice(0, 4);

    screenHost.innerHTML = `
      <div class="section">
        <section class="glass-card p-3">
          ${sectionHead("Search & discovery", "Find everything")}
          <input class="search-input" name="discover" type="search" placeholder="Search artists, songs, albums, events, merch" value="${esc(state.discoverQuery)}">
          <div class="chip-row mt-3">
            ${["Artists", "Songs", "Albums", "Events", "Merch"].map((item) => `<span class="chip">${item}</span>`).join("")}
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Recommended songs", "Personalized")}
        <div class="stack-list-tight">
          ${recommendedTracks.map((track) => trackRow(track)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Artists", "Search results")}
        <div class="stack-list-tight">${resultArtists.map((artist) => artistCard(artist, true)).join("") || `<div class="empty-state"><i class="bi bi-search"></i><strong>No artists</strong><span>Try another search.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Releases", "Search results")}
        <div class="stack-list-tight">${resultReleases.map((release) => releaseCard(release, true)).join("") || `<div class="empty-state"><i class="bi bi-disc"></i><strong>No releases</strong><span>Try another search.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Songs", "Trending content")}
        <div class="stack-list-tight">${resultTracks.map((track) => trackRow(track)).join("") || `<div class="empty-state"><i class="bi bi-music-note-list"></i><strong>No songs</strong><span>Try another search.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Events", "Calendar results")}
        <div class="stack-list-tight">${resultEvents.map((event) => eventCard(event)).join("") || `<div class="empty-state"><i class="bi bi-calendar-event"></i><strong>No events</strong><span>Try another search.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Merchandise", "Store results")}
        <div class="stack-list-tight">${resultMerch.map((item) => merchCard(item)).join("") || `<div class="empty-state"><i class="bi bi-bag"></i><strong>No merch</strong><span>Try another search.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Similar artists", "Discovery")}
        <div class="stack-list-tight">${similarArtists.map((artist) => artistCard(artist, true)).join("")}</div>
      </div>
    `;
  }

  function renderMusic() {
    const active = currentTrack();
    const recent = state.recentlyPlayedIds.map((id) => trackById(id)).filter(Boolean);
    const favoriteTracks = tracks.filter((track) => state.favoriteTrackIds.includes(track.id));
    const featuredAlbums = releases.slice(0, 3);

    screenHost.innerHTML = `
      <div class="section">
        <section class="player-card">
          <div class="section-head">
            <div>
              <span class="eyebrow">Now playing</span>
              <h2>${esc(active.title)}</h2>
            </div>
            <span class="status-pill ${active.licensed ? "success" : "warn"}">${active.licensed ? "Licensed stream" : "Preview only"}</span>
          </div>
          <div class="meta-row">
            <span>${esc(artistById(active.artistId).name)}</span>
            <span>•</span>
            <span>${esc(releaseById(active.releaseId).title)}</span>
          </div>
          <div class="player-wave mt-3">${buildWavePoints()}</div>
          <div class="progress mt-3">
            <div class="progress-bar" style="width:${activeAudioPercent()}%"></div>
          </div>
          <input class="form-range mt-2" type="range" id="seekBar" min="0" max="100" value="${activeAudioPercent()}">
          <div class="card-actions mt-3">
            <button class="primary-button" type="button" data-action="play-track" data-id="${active.id}">
              <i class="bi ${audio.paused ? "bi-play-fill" : "bi-pause-fill"}" aria-hidden="true"></i>
              ${audio.paused ? "Play" : "Pause"}
            </button>
            <button class="secondary-button" type="button" data-action="share-track" data-id="${active.id}">Share</button>
            <button class="secondary-button" type="button" data-action="toggle-favorite-track" data-id="${active.id}">${isFavorite(active.id) ? "Favorited" : "Favorite"}</button>
          </div>
          <div class="muted-copy mt-2">${esc(active.mood)} • ${active.duration} • ${esc(artistById(active.artistId).genre)}</div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Song previews", "Tap to play")}
        <div class="stack-list-tight">${tracks.map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Recently played", "Listening history")}
        <div class="stack-list-tight">${recent.map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Favorites", "Saved tracks")}
        <div class="stack-list-tight">${favoriteTracks.length ? favoriteTracks.map((track) => trackRow(track)).join("") : `<div class="empty-state"><i class="bi bi-heart"></i><strong>No favorites yet</strong><span>Tap the heart on a song.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Albums and singles", "Library")}
        <div class="stack-list-tight">${featuredAlbums.map((release) => releaseCard(release, true)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Playlists", "Featured")}
        <div class="stack-list-tight">${playlists.map((list) => playlistCard(list)).join("")}</div>
      </div>
    `;
  }

  function renderVideo() {
    const active = currentVideo();
    const byArtist = videos.filter((video) => video.artistId === active.artistId);

    screenHost.innerHTML = `
      <div class="section">
        <section class="glass-card p-3">
          <div class="video-stage">
            <img src="${active.art}" alt="${esc(active.title)}" class="w-100 h-100 object-fit-cover" style="opacity:0.18;">
          </div>
          <div class="section-head mt-3">
            <div>
              <span class="eyebrow">Video center</span>
              <h2>${esc(active.title)}</h2>
            </div>
            <span class="status-pill live">${esc(active.type)}</span>
          </div>
          <div class="meta-row">${esc(artistById(active.artistId).name)} • ${esc(active.source)} • ${esc(active.duration)} • ${esc(active.views)} views</div>
          <p class="micro-copy mt-2 mb-0">${esc(active.description)}</p>
          <div class="card-actions mt-3">
            <button class="primary-button" type="button" data-action="select-video" data-id="${active.id}">Open stream</button>
            <button class="secondary-button" type="button" data-action="share-video" data-id="${active.id}">Share</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Music videos", "Official videos")}
        <div class="stack-list-tight">${videos.filter((video) => video.type === "Music video").map((video) => videoCard(video)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Behind the scenes", "BTS / interviews")}
        <div class="stack-list-tight">${videos.filter((video) => video.type !== "Music video").map((video) => videoCard(video)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Video playlists", "Curated streams")}
        <div class="stack-list-tight">${playlists.map((list) => playlistCard(list)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Embedded streams", "Live and premiere")}
        <div class="stack-list-tight">
          <article class="panel-card">
            <span class="track-badge">Live stream</span>
            <h3 class="card-title mt-2">Private stage replay</h3>
            <p class="micro-copy mb-0">Embeddable stream card with member-only access, chat, and rewind-ready playback.</p>
          </article>
          ${byArtist.map((video) => videoCard(video)).join("")}
        </div>
      </div>
    `;
  }

  function renderCommunity() {
    const poll = polls[0];
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Fan community", "Comments and contests")}
        <div class="stack-list-tight">
          ${communityThreads.map((thread) => commentCard(thread)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Fan-generated content", "Posts")}
        <section class="glass-card p-3">
          <form class="form-grid" id="communityForm">
            <textarea class="textarea-input" name="community" placeholder="Share a fan post, image idea, or content request">${esc(state.communityDraft)}</textarea>
            <button class="primary-button w-100" type="submit">Post</button>
          </form>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Polls and voting", "Engagement")}
        <section class="glass-card p-3">
          <h3 class="card-title">${esc(poll.title)}</h3>
          <div class="stack-list-tight mt-3">
            ${poll.options.map((option) => `
              <button class="panel-card text-start ${state.fanPollVote === option ? "border border-2 border-warning" : ""}" type="button" data-action="vote-poll" data-option="${esc(option)}">${esc(option)}</button>
            `).join("")}
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Announcements", "Label feed")}
        <div class="stack-list-tight">${news.map((item) => newsCard(item)).join("")}</div>
      </div>
    `;
  }

  function renderEvents() {
    const selected = currentEvent();
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Events and concerts", "Calendar + ticketing")}
        <div class="stack-list-tight">${events.map((event) => eventCard(event)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Concert calendar", "Selected event")}
        <section class="glass-card p-3">
          <div class="d-flex gap-3 align-items-start">
            <div class="cover" style="width:88px; flex:0 0 88px;"><img src="${selected.art}" alt="${esc(selected.title)}"></div>
            <div>
              <h3 class="card-title">${esc(selected.title)}</h3>
              <div class="card-subtitle">${longDate(selected.date)} • ${esc(selected.venue)} • ${esc(selected.city)}</div>
              <div class="meta-row mt-2"><span>${money(selected.price)}</span><span>•</span><span>${esc(selected.tickets)}</span></div>
            </div>
          </div>
          <p class="micro-copy mt-2 mb-0">${esc(selected.details)}</p>
          <div class="card-actions mt-3">
            <button class="primary-button" type="button" data-action="toggle-rsvp" data-id="${selected.id}">${selected.rsvp ? "RSVP saved" : "RSVP now"}</button>
            <button class="secondary-button" type="button" data-action="toggle-reminder" data-id="${selected.id}">${selected.reminder ? "Reminder on" : "Set reminder"}</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderStore() {
    const selected = merchById(state.cartIds[0] || merch[0].id);
    const total = state.cartIds.map((id) => merchById(id)).reduce((sum, item) => sum + item.price, 0);
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Merchandise store", "Clothing, posters, albums")}
        <div class="stack-list-tight">${merch.map((item) => merchCard(item)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Shopping cart", "Checkout")}
        <section class="glass-card p-3">
          ${state.cartIds.length ? state.cartIds.map((id) => {
            const item = merchById(id);
            return `
              <div class="track-row">
                <div class="track-left">
                  <strong class="title">${esc(item.title)}</strong>
                  <div class="meta">${esc(item.category)} • ${money(item.price)}</div>
                </div>
                <button class="mini-button" type="button" data-action="toggle-cart" data-id="${item.id}">Remove</button>
              </div>
            `;
          }).join("") : `<div class="empty-state"><i class="bi bi-cart"></i><strong>Cart is empty</strong><span>Add merch to start checkout.</span></div>`}
          <div class="divider my-3"></div>
          <div class="d-flex justify-content-between align-items-center">
            <span class="muted-copy">Total</span>
            <strong>${money(total)}</strong>
          </div>
          <div class="card-actions mt-3">
            <button class="primary-button flex-grow-1" type="button" data-action="set-view" data-view="fan-checkout">Go to checkout</button>
            <button class="secondary-button" type="button" data-action="open-drawer" data-drawer="cart">Open cart</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Order tracking", "Recent orders")}
        <div class="stack-list-tight">
          ${orders.map((order) => `
            <article class="order-card glass-card p-3">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div class="order-left">
                  <strong>${esc(order.title)}</strong>
                  <span class="muted-copy">${esc(order.tracking)} • ${shortDate(order.date)}</span>
                </div>
                <span class="status-pill">${esc(order.status)}</span>
              </div>
              <div class="meta-row mt-2"><span>${money(order.amount)}</span></div>
            </article>
          `).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Support artist campaigns", "Donations")}
        <div class="stack-list-tight">
          ${supportCampaigns.map((campaign) => `
            <article class="revenue-card">
              <h3 class="card-title">${esc(campaign.title)}</h3>
              <p class="micro-copy mt-2 mb-0">${esc(campaign.text)}</p>
              <div class="progress mt-3">
                <div class="progress-bar" style="width:${Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))}%"></div>
              </div>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <span class="muted-copy">${money(campaign.raised)} raised</span>
                <button class="mini-button" type="button" data-action="share-artist" data-id="${state.activeArtistId}">Tip</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Featured item", "Selected")}
        <section class="glass-card p-3">
          <div class="d-flex gap-3 align-items-start">
            <div class="cover" style="width:84px; flex:0 0 84px;"><img src="${selected.art}" alt="${esc(selected.title)}"></div>
            <div>
              <h3 class="card-title">${esc(selected.title)}</h3>
              <div class="card-subtitle">${money(selected.price)} • ${esc(selected.category)}</div>
              <div class="card-actions mt-3">
                <button class="primary-button" type="button" data-action="toggle-cart" data-id="${selected.id}">${isInCart(selected.id) ? "In cart" : "Add to cart"}</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderCheckout() {
    const items = state.cartIds.map((id) => merchById(id));
    const total = items.reduce((sum, item) => sum + item.price, 0);
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Checkout", "Payment preview")}
        <section class="glass-card p-3">
          <div class="stack-list-tight">
            ${items.length ? items.map((item) => `
              <div class="track-row">
                <div class="track-left">
                  <strong class="title">${esc(item.title)}</strong>
                  <div class="meta">${esc(item.category)} • ${money(item.price)}</div>
                </div>
              </div>
            `).join("") : `<div class="empty-state"><i class="bi bi-bag"></i><strong>No cart items</strong><span>Add merch first.</span></div>`}
          </div>
          <div class="divider my-3"></div>
          <div class="d-flex justify-content-between align-items-center">
            <span class="muted-copy">Total</span>
            <strong class="price">${money(total)}</strong>
          </div>
          <div class="card-actions mt-3">
            <button class="primary-button flex-grow-1" type="button" data-action="confirm-checkout">Pay now</button>
            <button class="secondary-button" type="button" data-action="open-drawer" data-drawer="cart">Edit cart</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Order tracking", "Shipment progress")}
        <section class="glass-card p-3">
          ${orders.map((order, index) => `
            <div class="timeline-row">
              <strong>${esc(order.title)}</strong>
              <div class="muted-copy">${esc(order.tracking)} • ${esc(order.status)}</div>
            </div>
          `).join("")}
        </section>
      </div>
    `;
  }

  function renderAccount() {
    const favorites = tracks.filter((track) => state.favoriteTrackIds.includes(track.id));
    const follows = artists.filter((artist) => state.followArtistIds.includes(artist.id));
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Fan account", "Login, registration, history")}
        <section class="glass-card p-3">
          <div class="chip-row mb-3">
            <button class="chip ${state.accountMode === "login" ? "active" : ""}" type="button" data-action="set-account-mode" data-mode="login">Login</button>
            <button class="chip ${state.accountMode === "register" ? "active" : ""}" type="button" data-action="set-account-mode" data-mode="register">Register</button>
          </div>
          <div class="form-grid">
            <input class="text-input" type="email" placeholder="Email">
            <input class="text-input" type="password" placeholder="Password">
            <button class="primary-button w-100" type="button" data-action="account-auth">${state.accountMode === "login" ? "Login" : "Create account"}</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Saved favorites", "Music you kept")}
        <div class="stack-list-tight">${favorites.length ? favorites.map((track) => trackRow(track)).join("") : `<div class="empty-state"><i class="bi bi-heart"></i><strong>No favorites</strong><span>Save songs from the music screen.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Followed artists", "Personalized feed")}
        <div class="stack-list-tight">${follows.map((artist) => artistCard(artist, true)).join("") || `<div class="empty-state"><i class="bi bi-people"></i><strong>No follows</strong><span>Follow artists to personalize the homepage.</span></div>`}</div>
      </div>

      <div class="section">
        ${sectionHead("Playlists", "Creation")}
        <section class="glass-card p-3">
          <form class="form-grid" id="playlistForm">
            <select class="select-input" name="playlistTrack">
              ${tracks.map((track) => `<option value="${track.id}">${esc(track.title)} • ${esc(artistById(track.artistId).name)}</option>`).join("")}
            </select>
            <button class="primary-button w-100" type="submit">Add to playlist</button>
          </form>
          <div class="stack-list-tight mt-3">
            ${state.playlistTrackIds.map((id) => trackRow(trackById(id))).join("")}
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Notifications", "Push, SMS, email")}
        <section class="glass-card p-3">
          ${[
            ["Email", "email", "Release and newsletter alerts"],
            ["Push", "push", "In-app push style updates"],
            ["SMS", "sms", "Urgent event and drop alerts"],
            ["New releases", "releases", "Auto release alerts"],
            ["Event alerts", "events", "Ticket reminders"]
          ].map(([title, key, text]) => `
            <div class="switch-row">
              <div class="switch-copy">
                <strong>${esc(title)}</strong>
                <span>${esc(text)}</span>
              </div>
              <button class="toggle ${state.notificationPrefs[key] ? "on" : ""}" type="button" data-action="toggle-pref" data-key="${key}" aria-label="${esc(title)}"></button>
            </div>
          `).join("")}
        </section>
      </div>

      <div class="section">
        ${sectionHead("Purchase history", "Recent orders")}
        <div class="stack-list-tight">
          ${orders.map((order) => `
            <article class="account-card">
              <div class="d-flex justify-content-between gap-2 align-items-start">
                <div>
                  <h3 class="card-title">${esc(order.title)}</h3>
                  <div class="card-subtitle">${esc(order.tracking)} • ${shortDate(order.date)}</div>
                </div>
                <span class="status-pill">${esc(order.status)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderCommunications() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Direct fan communication", "Alerts and outreach")}
        <div class="stack-list-tight">
          ${[
            ["Newsletter subscriptions", "Email list for releases and press notes"],
            ["Push notifications", "Instant app-style alerts"],
            ["SMS updates", "Drop and event texts"],
            ["New release alerts", "Artist-by-artist signals"],
            ["Event alerts", "Ticket and RSVP reminders"]
          ].map(([title, text]) => `
            <article class="panel-card">
              <h3 class="card-title">${esc(title)}</h3>
              <p class="micro-copy mt-2 mb-0">${esc(text)}</p>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderNews() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("News and blog", "Press and promotion")}
        <div class="stack-list-tight">${news.map((item) => newsCard(item)).join("")}</div>
      </div>
    `;
  }

  function renderSupport() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Subscription and membership", "Recurring revenue")}
        <div class="stack-list-tight">
          ${memberships.map((tier) => `
            <article class="revenue-card">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <span class="status-pill live">${esc(tier.badge)}</span>
                  <h3 class="card-title mt-2">${esc(tier.name)}</h3>
                </div>
                <strong class="price">${money(tier.price)}</strong>
              </div>
              <ul class="mt-3 mb-0 ps-3 micro-copy">
                ${tier.perks.map((perk) => `<li>${esc(perk)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Donations and support", "Tips / campaigns")}
        <div class="stack-list-tight">
          ${supportCampaigns.map((campaign) => `
            <article class="revenue-card">
              <h3 class="card-title">${esc(campaign.title)}</h3>
              <p class="micro-copy mt-2 mb-0">${esc(campaign.text)}</p>
              <div class="progress mt-3">
                <div class="progress-bar" style="width:${Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))}%"></div>
              </div>
              <div class="card-actions mt-3">
                <button class="primary-button" type="button" data-action="share-artist" data-id="${state.activeArtistId}">Tip artist</button>
                <button class="secondary-button" type="button" data-action="open-drawer" data-drawer="notifications">Campaign updates</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderArtistProfile() {
    const artist = currentArtist();
    const tabs = ["Music", "Videos", "Events", "Store", "Booking"];
    const artistTracks = tracks.filter((track) => track.artistId === artist.id);
    const artistVideos = videos.filter((video) => video.artistId === artist.id);
    const artistEvents = events.filter((event) => event.artistId === artist.id);
    const artistMerch = merch.filter((item) => item.artistId === artist.id);

    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card" style="min-height: 340px;">
          <div class="hero-topline">${artist.genre} mini-site</div>
          <h1>${esc(artist.name)}</h1>
          <p>${esc(artist.bio)}</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="toggle-follow-artist" data-id="${artist.id}">${isFollowing(artist.id) ? "Following" : "Follow artist"}</button>
            <button class="secondary-button" type="button" data-action="share-artist" data-id="${artist.id}">Share</button>
          </div>
        </section>
      </div>

      <div class="section">
        <div class="chip-row">
          ${tabs.map((item) => `<span class="chip ${item.toLowerCase() === "music" ? "active" : ""}">${item}</span>`).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Biography", "Artist pages")}
        <section class="glass-card p-3">
          <p class="micro-copy mb-0">${esc(artist.bio)}</p>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Artist photos", "Gallery")}
        <div class="label-grid two">
          <div class="cover"><img src="${artist.art}" alt="${esc(artist.name)} portrait"></div>
          <div class="cover"><img src="${artist.art}" alt="${esc(artist.name)} stage"></div>
        </div>
      </div>

      <div class="section">
        ${sectionHead("Music catalog", "Tracks")}
        <div class="stack-list-tight">${artistTracks.map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Music videos", "Visuals")}
        <div class="stack-list-tight">${artistVideos.map((video) => videoCard(video)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Social media", "Connections")}
        <section class="glass-card p-3">
          <div class="social-row">
            ${artist.socials.map((item) => `<span class="chip">${esc(item)}</span>`).join("")}
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Upcoming shows", "Live dates")}
        <div class="stack-list-tight">${artistEvents.map((event) => eventCard(event)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Merchandise", "Store")}
        <div class="stack-list-tight">${artistMerch.map((item) => merchCard(item)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Fan club signup", "Membership")}
        <section class="glass-card p-3">
          <form class="form-grid" data-form="newsletter">
            <input class="text-input" type="email" name="newsletter" placeholder="Fan email">
            <button class="primary-button w-100" type="submit">Join fan club</button>
          </form>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Contact / booking request", "Business enquiries")}
        <section class="glass-card p-3">
          <form class="form-grid" id="bookingForm">
            <input class="text-input" name="name" placeholder="Name / company">
            <select class="select-input" name="type">
              <option>Booking request</option>
              <option>Partnership request</option>
              <option>Sponsorship enquiry</option>
              <option>Media enquiry</option>
            </select>
            <textarea class="textarea-input" name="note" placeholder="Short note"></textarea>
            <button class="primary-button w-100" type="submit">Send enquiry</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderArtistDashboard() {
    const artist = currentArtist();
    const artistTracks = tracks.filter((track) => track.artistId === artist.id);
    const artistEvents = events.filter((event) => event.artistId === artist.id);
    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card">
          <div class="hero-topline">Artist workspace</div>
          <h1>${esc(artist.name)}</h1>
          <p>Uploads, releases, fan messages, and analytics in one compact mobile view.</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="set-view" data-view="artist-uploads">Upload</button>
            <button class="secondary-button" type="button" data-action="set-view" data-view="artist-releases">Releases</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Quick stats", "Today")}
        <div class="metric-grid">
          ${statTile("Followers", artist.followers, "bi-people")}
          ${statTile("Streams", artist.monthListeners, "bi-play-btn")}
          ${statTile("Live shows", artistEvents.length, "bi-calendar-event")}
          ${statTile("Uploads", artistTracks.length, "bi-upload")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Recent activity", "Tasks")}
        <div class="stack-list-tight">
          <article class="panel-card">New fan comments on ${esc(releases[0].title)}.</article>
          <article class="panel-card">Artwork and caption ready for the next drop.</article>
          <article class="panel-card">Booking enquiry waiting in the inbox.</article>
        </div>
      </div>

      <div class="section">
        ${sectionHead("Schedule", "Events")}
        <div class="stack-list-tight">${artistEvents.map((event) => eventCard(event)).join("")}</div>
      </div>
    `;
  }

  function renderArtistUploads() {
    const progress = state.uploadProgress;
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Uploads", "Audio, video, art")}
        <div class="stack-list-tight">
          ${[
            ["audio", "Upload audio", "WAV / MP3 / stems"],
            ["video", "Upload video", "4K / clips / teasers"],
            ["artwork", "Upload artwork", "Cover / poster / portrait"]
          ].map(([key, title, text]) => `
            <article class="upload-card">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <h3 class="card-title">${esc(title)}</h3>
                  <div class="card-subtitle">${esc(text)}</div>
                </div>
                <span class="status-pill">${progress[key]}%</span>
              </div>
              <div class="progress mt-3">
                <div class="progress-bar" style="width:${progress[key]}%"></div>
              </div>
              <div class="card-actions mt-3">
                <button class="primary-button" type="button" data-action="simulate-upload" data-kind="${key}">Advance upload</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Admin uploads", "Approval queue")}
        <article class="panel-card">
          <p class="micro-copy mb-0">Artist and admin uploads can be reviewed, scheduled, or published from the content queue.</p>
        </article>
      </div>
    `;
  }

  function renderArtistReleases() {
    const artist = currentArtist();
    const artistReleases = releases.filter((release) => release.artistId === artist.id);
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Release management", "Singles, albums, EPs")}
        <div class="stack-list-tight">${artistReleases.map((release) => releaseCard(release)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Publishing details", "Credits and links")}
        <div class="stack-list-tight">
          ${artistReleases.map((release) => `
            <article class="revenue-card">
              <h3 class="card-title">${esc(release.title)}</h3>
              <div class="card-subtitle">${esc(release.credits)}</div>
              <div class="card-actions mt-3">
                <button class="secondary-button" type="button" data-action="select-release" data-id="${release.id}">Open page</button>
                <button class="secondary-button" type="button" data-action="share-release" data-id="${release.id}">Share links</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderArtistChat() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Chat", "Fans, managers, bookings")}
        <div class="stack-list-tight">
          ${alerts.map((item) => `
            <article class="comment-card">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <div>
                  <h3 class="card-title">${esc(item.title)}</h3>
                  <div class="card-subtitle">${esc(item.text)}</div>
                </div>
                <button class="mini-button" type="button" data-action="open-drawer" data-drawer="notifications">Open</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Quick reply", "Inbox")}
        <section class="glass-card p-3">
          <form class="form-grid" id="bookingForm">
            <textarea class="textarea-input" name="note" placeholder="Reply to a fan, partner, or promoter"></textarea>
            <button class="primary-button w-100" type="submit">Send message</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderArtistAnalytics() {
    const artist = currentArtist();
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Analytics", "Personalization and growth")}
        <div class="metric-grid">
          ${statTile("Monthly listeners", artist.monthListeners, "bi-play-circle")}
          ${statTile("Followers", artist.followers, "bi-people")}
          ${statTile("Favorites", state.favoriteTrackIds.length, "bi-heart")}
          ${statTile("Recent views", state.recentViews.length, "bi-eye")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Top content", "Recommendations")}
        <div class="stack-list-tight">${tracks.filter((track) => track.artistId === artist.id).map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Listening history", "Personalization")}
        <div class="stack-list-tight">${state.recentlyPlayedIds.map((id) => trackRow(trackById(id))).join("")}</div>
      </div>
    `;
  }

  function renderArtistBooking() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Booking and business enquiries", "Promoters / media / partners")}
        <section class="glass-card p-3">
          <form class="form-grid" id="bookingForm">
            <input class="text-input" name="name" placeholder="Organization / promoter">
            <select class="select-input" name="type">
              <option>Artist booking request</option>
              <option>Partnership request</option>
              <option>Sponsorship enquiry</option>
              <option>Media enquiry</option>
            </select>
            <textarea class="textarea-input" name="note" placeholder="Date, location, budget, and deliverables"></textarea>
            <button class="primary-button w-100" type="submit">Send request</button>
          </form>
        </section>
      </div>
    `;
  }

  function renderArtistStore() {
    const artist = currentArtist();
    const items = merch.filter((item) => item.artistId === artist.id);
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Store", "Artist merch")}
        <div class="stack-list-tight">${items.map((item) => merchCard(item)).join("")}</div>
      </div>
    `;
  }

  function renderArtistMore() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("More", "Artist shortcuts")}
        <div class="label-grid two">
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="artist-profile">Mini-site</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="artist-analytics">Analytics</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="artist-booking">Bookings</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="artist-store">Store</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-news">News</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-communications">Alerts</button>
        </div>
      </div>
    `;
  }

  function renderAdminOverview() {
    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card">
          <div class="hero-topline">Admin console</div>
          <h1>Label control</h1>
          <p>Overview of artists, content, users, revenue, messages, and release flow.</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="set-view" data-view="admin-content">Content queue</button>
            <button class="secondary-button" type="button" data-action="set-view" data-view="admin-revenue">Revenue</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Core metrics", "Overview")}
        <div class="metric-grid">
          ${statTile("Artists", artists.length, "bi-people")}
          ${statTile("Releases", releases.length, "bi-disc")}
          ${statTile("Events", events.length, "bi-calendar-event")}
          ${statTile("Merch items", merch.length, "bi-bag")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Alerts", "Publishing and moderation")}
        <div class="stack-list-tight">
          ${communityThreads.slice(0, 2).map((thread) => commentCard(thread)).join("")}
        </div>
      </div>
    `;
  }

  function renderAdminContent() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Content queue", "Uploads and releases")}
        <div class="stack-list-tight">
          ${releases.map((release) => releaseCard(release, true)).join("")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Moderation", "Comments and posts")}
        <div class="stack-list-tight">${communityThreads.map((thread) => commentCard(thread)).join("")}</div>
      </div>
    `;
  }

  function renderAdminArtists() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Artist roster", "Profiles and access")}
        <div class="stack-list-tight">${artists.map((artist) => artistCard(artist)).join("")}</div>
      </div>
    `;
  }

  function renderAdminUsers() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Users", "Fan account segments")}
        <div class="stack-list-tight">
          <article class="revenue-card">
            <h3 class="card-title">VIP fans</h3>
            <p class="micro-copy mt-2 mb-0">Saved favorites, follows, playlists, and ticket history.</p>
          </article>
          <article class="revenue-card">
            <h3 class="card-title">New subscribers</h3>
            <p class="micro-copy mt-2 mb-0">Newsletter and notification opt-ins.</p>
          </article>
        </div>
      </div>
    `;
  }

  function renderAdminRevenue() {
    const streams = 1200000;
    const merchSales = 840000;
    const ticketSales = 1320000;
    const membershipsTotal = 480000;
    const tipsTotal = 260000;

    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Revenue", "Monetization")}
        <div class="metric-grid">
          ${statTile("Streams", money(streams), "bi-play-circle")}
          ${statTile("Merch", money(merchSales), "bi-bag")}
          ${statTile("Tickets", money(ticketSales), "bi-ticket-perforated")}
          ${statTile("Memberships", money(membershipsTotal), "bi-star")}
        </div>
      </div>

      <div class="section">
        ${sectionHead("Fan support", "Tips and campaigns")}
        <div class="stack-list-tight">
          ${supportCampaigns.map((campaign) => `
            <article class="revenue-card">
              <h3 class="card-title">${esc(campaign.title)}</h3>
              <p class="micro-copy mt-2 mb-0">${esc(campaign.text)}</p>
              <div class="progress mt-3">
                <div class="progress-bar" style="width:${Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))}%"></div>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderAdminCalendar() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Calendar", "Releases and events")}
        <div class="stack-list-tight">
          ${events.map((event) => eventCard(event)).join("")}
        </div>
      </div>
    `;
  }

  function renderAdminMessages() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Messages", "Bookings and enquiries")}
        <div class="stack-list-tight">
          <article class="comment-card">
            <h3 class="card-title">Booking request</h3>
            <p class="micro-copy mt-2 mb-0">Artist booking request from promoter.</p>
          </article>
          <article class="comment-card">
            <h3 class="card-title">Media enquiry</h3>
            <p class="micro-copy mt-2 mb-0">Press interview request for the next release.</p>
          </article>
        </div>
      </div>
    `;
  }

  function renderAdminSettings() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("Settings", "Distribution and brand")}
        <section class="glass-card p-3">
          ${[
            ["Release permissions", "Approve publishing before going live"],
            ["Private livestreams", "Members only access"],
            ["Notification routing", "Email, SMS, push"],
            ["Store checkout", "Merch and ticket handoff"]
          ].map(([title, text]) => `
            <div class="switch-row">
              <div class="switch-copy">
                <strong>${esc(title)}</strong>
                <span>${esc(text)}</span>
              </div>
              <span class="status-pill">On</span>
            </div>
          `).join("")}
        </section>
      </div>
    `;
  }

  function renderAdminMore() {
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("More", "Admin shortcuts")}
        <div class="label-grid two">
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="admin-users">Users</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="admin-calendar">Calendar</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="admin-messages">Messages</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="admin-settings">Settings</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-news">News</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-communications">Alerts</button>
        </div>
      </div>
    `;
  }

  function renderMore() {
    if (state.role === "artist") {
      renderArtistMore();
      return;
    }
    if (state.role === "admin") {
      renderAdminMore();
      return;
    }
    screenHost.innerHTML = `
      <div class="section">
        ${sectionHead("More", "Label shortcuts")}
        <div class="label-grid two">
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-events">Events</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-store">Store</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-community">Community</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-news">News</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-account">Account</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-support">Support</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="fan-communications">Alerts</button>
          <button class="panel-card text-start" type="button" data-action="set-view" data-view="search">Search</button>
        </div>
      </div>
    `;
  }

  function renderScreen() {
    if (!state.authenticated) {
      screenTitle.textContent = "Label Preview";
      authView.classList.add("active");
      screenHost.classList.remove("active");
      bottomNav.innerHTML = "";
      miniPlayerHost.innerHTML = "";
      overlayHost.innerHTML = "";
      modalHost.innerHTML = "";
      activeModal = null;
      renderAuth();
      return;
    }

    screenTitle.textContent = screenLabel(state.view);
    authView.classList.remove("active");
    screenHost.classList.add("active");
    renderRoleTabs();
    renderBottomNav();
    renderMiniPlayer();
    renderOverlay();

    const view = state.view;
    if (view === "fan-home") renderHome();
    else if (view === "fan-discover" || view === "search") renderDiscover();
    else if (view === "fan-music") renderMusic();
    else if (view === "fan-video") renderVideo();
    else if (view === "fan-community") renderCommunity();
    else if (view === "fan-events") renderEvents();
    else if (view === "fan-store") renderStore();
    else if (view === "fan-checkout") renderCheckout();
    else if (view === "fan-account") renderAccount();
    else if (view === "fan-communications") renderCommunications();
    else if (view === "fan-news") renderNews();
    else if (view === "fan-support") renderSupport();
    else if (view === "artist-dashboard") renderArtistDashboard();
    else if (view === "artist-uploads") renderArtistUploads();
    else if (view === "artist-releases") renderArtistReleases();
    else if (view === "artist-chat") renderArtistChat();
    else if (view === "artist-analytics") renderArtistAnalytics();
    else if (view === "artist-booking") renderArtistBooking();
    else if (view === "artist-store") renderArtistStore();
    else if (view === "artist-profile") renderArtistProfile();
    else if (view === "artist-more") renderArtistMore();
    else if (view === "admin-overview") renderAdminOverview();
    else if (view === "admin-content") renderAdminContent();
    else if (view === "admin-artists") renderAdminArtists();
    else if (view === "admin-users") renderAdminUsers();
    else if (view === "admin-revenue") renderAdminRevenue();
    else if (view === "admin-calendar") renderAdminCalendar();
    else if (view === "admin-messages") renderAdminMessages();
    else if (view === "admin-settings") renderAdminSettings();
    else if (view === "admin-more") renderAdminMore();
    else if (view === "release-detail") renderReleaseDetail();
    else if (view === "event-detail") renderEventDetail();
    else if (view === "fan-more") renderMore();
    else renderHome();

    finalizeScreen();
    renderModal();
    appMain.scrollTo({ top: 0, behavior: "smooth" });
    root.classList.add("app-ready");
  }

  function renderReleaseDetail() {
    const release = currentRelease();
    const artist = artistById(release.artistId);
    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card" style="min-height: 360px;">
          <div class="hero-topline">${esc(release.type)} page</div>
          <h1>${esc(release.title)}</h1>
          <p>${esc(artist.name)} • ${shortDate(release.date)}</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="play-track" data-id="${release.tracks[0].id}">Play lead track</button>
            <button class="secondary-button" type="button" data-action="share-release" data-id="${release.id}">Share release</button>
          </div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Cover art", "Release page")}
        <div class="release-art"><img src="${release.cover}" alt="${esc(release.title)}"></div>
      </div>

      <div class="section">
        ${sectionHead("Track listing", "Songs")}
        <div class="stack-list-tight">${release.tracks.map((track) => trackRow(track)).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Credits", "Producer info")}
        <section class="glass-card p-3">
          <div class="micro-copy">${esc(release.credits)}</div>
          <div class="micro-copy mt-2">Producer: ${esc(release.producer)}</div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Lyrics", "Preview")}
        <section class="glass-card p-3">
          <div class="micro-copy">${esc(release.lyrics)}</div>
        </section>
      </div>

      <div class="section">
        ${sectionHead("Streaming links", "Platforms")}
        <div class="chip-row">${release.streaming.map((link) => `<span class="chip">${esc(link)}</span>`).join("")}</div>
      </div>

      <div class="section">
        ${sectionHead("Download links", "Files")}
        <div class="chip-row">
          <span class="chip">${esc(release.download)}</span>
          <span class="chip">${release.licensed ? "Licensed stream" : "Preview only"}</span>
        </div>
      </div>

      <div class="section">
        ${sectionHead("Share buttons", "Actions")}
        <div class="card-actions">
          <button class="secondary-button" type="button" data-action="share-release" data-id="${release.id}">Copy release</button>
          <button class="secondary-button" type="button" data-action="select-artist" data-id="${artist.id}">Open artist</button>
        </div>
      </div>
    `;
  }

  function renderEventDetail() {
    const event = currentEvent();
    const artist = artistById(event.artistId);
    screenHost.innerHTML = `
      <div class="section">
        <section class="hero-card">
          <div class="hero-topline">Event page</div>
          <h1>${esc(event.title)}</h1>
          <p>${esc(artist.name)} • ${longDate(event.date)} • ${esc(event.city)}</p>
          <div class="card-actions">
            <button class="hero-button" type="button" data-action="toggle-rsvp" data-id="${event.id}">${event.rsvp ? "RSVP saved" : "RSVP"}</button>
            <button class="secondary-button" type="button" data-action="toggle-reminder" data-id="${event.id}">${event.reminder ? "Reminder on" : "Reminder"}</button>
          </div>
        </section>
      </div>
      <div class="section">
        ${sectionHead("Venue information", "Details")}
        <section class="glass-card p-3">
          <div class="micro-copy">${esc(event.venue)} • ${esc(event.city)}</div>
          <div class="micro-copy mt-2">${esc(event.details)}</div>
        </section>
      </div>
      <div class="section">
        ${sectionHead("Ticket purchase", "Monetization")}
        <section class="glass-card p-3">
          <div class="d-flex justify-content-between align-items-center">
            <span class="muted-copy">Ticket price</span>
            <strong>${money(event.price)}</strong>
          </div>
          <div class="card-actions mt-3">
            <button class="primary-button" type="button" data-action="set-view" data-view="fan-checkout">Buy ticket</button>
          </div>
        </section>
      </div>
    `;
  }

  function render() {
    root.dataset.theme = state.theme;
    themeToggle.innerHTML = `<i class="bi ${state.theme === "night" ? "bi-sun" : "bi-moon-stars"}" aria-hidden="true"></i>`;
    notifyButton.hidden = !state.authenticated;
    notifyButton.innerHTML = `<i class="bi bi-bell" aria-hidden="true"></i>${state.notifications.length ? `<span class="nav-badge">${state.notifications.length}</span>` : ""}`;
    renderScreen();
    persistState();
  }

  function wireAudioEvents() {
    audio.addEventListener("timeupdate", () => {
      if (state.authenticated) {
        renderMiniPlayer();
        if (screenHost.classList.contains("active") && state.view === "fan-music") {
          renderMusic();
        }
      }
    });

    audio.addEventListener("play", () => {
      renderMiniPlayer();
      if (state.view === "fan-music") renderMusic();
    });

    audio.addEventListener("pause", () => {
      renderMiniPlayer();
      if (state.view === "fan-music") renderMusic();
    });
  }

  function handleClick(event) {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;
    const action = actionTarget.dataset.action;
    const id = actionTarget.dataset.id;
    const mode = actionTarget.dataset.mode;
    const view = actionTarget.dataset.view;
    const drawer = actionTarget.dataset.drawer;
    const kind = actionTarget.dataset.kind;
    const option = actionTarget.dataset.option;
    const key = actionTarget.dataset.key;

    if (action === "set-role") {
      setRole(actionTarget.dataset.role);
      return;
    }
    if (action === "set-view" && view) {
      setView(view);
      return;
    }
    if (action === "go-home") {
      setView(defaultView(state.role));
      return;
    }
    if (action === "switch-auth-mode" && mode) {
      switchAuthMode(mode);
      return;
    }
    if (action === "open-drawer" && drawer) {
      openDrawer(drawer);
      return;
    }
    if (action === "close-drawer") {
      closeDrawer();
      return;
    }
    if (action === "select-artist" && id) {
      setActiveArtist(id);
      openModal("artist", id);
      return;
    }
    if (action === "select-release" && id) {
      setActiveRelease(id);
      openModal("release", id);
      return;
    }
    if (action === "select-event" && id) {
      setActiveEvent(id);
      openModal("event", id);
      return;
    }
    if (action === "select-video" && id) {
      setActiveVideo(id);
      openModal("video", id);
      return;
    }
    if (action === "close-modal") {
      closeModal();
      return;
    }
    if (action === "play-track" && id) {
      togglePlay(id);
      return;
    }
    if (action === "toggle-favorite-track" && id) {
      toggleFavoriteTrack(id);
      return;
    }
    if (action === "toggle-follow-artist" && id) {
      toggleFollowArtist(id);
      return;
    }
    if (action === "toggle-cart" && id) {
      toggleCart(id);
      return;
    }
    if (action === "toggle-reminder" && id) {
      toggleReminder(id);
      return;
    }
    if (action === "toggle-rsvp" && id) {
      toggleRsvp(id);
      return;
    }
    if (action === "share-track" && id) {
      const track = trackById(id);
      shareText(`${track.title} by ${artistById(track.artistId).name}`, "Track link");
      return;
    }
    if (action === "share-release" && id) {
      const release = releaseById(id);
      shareText(`${release.title} by ${artistById(release.artistId).name}`, "Release link");
      return;
    }
    if (action === "share-video" && id) {
      const video = videoById(id);
      shareText(`${video.title} by ${artistById(video.artistId).name}`, "Video link");
      return;
    }
    if (action === "share-merch" && id) {
      const item = merchById(id);
      shareText(`${item.title} by ${artistById(item.artistId).name}`, "Merch link");
      return;
    }
    if (action === "share-artist" && id) {
      const artist = artistById(id);
      shareText(`${artist.name} on ExeptionalCrew`, "Artist link");
      return;
    }
    if (action === "simulate-upload" && kind) {
      simulateUpload(kind);
      return;
    }
    if (action === "vote-poll" && option) {
      votePoll(option);
      return;
    }
    if (action === "set-account-mode" && mode) {
      state.accountMode = mode;
      persistState();
      render();
      return;
    }
    if (action === "account-auth") {
      pushNote("Account action", "Fan account flow previewed.", "bi-person-check");
      return;
    }
    if (action === "confirm-checkout") {
      state.cartIds = [];
      persistState();
      pushNote("Checkout complete", "Order placed in demo mode.", "bi-bag-check");
      render();
      return;
    }
    if (action === "toggle-pref" && key) {
      state.notificationPrefs[key] = !state.notificationPrefs[key];
      persistState();
      render();
      pushNote("Preference updated", `${key} notification switched ${state.notificationPrefs[key] ? "on" : "off"}.`, "bi-sliders");
      return;
    }
  }

  function handleSubmit(event) {
    if (event.target.id === "authForm") {
      submitAuth(event);
      return;
    }
    if (event.target.dataset.form === "newsletter" || event.target.id === "playlistForm") {
      if (event.target.id === "playlistForm") {
        savePlaylist(event);
      } else {
        submitNewsletter(event);
      }
      return;
    }
    if (event.target.id === "communityForm") {
      submitCommunity(event);
      return;
    }
    if (event.target.id === "bookingForm") {
      submitBooking(event);
      return;
    }
  }

  function handleInput(event) {
    const target = event.target;
    if (target.name === "discover") {
      state.discoverQuery = target.value;
      persistState();
      render();
      return;
    }
    if (target.name === "community") {
      state.communityDraft = target.value;
      return;
    }
    if (target.name === "note" && target.closest("#bookingForm")) {
      state.bookingDraft = target.value;
      return;
    }
  }

  function handleAudioSeek(event) {
    const target = event.target;
    if (target.id === "seekBar" && audio.duration) {
      audio.currentTime = (Number(target.value) / 100) * audio.duration;
      renderMiniPlayer();
      if (state.view === "fan-music") renderMusic();
    }
  }

  function handleKey(event) {
    if (event.key === "Escape" && activeModal) {
      closeModal();
      return;
    }
    if (event.key === "Escape" && state.drawer) {
      closeDrawer();
    }
  }

  window.addEventListener("click", (event) => {
    const notificationButton = event.target.closest("#notifyButton");
    if (notificationButton) {
      openDrawer("notifications");
      return;
    }
    const themeButton = event.target.closest("#themeToggle");
    if (themeButton) {
      toggleTheme();
      return;
    }
    handleClick(event);
  });

  window.addEventListener("submit", handleSubmit);
  window.addEventListener("input", handleInput);
  window.addEventListener("change", handleAudioSeek);
  window.addEventListener("keydown", handleKey);
  audio.addEventListener("ended", () => {
    showToast("Queue ended", "Demo audio loop finished.", "bi-music-note-beamed");
  });
  wireAudioEvents();

  renderRoleTabs();
  renderAuth();
  render();
  root.classList.toggle("app-ready", state.authenticated);
})();
