const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username');
const loginBox = document.getElementById('login-box');
const mainApp = document.getElementById('main-app');
const userNameSpan = document.getElementById('user-name');
const songSearch = document.getElementById('song-search');
const playlistDiv = document.getElementById('playlist');
const languageSelect = document.getElementById('language-select');

loginBtn.onclick = () => {
  const username = usernameInput.value.trim();
  if (username) {
    loginBox.style.display = 'none';
    mainApp.style.display = 'block';
    userNameSpan.textContent = username;
    fetchSongs(languageSelect.value);  // Load songs in default language on login
  } else {
    alert('Please enter your name.');
  }
};

languageSelect.onchange = () => {
  const lang = languageSelect.value;
  const query = songSearch.value.trim();
  fetchSongs(query.length > 2 ? query : lang);
};

songSearch.addEventListener('input', () => {
  const query = songSearch.value.trim();
  const lang = languageSelect.value;
  if (query.length > 2) {
    fetchSongs(query);
  } else {
    fetchSongs(lang);
  }
});

async function fetchSongs(query) {
  playlistDiv.innerHTML = '<p>Loading songs...</p>';
  try {
    // The iTunes API uses 'term' to search for songs - adding language as prefix is a simple filter
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=20&country=IN`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.results.length > 0) {
      displaySongs(data.results);
    } else {
      playlistDiv.innerHTML = '<p>No songs found.</p>';
    }
  } catch (error) {
    playlistDiv.innerHTML = '<p>Error loading songs.</p>';
    console.error('Fetch error:', error);
  }
}

function displaySongs(songs) {
  playlistDiv.innerHTML = songs.map(song => `
        <div class="song-item">
            <img src="${song.artworkUrl100.replace('100x100bb', '200x200bb')}" alt="${song.trackName}" />
            <div class="song-title">${song.trackName || song.collectionName}</div>
            <audio controls src="${song.previewUrl}"></audio>
            <div>${song.artistName}</div>
        </div>
    `).join('');
}
