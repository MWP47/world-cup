// --- App Configuration & State ---
const state = {
  apiBaseUrl: localStorage.getItem('apiBaseUrl') || 'https://streamed.pk',
  useProxy: localStorage.getItem('useProxy') === 'true',
  sandboxMode: localStorage.getItem('sandboxMode') === 'true',
  currentSport: 'all',
  allMatches: [],
  selectedMatch: null,
  activeStream: null,
  chatInterval: null,
  onlineUsersCount: 12420,
};

// If proxy is enabled, overwrite the API base URL to point to localhost
if (state.useProxy) {
  state.apiBaseUrl = 'http://localhost:3000';
}

// --- High-Fidelity Mock Data (Sandbox / Fallback Mode) ---
const mockSports = [
  { id: 'football', name: 'Football' },
  { id: 'basketball', name: 'Basketball' },
  { id: 'tennis', name: 'Tennis' },
  { id: 'hockey', name: 'Hockey' },
  { id: 'baseball', name: 'Baseball' },
  { id: 'mma', name: 'MMA' },
  { id: 'boxing', name: 'Boxing' }
];

const mockMatches = [
  {
    id: "mock_match_01",
    title: "Argentina vs France",
    category: "football",
    date: Date.now() - 45 * 60 * 1000, // Live (45 mins ago)
    popular: true,
    teams: {
      home: { name: "Argentina", badge: "arg" },
      away: { name: "France", badge: "fra" }
    },
    sources: [
      { source: "alpha", id: "arg-fra-alpha" },
      { source: "bravo", id: "arg-fra-bravo" },
      { source: "charlie", id: "arg-fra-charlie" }
    ]
  },
  {
    id: "mock_match_02",
    title: "Los Angeles Lakers vs Golden State Warriors",
    category: "basketball",
    date: Date.now() - 20 * 60 * 1000, // Live
    popular: true,
    teams: {
      home: { name: "LA Lakers", badge: "lal" },
      away: { name: "GS Warriors", badge: "gsw" }
    },
    sources: [
      { source: "delta", id: "lal-gsw-delta" },
      { source: "echo", id: "lal-gsw-echo" }
    ]
  },
  {
    id: "mock_match_03",
    title: "Novak Djokovic vs Carlos Alcaraz",
    category: "tennis",
    date: Date.now() - 90 * 60 * 1000, // Live
    popular: true,
    teams: {
      home: { name: "Novak Djokovic", badge: "djok" },
      away: { name: "Carlos Alcaraz", badge: "alca" }
    },
    sources: [
      { source: "foxtrot", id: "djok-alca-fox" }
    ]
  },
  {
    id: "mock_match_04",
    title: "Manchester City vs Real Madrid",
    category: "football",
    date: Date.now() + 4 * 60 * 60 * 1000, // Upcoming (in 4 hours)
    popular: true,
    teams: {
      home: { name: "Man City", badge: "mci" },
      away: { name: "Real Madrid", badge: "rma" }
    },
    sources: [
      { source: "alpha", id: "mci-rma-alpha" }
    ]
  },
  {
    id: "mock_match_05",
    title: "Boston Bruins vs Toronto Maple Leafs",
    category: "hockey",
    date: Date.now() + 24 * 60 * 60 * 1000, // Tomorrow
    popular: false,
    teams: {
      home: { name: "Boston Bruins", badge: "bos" },
      away: { name: "Toronto Maple Leafs", badge: "tor" }
    },
    sources: [
      { source: "golf", id: "bos-tor-golf" }
    ]
  },
  {
    id: "mock_match_06",
    title: "Jon Jones vs Stipe Miocic",
    category: "mma",
    date: Date.now() + 48 * 60 * 60 * 1000, // 2 days from now
    popular: true,
    teams: {
      home: { name: "Jon Jones", badge: "jones" },
      away: { name: "Stipe Miocic", badge: "mioc" }
    },
    sources: [
      { source: "hotel", id: "jones-mioc-hotel" }
    ]
  }
];

