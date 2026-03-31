// Global variables
let currentSong = null;
let isPlaying = false;
let isMuted = false;
let currentVolume = 0.7;
let currentProgress = 0;
let currentAudio = null;
let currentSongIndex = 0;

// Demo music data with actual audio URLs and album art images
let musicLibrary = [

    { 
        id: 8,
        title: "Thunder Storm", 
        artist: "Weather Sounds", 
        icon: "⛈️",
        image: "https://images.unsplash.com/photo-1669000330714-9b34f8a37a37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRodW5kZXIlMjBzdG9ybXxlbnwwfHwwfHx8MA%3D%3D",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        duration: "4:45"
    },
            { 
        id: 9,
        title: "Digital Dreams", 
        artist: "Cyber Beats", 
        icon: "💻",
        image: "https://images.unsplash.com/photo-1662912403386-44f0560ef46f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRpZ2l0YWwlMjBkcmVhbXN8ZW58MHx8MHx8fDA%3D",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        duration: "3:38"
    },
    { 
        id: 1,
        title: "Cosmic Dreams", 
        artist: "Stellar Sounds", 
        icon: "🎵",
        image: "https://media.istockphoto.com/id/1073040070/photo/illustration-of-sharks-forming-a-circle-under-a-boat-in-water.webp?a=1&b=1&s=612x612&w=0&k=20&c=8YWc3yZybe_gCRSjrmy0TI9wkTDyHQd1JKTXwFSqRt4=",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        duration: "3:45"
    },
            { 
        id: 7,
        title: "Moonlight Serenade", 
        artist: "Luna Collective", 
        icon: "🌙",
        image: "https://images.unsplash.com/photo-1504466334719-af4ae9f12ad0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vb25saWdodCUyMHNlcmVuYWRlfGVufDB8fDB8fHww",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        duration: "3:17"
    },
            { 
        id: 6,
        title: "Sunset Melody", 
        artist: "Golden Hour", 
        icon: "🌅",
        image: "https://images.unsplash.com/photo-1726678273201-1d6c161f3239?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fHN1bnNldCUyMG1lbG9keXxlbnwwfHwwfHx8MA%3D%3D",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        duration: "4:33"
    },
    { 
        id: 2,
        title: "Ocean Waves", 
        artist: "Aqua Vibes", 
        icon: "🌊",
        image: "https://images.unsplash.com/photo-1563318422-dff861eb4edb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fG9jZWFuJTIwd2F2ZXN8ZW58MHx8MHx8fDA%3D",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        duration: "4:12"
    },
    { 
        id: 3,
        title: "Electric Nights", 
        artist: "Neon Dreams", 
        icon: "⚡",
        image: "https://images.unsplash.com/photo-1577866906975-62bfc5ebf5c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGVsZWN0cmljJTIwbmlnaHRzfGVufDB8fDB8fHww",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        duration: "3:28"
    },
    { 
        id: 4,
        title: "Mountain Echo", 
        artist: "Alpine Beats", 
        icon: "🏔️",
        image: "https://plus.unsplash.com/premium_photo-1701091957379-923adda557b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bW91bnRhaW4lMjBlY2hvfGVufDB8fDB8fHww",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        duration: "5:01"
    },
    { 
        id: 5,
        title: "Urban Flow", 
        artist: "City Rhythms", 
        icon: "🏙️",
        image: "https://images.unsplash.com/photo-1525024496050-43f3c038e78f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fHVyYmFuJTIwZmxvd3xlbnwwfHwwfHx8MA%3D%3D",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        duration: "3:55"
    },



    { 
        id: 10,
        title: "Forest Whispers", 
        artist: "Nature Sounds", 
        icon: "🌲",
        image: "https://images.unsplash.com/photo-1541336817102-1ce19112c4f3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZvcmVzdCUyMHdoaXNwZXJzfGVufDB8fDB8fHww",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        duration: "4:22"
    }
];

// Favorites management
let favorites = JSON.parse(localStorage.getItem('musicFlowFavorites')) || [];