const mockStreams = {
  "arg-fra-alpha": [
    { id: "str_01", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/510884976?autoplay=1&muted=1", source: "alpha" },
    { id: "str_02", streamNo: 2, language: "Spanish", hd: true, embedUrl: "https://player.vimeo.com/video/876295552?autoplay=1&muted=1", source: "alpha" }
  ],
  "arg-fra-bravo": [
    { id: "str_03", streamNo: 1, language: "French", hd: false, embedUrl: "https://player.vimeo.com/video/358874987?autoplay=1&muted=1", source: "bravo" }
  ],
  "arg-fra-charlie": [
    { id: "str_04", streamNo: 1, language: "Arabic", hd: true, embedUrl: "https://player.vimeo.com/video/22439234?autoplay=1&muted=1", source: "charlie" }
  ],
  "lal-gsw-delta": [
    { id: "str_05", streamNo: 1, language: "English (US)", hd: true, embedUrl: "https://player.vimeo.com/video/140889249?autoplay=1&muted=1", source: "delta" }
  ],
  "lal-gsw-echo": [
    { id: "str_06", streamNo: 1, language: "Portuguese", hd: false, embedUrl: "https://player.vimeo.com/video/293231454?autoplay=1&muted=1", source: "echo" }
  ],
  "djok-alca-fox": [
    { id: "str_07", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/284908077?autoplay=1&muted=1", source: "foxtrot" },
    { id: "str_08", streamNo: 2, language: "Serbian", hd: false, embedUrl: "https://player.vimeo.com/video/284908077?autoplay=1&muted=1", source: "foxtrot" }
  ],
  "mci-rma-alpha": [
    { id: "str_09", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/510884976?autoplay=1&muted=1", source: "alpha" }
  ],
  "bos-tor-golf": [
    { id: "str_10", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/358874987?autoplay=1&muted=1", source: "golf" }
  ],
  "jones-mioc-hotel": [
    { id: "str_11", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/140889249?autoplay=1&muted=1", source: "hotel" }
  ]
};

const chatUsernames = ["ApexStriker", "GoalMachine99", "CR7_Fanatic", "MessiMagic", "DribbleKing", "Defense101", "GamerX", "UltraFooty", "LeBronStandard", "NetRippers", "CourtGeneral", "SlamDunk", "DeuceMaster", "VantagePoint", "IceColdPuck", "SlapshotPro", "CageWarrior", "SouthpawStrik", "UppercutJoe"];
const chatMessagesFootball = [
  "Goal!!!!!!! What a play!",
  "Are you guys seeing this live?",
  "Ref is absolutely blind today.",
  "Argentina looks unstoppable",
  "Is the stream lagging for anyone else? Mine is 1080p smoothly.",
  "Nah, stream is perfect for me. Alpha source is crisp.",
  "VAMOS ARGENTINA!!!",
  "Mbappe needs to wake up in this match",
  "This midfield press from France is insane.",
  "Yellow card for sure!",
  "What a save by Martinez! Unbelievable!",
  "OMG what a strike!"
];
const chatMessagesBasketball = [
  "LAKERS IN 5!",
  "Curry is putting on a clinic tonight.",
  "That stepback was nasty!!!",
  "Defense is nonexistent right now.",
  "Warriors run is starting now, watch.",
  "Is Bron playing tonight?",
  "He's heating up!",
  "Stream is crystal clear, thanks guys.",
  "What a block! Get that outta here!",
  "Threeeeeee pointer!"
];
const chatMessagesGeneral = [
  "Wow, what a match!",
  "This is peak sports performance.",
  "Who is your money on?",
  "Glad I found this stream.",
  "Quality is actually so good.",
  "Which source is best? Bravo or Alpha?",
  "They are playing so aggressively today.",
  "Highlight reel material right there."
];

// --- Helper Functions ---

function getBadgeUrl(badgeId) {
  // If sandbox mode is on, or if we have locally mapped mock badge codes, return a placeholder SVG or nice CSS gradient
  if (state.sandboxMode || badgeId.length <= 4) {
    return `https://placehold.co/100x100/161a21/00f0ff?text=${badgeId.toUpperCase()}`;
  }
  // Otherwise build the official Images API badge URL
  return `${state.apiBaseUrl}/api/images/badge/${badgeId}.webp`;
}

function getLiveStatus(timestamp) {
  // Simple check: matches started within the last 2.5 hours are assumed live
  const now = Date.now();
  const matchTime = Number(timestamp);
  const diff = now - matchTime;
  return diff >= 0 && diff <= 2.5 * 60 * 60 * 1000;
}

// --- DOM elements ---
const el = {
  sportsTabsList: document.getElementById('sports-tabs-list'),
  matchesListGrid: document.getElementById('matches-list-grid'),
  matchesLoading: document.getElementById('matches-loading'),
  matchesError: document.getElementById('matches-error'),
  matchesEmpty: document.getElementById('matches-empty'),
  gridTitle: document.getElementById('grid-title'),
  searchBar: document.getElementById('search-bar'),
  retryFetchBtn: document.getElementById('retry-fetch-btn'),
  
  // Settings modal
  openSettings: document.getElementById('open-settings'),
  settingsOverlay: document.getElementById('settings-overlay'),
  closeSettings: document.getElementById('close-settings'),
  toggleProxy: document.getElementById('toggle-proxy'),
  toggleSandbox: document.getElementById('toggle-sandbox'),
  settingApiUrl: document.getElementById('setting-api-url'),
  saveSettings: document.getElementById('save-settings'),
  errorText: document.getElementById('error-text'),

  // Player Section
  playerSection: document.getElementById('player-section'),
  playerPlaceholder: document.getElementById('player-placeholder'),
  videoIframe: document.getElementById('video-iframe'),
  playerMatchCategory: document.getElementById('player-match-category'),
  playerMatchTitle: document.getElementById('player-match-title'),
  streamSourceTabs: document.getElementById('stream-source-tabs'),

  // Chat Section
  chatMessagesContainer: document.getElementById('chat-messages-container'),
  chatForm: document.getElementById('chat-form'),
  chatInput: document.getElementById('chat-input'),
  chatOnlineCount: document.getElementById('chat-online-count'),
};

// --- Initialization & API Calls ---

document.addEventListener('DOMContentLoaded', () => {
  initSettings();
  loadSportsCategories();
  fetchMatches();
  setupEventListeners();
  startUserCounter();
});

function initSettings() {
  el.toggleProxy.checked = state.useProxy;
  el.toggleSandbox.checked = state.sandboxMode;
  el.settingApiUrl.value = state.apiBaseUrl;
  
  // Disable API URL input if sandbox mode is on
  el.settingApiUrl.disabled = state.sandboxMode;
}

function setupEventListeners() {
  // Navigation Tabs (All, Live, Popular)
  el.sportsTabsList.addEventListener('click', (e) => {
    const tab = e.target.closest('.sport-tab');
    if (!tab) return;
    
    document.querySelectorAll('.sport-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    state.currentSport = tab.dataset.sportId;
    updateGridTitle();
    fetchMatches();
  });

  // Search filter
  el.searchBar.addEventListener('input', () => {
    filterMatchesAndRender();
  });

  // Settings Modal controls
  el.openSettings.addEventListener('click', () => {
    el.settingsOverlay.classList.add('active');
  });

  el.closeSettings.addEventListener('click', () => {
    el.settingsOverlay.classList.remove('active');
  });

  el.toggleSandbox.addEventListener('change', (e) => {
    el.settingApiUrl.disabled = e.target.checked;
  });

  el.saveSettings.addEventListener('click', () => {
    const useProxy = el.toggleProxy.checked;
    const sandboxMode = el.toggleSandbox.checked;
    let apiUrl = el.settingApiUrl.value.trim();

    if (useProxy && !sandboxMode) {
      apiUrl = 'http://localhost:3000';
    } else if (!useProxy && !sandboxMode && apiUrl.includes('localhost')) {
      apiUrl = 'https://streamed.pk';
    }

    localStorage.setItem('useProxy', useProxy);
    localStorage.setItem('sandboxMode', sandboxMode);
    localStorage.setItem('apiBaseUrl', apiUrl);

    // Refresh state
    state.useProxy = useProxy;
    state.sandboxMode = sandboxMode;
    state.apiBaseUrl = apiUrl;

    el.settingsOverlay.classList.remove('active');
    
    // Reload categories and matches
    loadSportsCategories();
    fetchMatches();
  });

  el.retryFetchBtn.addEventListener('click', () => {
    fetchMatches();
  });

  // Chat Submission
  el.chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msgText = el.chatInput.value.trim();
    if (!msgText) return;

    appendChatMessage('You', msgText, true);
    el.chatInput.value = '';
    
    // Scroll chat to bottom
    el.chatMessagesContainer.scrollTop = el.chatMessagesContainer.scrollHeight;
  });
}

function updateGridTitle() {
  let text = 'Live & Upcoming Streams';
  let iconClass = 'fa-circle-dot';
  
  if (state.currentSport === 'live') {
    text = 'Currently Live Matches';
    iconClass = 'fa-tower-broadcast';
  } else if (state.currentSport === 'popular') {
    text = 'Popular Match Schedules';
    iconClass = 'fa-fire';
  } else if (state.currentSport !== 'all') {
    const sportName = mockSports.find(s => s.id === state.currentSport)?.name || state.currentSport;
    text = `${sportName} Streams`;
    iconClass = 'fa-trophy';
  }
  
  el.gridTitle.innerHTML = `<i class="fa-solid ${iconClass}" style="color: var(--accent-cyan);"></i> ${text}`;
}

// Load sport navigation tabs dynamically
async function loadSportsCategories() {
  let sports = [];
  
  if (state.sandboxMode) {
    sports = mockSports;
  } else {
    try {
      const res = await fetch(`${state.apiBaseUrl}/api/sports`);
      if (!res.ok) throw new Error('CORS or Network Error');
      sports = await res.json();
    } catch (err) {
      console.warn('Failed to load sports from API, using default list:', err.message);
      sports = mockSports;
    }
  }

  // Clear existing sport tabs (except the default static ones: all, live, popular)
  const staticTabs = Array.from(el.sportsTabsList.querySelectorAll('li')).slice(0, 3);
  el.sportsTabsList.innerHTML = '';
  staticTabs.forEach(t => el.sportsTabsList.appendChild(t));

  // Render the retrieved sports
  sports.forEach(sport => {
    const li = document.createElement('li');
    li.className = 'sport-tab';
    li.dataset.sportId = sport.id;
    li.textContent = sport.name;
    
    // Set active class if this was the active sport
    if (state.currentSport === sport.id) {
      li.classList.add('active');
    }
    
    el.sportsTabsList.appendChild(li);
  });
}

// Fetch matches from API or fallback to mock data
async function fetchMatches() {
  showLoading();
  state.allMatches = [];

  if (state.sandboxMode) {
    // Simulate slight loading delay for premium feel
    setTimeout(() => {
      let data = mockMatches;
      if (state.currentSport === 'live') {
        data = mockMatches.filter(m => getLiveStatus(m.date));
      } else if (state.currentSport === 'popular') {
        data = mockMatches.filter(m => m.popular);
      } else if (state.currentSport !== 'all') {
        data = mockMatches.filter(m => m.category === state.currentSport);
      }
      state.allMatches = data;
      renderMatches(data);
    }, 400);
    return;
  }

  // Determine correct endpoint URL
  let endpoint = `${state.apiBaseUrl}/api/matches/all`;
  
  if (state.currentSport === 'live') {
    endpoint = `${state.apiBaseUrl}/api/matches/live`;
  } else if (state.currentSport === 'popular') {
    endpoint = `${state.apiBaseUrl}/api/matches/all/popular`;
  } else if (state.currentSport !== 'all') {
    endpoint = `${state.apiBaseUrl}/api/matches/${state.currentSport}`;
  }

  try {
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('Response code ' + res.statusCode);
    const matches = await res.json();
    
    state.allMatches = matches;
    renderMatches(matches);
  } catch (err) {
    console.error('Fetch Matches Error:', err);
    showError(err.message);
  }
}

// --- View Rendering Functions ---

function showLoading() {
  el.matchesLoading.style.display = 'flex';
  el.matchesListGrid.style.display = 'none';
  el.matchesError.style.display = 'none';
  el.matchesEmpty.style.display = 'none';
}

function showError(msg) {
  el.matchesLoading.style.display = 'none';
  el.matchesListGrid.style.display = 'none';
  el.matchesError.style.display = 'flex';
  el.matchesEmpty.style.display = 'none';
  el.errorText.innerHTML = `Unable to fetch matches from <strong>${state.apiBaseUrl}</strong>. ${msg ? '<br><small>('+msg+')</small>' : ''}`;
}

function showEmpty() {
  el.matchesLoading.style.display = 'none';
  el.matchesListGrid.style.display = 'none';
  el.matchesError.style.display = 'none';
  el.matchesEmpty.style.display = 'block';
}

function renderMatches(matches) {
  el.matchesLoading.style.display = 'none';
  
  if (!matches || matches.length === 0) {
    showEmpty();
    return;
  }

  el.matchesListGrid.style.display = 'grid';
  el.matchesError.style.display = 'none';
  el.matchesEmpty.style.display = 'none';
  el.matchesListGrid.innerHTML = '';

  matches.forEach(match => {
    const isLive = getLiveStatus(match.date) || state.currentSport === 'live';
    const matchTime = new Date(match.date).toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
    
    const card = document.createElement('div');
    card.className = 'match-card';
    card.addEventListener('click', () => selectMatchForPlayback(match));

    // Card Header Info (Live Badge or Time Badge)
    let headerBadge = `<div class="card-time-badge"><i class="fa-regular fa-clock"></i> ${matchTime}</div>`;
    if (isLive) {
      headerBadge = `<div class="card-live-badge"><i class="fa-solid fa-circle"></i> Live</div>`;
    }

    // Teams body layout
    let teamsLayout = '';
    if (match.teams && (match.teams.home || match.teams.away)) {
      const homeName = match.teams.home ? match.teams.home.name : 'TBD';
      const homeBadge = match.teams.home ? getBadgeUrl(match.teams.home.badge) : '';
      
      const awayName = match.teams.away ? match.teams.away.name : 'TBD';
      const awayBadge = match.teams.away ? getBadgeUrl(match.teams.away.badge) : '';

      teamsLayout = `
        <div class="team-row">
          <div class="team-info">
            <div class="team-badge-container">
              <img src="${homeBadge}" alt="${homeName}" onerror="this.src='https://placehold.co/100/161a21/ffffff?text=?'">
            </div>
            <span class="team-name">${homeName}</span>
          </div>
        </div>
        <div class="card-vs">VS</div>
        <div class="team-row">
          <div class="team-info">
            <div class="team-badge-container">
              <img src="${awayBadge}" alt="${awayName}" onerror="this.src='https://placehold.co/100/161a21/ffffff?text=?'">
            </div>
            <span class="team-name">${awayName}</span>
          </div>
        </div>
      `;
    } else {
      teamsLayout = `<div class="match-title-fallback">${match.title}</div>`;
    }

    card.innerHTML = `
      <div class="card-header-info">
        <span class="card-category">${match.category}</span>
        ${headerBadge}
      </div>
      <div class="card-teams-body">
        ${teamsLayout}
      </div>
      <div class="card-footer-info">
        <span class="sources-count">
          <i class="fa-solid fa-tv"></i> ${match.sources ? match.sources.length : 0} Sources
        </span>
        <button class="watch-now-btn">
          Watch Live <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    `;

    el.matchesListGrid.appendChild(card);
  });
}

function filterMatchesAndRender() {
  const query = el.searchBar.value.toLowerCase().trim();
  if (!query) {
    renderMatches(state.allMatches);
    return;
  }

  const filtered = state.allMatches.filter(match => {
    const titleMatch = match.title.toLowerCase().includes(query);
    const categoryMatch = match.category.toLowerCase().includes(query);
    let teamMatch = false;
    if (match.teams) {
      const homeTeam = match.teams.home?.name.toLowerCase() || '';
      const awayTeam = match.teams.away?.name.toLowerCase() || '';
      teamMatch = homeTeam.includes(query) || awayTeam.includes(query);
    }
    return titleMatch || categoryMatch || teamMatch;
  });

  renderMatches(filtered);
}

// --- Player & Stream Source Management ---

async function selectMatchForPlayback(match) {
  state.selectedMatch = match;
  
  // Show Player Section, Hide Placeholder
  el.playerSection.style.display = 'grid';
  el.playerPlaceholder.style.display = 'none';
  el.videoIframe.style.display = 'block';
  
  // Update UI Meta Info
  el.playerMatchCategory.textContent = match.category;
  el.playerMatchTitle.textContent = match.title;
  
  // Fetch Streams for this match
  let streams = [];
  
  if (state.sandboxMode) {
    // Load from local mocks
    const firstSource = match.sources[0];
    if (firstSource && mockStreams[firstSource.id]) {
      streams = mockStreams[firstSource.id];
    } else {
      // Fallback placeholder stream in case sources don't line up
      streams = [
        { id: "s_fallback", streamNo: 1, language: "English", hd: true, embedUrl: "https://player.vimeo.com/video/510884976?autoplay=1&muted=1", source: "alpha" }
      ];
    }
    renderStreamTabs(streams);
  } else {
    // Dynamic Fetch
    el.streamSourceTabs.innerHTML = '<span style="font-size: 0.85rem; color: var(--text-muted);">Fetching stream sources...</span>';
    
    // We try to request stream resources from the first source
    if (match.sources && match.sources.length > 0) {
      const source = match.sources[0];
      try {
        const res = await fetch(`${state.apiBaseUrl}/api/stream/${source.source}/${source.id}`);
        if (!res.ok) throw new Error('Stream request failed');
        streams = await res.json();
        
        renderStreamTabs(streams);
      } catch (err) {
        console.error('Failed to load stream sources:', err);
        el.streamSourceTabs.innerHTML = `
          <span style="font-size: 0.85rem; color: var(--accent-red); margin-right: 10px;">Failed to load streams.</span>
          <button class="retry-btn" style="padding: 4px 10px; font-size: 0.75rem;" onclick="retryStreamFetch()">Retry</button>
        `;
      }
    } else {
      el.streamSourceTabs.innerHTML = '<span style="font-size: 0.85rem; color: var(--accent-red);">No streams available for this event.</span>';
    }
  }

  // Start Simulated Live Chat for this match
  setupChatForMatch(match);
  
  // Smooth scroll to video player
  el.playerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderStreamTabs(streams) {
  el.streamSourceTabs.innerHTML = '';
  
  if (!streams || streams.length === 0) {
    el.streamSourceTabs.innerHTML = '<span style="font-size: 0.85rem; color: var(--text-muted);">No streams found.</span>';
    return;
  }

  streams.forEach((stream, index) => {
    const btn = document.createElement('button');
    btn.className = `stream-tab-btn ${index === 0 ? 'active' : ''}`;
    
    let hdBadge = stream.hd ? '<span class="hd-badge">HD</span>' : '';
    
    btn.innerHTML = `
      <i class="fa-solid fa-play"></i> 
      <span>Stream ${stream.streamNo} (${stream.language})</span> 
      ${hdBadge}
    `;
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.stream-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadStream(stream.embedUrl);
    });

    el.streamSourceTabs.appendChild(btn);
  });

  // Load the first stream by default
  loadStream(streams[0].embedUrl);
}

function loadStream(embedUrl) {
  state.activeStream = embedUrl;
  
  // Set iframe source
  el.videoIframe.src = embedUrl;
}

function retryStreamFetch() {
  if (state.selectedMatch) {
    selectMatchForPlayback(state.selectedMatch);
  }
}

// --- Live Chat Simulation ---

function setupChatForMatch(match) {
  // Clear existing chat messages
  el.chatMessagesContainer.innerHTML = '';
  
  // Clear existing interval
  if (state.chatInterval) {
    clearInterval(state.chatInterval);
  }

  // Append a welcome bot message
  appendChatMessage('StreamBot', `Welcome to the live chat for ${match.title}! Please follow the guidelines and enjoy the stream.`, false, 'var(--accent-cyan)');

  // Determine chat list based on category
  let chatPool = chatMessagesGeneral;
  if (match.category === 'football') {
    chatPool = chatMessagesFootball;
  } else if (match.category === 'basketball') {
    chatPool = chatMessagesBasketball;
  }

  // Pre-populate chat with 4 messages for active feel
  for (let i = 0; i < 4; i++) {
    const user = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
    const text = chatPool[Math.floor(Math.random() * chatPool.length)];
    appendChatMessage(user, text, false);
  }

  // Start interval to simulate chat
  state.chatInterval = setInterval(() => {
    const user = chatUsernames[Math.floor(Math.random() * chatUsernames.length)];
    const text = chatPool[Math.floor(Math.random() * chatPool.length)];
    appendChatMessage(user, text, false);
  }, Math.random() * 2000 + 2000); // Send message every 2 to 4 seconds
}

function appendChatMessage(username, text, isUser = false, customColor = '') {
  const msg = document.createElement('div');
  msg.className = 'chat-msg';
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  
  // Generate random username color if not specified
  const nameColor = isUser ? 'var(--accent-neon)' : (customColor || getRandomColor());
  
  msg.innerHTML = `
    <div class="chat-msg-meta">
      <span class="chat-username" style="color: ${nameColor}">${username}</span>
      <span class="chat-time">${time}</span>
    </div>
    <div class="chat-text">${text}</div>
  `;

  el.chatMessagesContainer.appendChild(msg);
  
  // Keep scrolling to bottom as new messages arrive
  el.chatMessagesContainer.scrollTop = el.chatMessagesContainer.scrollHeight;

  // Limit total messages inside DOM to 50 to prevent memory leak/slowdown
  while (el.chatMessagesContainer.children.length > 50) {
    el.chatMessagesContainer.removeChild(el.chatMessagesContainer.firstChild);
  }
}

function getRandomColor() {
  const colors = [
    '#ff79c6', // Pink
    '#8be9fd', // Cyan
    '#50fa7b', // Green
    '#ffb86c', // Orange
    '#bd93f9', // Purple
    '#ff5555', // Red
    '#f1fa8c', // Yellow
    '#00f0ff'  // Light Blue
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function startUserCounter() {
  // Randomly adjust user count to make it look active
  setInterval(() => {
    const shift = Math.floor(Math.random() * 20) - 10;
    state.onlineUsersCount += shift;
    el.chatOnlineCount.textContent = state.onlineUsersCount.toLocaleString();
  }, 5000);
}