function toggleFavorite(songId, event) {
    event.stopPropagation(); // Prevent triggering card click
    
    const index = favorites.indexOf(songId);
    if (index === -1) {
        favorites.push(songId);
        showNotification('Added to favorites! ❤️');
    } else {
        favorites.splice(index, 1);
        showNotification('Removed from favorites! 💔');
    }
    localStorage.setItem('musicFlowFavorites', JSON.stringify(favorites));
    
    // Update UI
    updateFavoriteButtons();
    renderFavoritesPage();
}

function isFavorite(songId) {
    return favorites.includes(songId);
}

// Page navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    // If showing favorites page, render it
    if (pageId === 'favorites') {
        renderFavoritesPage();
    }
    
    // Hide suggestions when navigating
    hideSuggestions();
}

// Render favorites page
function renderFavoritesPage() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const emptyFavorites = document.getElementById('emptyFavorites');
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '';
        emptyFavorites.style.display = 'block';
        return;
    }
    
    emptyFavorites.style.display = 'none';
    
    const favoriteSongs = musicLibrary.filter(song => favorites.includes(song.id));
    
    favoritesGrid.innerHTML = favoriteSongs.map(song => `
        <div class="music-card">
            <button class="favorite-btn ${isFavorite(song.id) ? 'active' : ''}" 
                    onclick="toggleFavorite(${song.id}, event)">${isFavorite(song.id) ? '❤️' : '🤍'}</button>
            <div class="music-card-img">
                <img src="${song.image}" alt="${song.title}">
            </div>
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <div class="actions">
                <button class="action-btn play" onclick="playMusic('${song.title}', '${song.artist}')">
                    <i class="fas fa-play"></i> Play
                </button>
                <button class="action-btn download" onclick="downloadSongById(${song.id})">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        </div>
    `).join('');
}

// Render featured music grid
function renderFeaturedGrid() {
    const featuredGrid = document.getElementById('featuredGrid');
    
    featuredGrid.innerHTML = musicLibrary.map(song => `
        <div class="music-card">
            <button class="favorite-btn ${isFavorite(song.id) ? 'active' : ''}" 
                    onclick="toggleFavorite(${song.id}, event)">${isFavorite(song.id) ? '❤️' : '🤍'}</button>
            <div class="music-card-img">
                <img src="${song.image}" alt="${song.title}">
            </div>
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <div class="actions">
                <button class="action-btn play" onclick="playMusic('${song.title}', '${song.artist}')">
                    <i class="fas fa-play"></i> Play
                </button>
                <button class="action-btn download" onclick="downloadSongById(${song.id})">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        </div>
    `).join('');
}

// Update favorite buttons
function updateFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const songId = parseInt(btn.getAttribute('data-song-id'));
        if (isFavorite(songId)) {
            btn.innerHTML = '❤️';
            btn.classList.add('active');
        } else {
            btn.innerHTML = '🤍';
            btn.classList.remove('active');
        }
    });
}

// Search suggestion functions
function showSuggestions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const suggestionsBox = document.getElementById('suggestionsBox');
    
    if (searchTerm === '') {
        suggestionsBox.style.display = 'none';
        return;
    }
    
    const results = musicLibrary.filter(song => 
        song.title.toLowerCase().includes(searchTerm) || 
        song.artist.toLowerCase().includes(searchTerm)
    ).slice(0, 5); // Show top 5 results
    
    if (results.length > 0) {
        suggestionsBox.innerHTML = results.map(song => `
            <div class="suggestion-item" onclick="selectSuggestion('${song.title}', '${song.artist}')">
                <div class="suggestion-icon">${song.icon}</div>
                <div class="suggestion-text">
                    <div class="suggestion-title">${highlightMatch(song.title, searchTerm)}</div>
                    <div class="suggestion-artist">${highlightMatch(song.artist, searchTerm)}</div>
                </div>
            </div>
        `).join('');
        suggestionsBox.style.display = 'block';
    } else {
        suggestionsBox.innerHTML = '<div class="no-suggestions">No matches found</div>';
        suggestionsBox.style.display = 'block';
    }
}

function hideSuggestions() {
    const suggestionsBox = document.getElementById('suggestionsBox');
    suggestionsBox.style.display = 'none';
}

function highlightMatch(text, term) {
    if (!term) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

function selectSuggestion(title, artist) {
    document.getElementById('searchInput').value = `${title} - ${artist}`;
    hideSuggestions();
    playMusic(title, artist);
}

// Search functionality
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const searchResults = document.getElementById('searchResults');
    
    hideSuggestions();
    
    if (searchTerm === '') {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = musicLibrary.filter(song => 
        song.title.toLowerCase().includes(searchTerm) || 
        song.artist.toLowerCase().includes(searchTerm)
    );
    
    if (results.length > 0) {
        searchResults.innerHTML = `
            <h3>Search Results:</h3>
            <div class="music-grid">
                ${results.map(song => `
                    <div class="music-card">
                        <button class="favorite-btn ${isFavorite(song.id) ? 'active' : ''}" 
                                onclick="toggleFavorite(${song.id}, event)">${isFavorite(song.id) ? '❤️' : '🤍'}</button>
                        <div class="music-card-img">
                            <img src="${song.image}" alt="${song.title}">
                        </div>
                        <h3>${song.title}</h3>
                        <p>${song.artist}</p>
                        <div class="actions">
                            <button class="action-btn play" onclick="playMusic('${song.title}', '${song.artist}')">
                                <i class="fas fa-play"></i> Play
                            </button>
                            <button class="action-btn download" onclick="downloadSongById(${song.id})">
                                <i class="fas fa-download"></i> Download
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        searchResults.innerHTML = '<p>No results found. Try a different search term.</p>';
    }
}

// Music player functions
function playMusic(title, artist) {
    const songIndex = musicLibrary.findIndex(s => s.title === title && s.artist === artist);
    if (songIndex === -1) return;
    
    currentSongIndex = songIndex;
    currentSong = musicLibrary[songIndex];
    
    // Stop current audio if playing
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
    
    // Create new audio element
    currentAudio = new Audio(currentSong.url);
    
    document.getElementById('songTitle').textContent = title;
    document.getElementById('artistName').textContent = artist;
    
    // Set album art
    const albumArt = document.getElementById('albumArtImage');
    albumArt.src = currentSong.image;
    albumArt.alt = `${title} - ${artist}`;
    
    // Set up audio event listeners
    setupAudioListeners();
    
    showPage('player');
    
    // Auto-play the song
    playAudio();
}

function setupAudioListeners() {
    if (!currentAudio) return;
    
    currentAudio.addEventListener('timeupdate', () => {
        if (currentAudio.duration) {
            currentProgress = currentAudio.currentTime / currentAudio.duration;
            document.getElementById('progress').style.width = (currentProgress * 100) + '%';
            updateTimeDisplay();
        }
    });
    
    currentAudio.addEventListener('ended', () => {
        nextSong();
    });
    
    currentAudio.addEventListener('volumechange', () => {
        currentVolume = currentAudio.volume;
        document.getElementById('volumeLevel').style.width = (currentVolume * 100) + '%';
    });
}

function playAudio() {
    if (!currentAudio) return;
    
    try {
        currentAudio.volume = currentVolume;
        currentAudio.play();
        isPlaying = true;
        updatePlayButton();
    } catch(e) {
        console.log('Audio play failed:', e);
        isPlaying = true;
        updatePlayButton();
    }
}

function pauseAudio() {
    if (!currentAudio) return;
    
    try {
        currentAudio.pause();
        isPlaying = false;
        updatePlayButton();
    } catch(e) {
        console.log('Audio pause failed:', e);
        isPlaying = false;
        updatePlayButton();
    }
}

function togglePlay() {
    if (!currentSong) {
        alert('Please select a song first!');
        return;
    }
    
    if (isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

function updatePlayButton() {
    const playBtn = document.getElementById('playBtn');
    const icon = playBtn.querySelector('i');
    if (isPlaying) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
}

function toggleMute() {
    isMuted = !isMuted;
    const muteBtn = document.getElementById('muteBtn');
    const icon = muteBtn.querySelector('i');
    
    if (isMuted) {
        icon.classList.remove('fa-volume-up');
        icon.classList.add('fa-volume-mute');
    } else {
        icon.classList.remove('fa-volume-mute');
        icon.classList.add('fa-volume-up');
    }
    
    if (currentAudio) {
        currentAudio.muted = isMuted;
    }
    
    const volumeLevel = document.getElementById('volumeLevel');
    volumeLevel.style.width = isMuted ? '0%' : (currentVolume * 100) + '%';
}

function setVolume(event) {
    const volumeBar = event.currentTarget;
    const rect = volumeBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const volume = clickX / rect.width;
    
    currentVolume = Math.max(0, Math.min(1, volume));
    document.getElementById('volumeLevel').style.width = (currentVolume * 100) + '%';
    
    if (currentAudio) {
        currentAudio.volume = currentVolume;
        currentAudio.muted = false;
        isMuted = false;
        const muteBtn = document.getElementById('muteBtn');
        const icon = muteBtn.querySelector('i');
        icon.classList.remove('fa-volume-mute');
        icon.classList.add('fa-volume-up');
    }
}

function seekTo(event) {
    if (!currentAudio) return;
    
    const progressBar = event.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const progress = clickX / rect.width;
    
    const newTime = progress * currentAudio.duration;
    currentAudio.currentTime = newTime;
    currentProgress = progress;
    document.getElementById('progress').style.width = (currentProgress * 100) + '%';
}

function previousSong() {
    if (musicLibrary.length === 0) return;
    
    currentSongIndex = currentSongIndex > 0 ? currentSongIndex - 1 : musicLibrary.length - 1;
    const prevSong = musicLibrary[currentSongIndex];
    
    playMusic(prevSong.title, prevSong.artist);
}

function nextSong() {
    if (musicLibrary.length === 0) return;
    
    currentSongIndex = currentSongIndex < musicLibrary.length - 1 ? currentSongIndex + 1 : 0;
    const nextSong = musicLibrary[currentSongIndex];
    
    playMusic(nextSong.title, nextSong.artist);
}

function rewind() {
    if (!currentAudio) return;
    
    currentAudio.currentTime = Math.max(0, currentAudio.currentTime - 10);
    updateProgressFromAudio();
}

function fastForward() {
    if (!currentAudio) return;
    
    currentAudio.currentTime = Math.min(currentAudio.duration, currentAudio.currentTime + 10);
    updateProgressFromAudio();
}

function updateProgressFromAudio() {
    if (!currentAudio) return;
    
    currentProgress = currentAudio.currentTime / currentAudio.duration;
    document.getElementById('progress').style.width = (currentProgress * 100) + '%';
}

function downloadSong() {
    if (!currentSong) {
        alert('Please select a song first!');
        return;
    }
    downloadSongById(currentSong.id);
}

function downloadSongById(songId) {
    const song = musicLibrary.find(s => s.id === songId);
    if (!song) return;
    
    // Create download link
    const link = document.createElement('a');
    link.href = song.url;
    link.download = `${song.title} - ${song.artist}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show notification
    showNotification(`Downloading "${song.title}"... ⬇️`);
}

// Progress simulation with real audio integration
function updateTimeDisplay() {
    if (!currentAudio) return;
    
    const currentTime = formatDuration(currentAudio.currentTime || 0);
    const totalTime = formatDuration(currentAudio.duration || 180);
    
    // Create time display if it doesn't exist
    let timeDisplay = document.getElementById('timeDisplay');
    if (!timeDisplay) {
        timeDisplay = document.createElement('div');
        timeDisplay.id = 'timeDisplay';
        timeDisplay.style.cssText = `
            display: flex;
            justify-content: space-between;
            font-size: 0.9rem;
            opacity: 0.8;
            margin-top: 0.5rem;
        `;
        
        const progressBar = document.querySelector('.progress-bar');
        progressBar.parentNode.insertBefore(timeDisplay, progressBar.nextSibling);
    }
    
    timeDisplay.innerHTML = `<span>${currentTime}</span><span>${totalTime}</span>`;
}

function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Add keyboard controls
document.addEventListener('keydown', function(event) {
    if (!currentSong) return;
    
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            togglePlay();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            rewind();
            break;
        case 'ArrowRight':
            event.preventDefault();
            fastForward();
            break;
        case 'ArrowUp':
            event.preventDefault();
            currentVolume = Math.min(1, currentVolume + 0.1);
            setVolumeLevel();
            break;
        case 'ArrowDown':
            event.preventDefault();
            currentVolume = Math.max(0, currentVolume - 0.1);
            setVolumeLevel();
            break;
        case 'KeyM':
            event.preventDefault();
            toggleMute();
            break;
        case 'KeyF':
            event.preventDefault();
            if (currentSong) toggleFavorite(currentSong.id, event);
            break;
        case 'Escape':
            hideSuggestions();
            closeUploadModal();
            break;
    }
});

function setVolumeLevel() {
    document.getElementById('volumeLevel').style.width = (currentVolume * 100) + '%';
    if (currentAudio) {
        currentAudio.volume = currentVolume;
        currentAudio.muted = false;
        isMuted = false;
        const muteBtn = document.getElementById('muteBtn');
        const icon = muteBtn.querySelector('i');
        icon.classList.remove('fa-volume-mute');
        icon.classList.add('fa-volume-up');
    }
}

// Notification system
function showNotification(message) {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(el => el.remove());
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 2500);
}

// File Upload Functions
function openUploadModal() {
    document.getElementById('uploadModal').style.display = 'flex';
}

function closeUploadModal() {
    document.getElementById('uploadModal').style.display = 'none';
    document.getElementById('uploadForm').reset();
}

function handleFileUpload(e) {
    e.preventDefault();
    
    const fileInput = document.getElementById('fileInput');
    const titleInput = document.getElementById('songTitleInput');
    const artistInput = document.getElementById('artistNameInput');
    
    if (!fileInput.files.length) {
        showNotification('Please select an MP3 file!');
        return;
    }
    
    if (!titleInput.value || !artistInput.value) {
        showNotification('Please enter song title and artist!');
        return;
    }
    
    const file = fileInput.files[0];
    const title = titleInput.value;
    const artist = artistInput.value;
    
    if (file.type !== 'audio/mpeg') {
        showNotification('Please select an MP3 file!');
        return;
    }
    
    // Create a URL for the file
    const fileURL = URL.createObjectURL(file);
    
    // Add to music library
    const newSong = {
        id: Date.now(), // Unique ID based on timestamp
        title: title,
        artist: artist,
        icon: '🎵', // Default icon
        image: 'https://source.unsplash.com/random/600x600/?music', // Default image
        url: fileURL,
        duration: '3:00' // Default duration
    };
    
    musicLibrary.unshift(newSong);
    
    // Update UI
    renderFeaturedGrid();
    
    // Close modal and reset form
    closeUploadModal();
    
    showNotification('Song added successfully!');
}

// Attach upload form handler
document.getElementById('uploadForm').addEventListener('submit', handleFileUpload);

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize volume display
    document.getElementById('volumeLevel').style.width = (currentVolume * 100) + '%';
    
    // Render featured grid
    renderFeaturedGrid();
    
    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .music-card {
            position: relative;
            overflow: hidden;
        }
        
        .music-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(77, 160, 255, 0.2), transparent);
            transition: left 0.5s;
        }
        
        .music-card:hover::before {
            left: 100%;
        }
        
        .favorite-btn {
            transition: all 0.3s ease;
        }
        
        .favorite-btn.active {
            animation: pulse 0.5s ease;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(15, 32, 39, 0.95)';
        } else {
            header.style.background = 'rgba(15, 32, 39, 0.8)';
        }
    });
    
    // Add click outside to close suggestions
    document.addEventListener('click', function(event) {
        const suggestionsBox = document.getElementById('suggestionsBox');
        const searchContainer = document.querySelector('.search-container');
        
        if (!searchContainer.contains(event.target)) {
            hideSuggestions();
        }
        
        // Close upload modal if clicking outside
        const uploadModal = document.getElementById('uploadModal');
        if (uploadModal.style.display === 'flex' && 
            !event.target.closest('.upload-content') &&
            !event.target.closest('.upload-btn')) {
            closeUploadModal();
        }
    });
});