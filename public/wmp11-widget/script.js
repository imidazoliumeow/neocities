// ===== Your tracks. Video and audio both work. =====
// "cover" is optional: it's the picture shown while a song plays.

const tracks = [
  { title: 'My video', file: 'video.mp4' },
  { title: 'My song', file: 'song.mp3', cover: 'cover.jpg' },
];


// ===== Find the parts of the page =====

const mediaWindow = document.querySelector('.media-window');
const player = document.querySelector('.player');
const video = player.querySelector('video'); // a <video> can play audio files too
const trackList = player.querySelector('.track-list');
const seekBar = player.querySelector('.seek');
const volumeSlider = player.querySelector('.volume-slider');
const previousButton = player.querySelector('.previous');
const nextButton = player.querySelector('.next');


// ===== Choosing a track =====

let currentTrack = 0;

function openTrack(number) {
  currentTrack = number;
  const track = tracks[number];

  video.src = track.file;
  video.poster = BASE + track.file.split(' ').pop().replace('.mp3', '.jpg');
  player.querySelector('.track-title').textContent = track.title;

  previousButton.disabled = (number === 0);
  nextButton.disabled = (number === tracks.length - 1);

  // Highlight this track in the list
  for (const button of trackList.children) {
    button.classList.remove('current');
  }
  trackList.children[number].classList.add('current');
}

function playTrack(number) {
  openTrack(number);
  video.play();
}

previousButton.onclick = () => playTrack(currentTrack - 1);
nextButton.onclick = () => playTrack(currentTrack + 1);

// When a track finishes, play the next one
video.onended = () => {
  if (currentTrack < tracks.length - 1) {
    playTrack(currentTrack + 1);
  }
};


// ===== The track list =====

// Make one button for each track
tracks.forEach((track, number) => {
  const button = document.createElement('button');
  button.textContent = track.title;
  button.onclick = () => {
    playTrack(number);
    trackList.hidden = true;
  };
  trackList.append(button);
});

player.querySelector('.show-list').onclick = () => {
  trackList.hidden = !trackList.hidden;
};


// ===== Play, pause and stop =====

player.querySelector('.play').onclick = () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
};

player.querySelector('.stop').onclick = () => {
  video.pause();
  video.currentTime = 0;
};

// Swap the play picture for the pause picture (see style.css)
video.onplay = () => player.classList.add('playing');
video.onpause = () => player.classList.remove('playing');


// ===== Seek bar =====

// The video moved, so move the bar
video.ontimeupdate = () => {
  const percent = (video.currentTime / video.duration) * 100 || 0; // 0 until the file has loaded
  seekBar.value = percent;
  seekBar.style.setProperty('--progress', percent + '%');
};

// You moved the bar, so move the video
seekBar.oninput = () => {
  if (video.duration) {
    video.currentTime = (seekBar.value / 100) * video.duration;
  }
};


// ===== Volume =====

player.querySelector('.volume').onclick = () => {
  video.muted = !video.muted;
};

player.querySelector('.volume-arrow').onclick = () => {
  volumeSlider.hidden = !volumeSlider.hidden;
};

volumeSlider.oninput = () => {
  video.volume = volumeSlider.value;
  video.muted = false;
};

video.onvolumechange = () => {
  player.classList.toggle('muted', video.muted);
};


// ===== Window buttons =====

const minimizeButton = mediaWindow.querySelector('[aria-label="Minimize"]');
const maximizeButton = mediaWindow.querySelector('[aria-label="Maximize"]');
const closeButton = mediaWindow.querySelector('[aria-label="Close"]');

minimizeButton.onclick = () => {
  mediaWindow.classList.toggle('minimized');
};

maximizeButton.onclick = () => {
  mediaWindow.classList.remove('minimized');
  mediaWindow.classList.toggle('maximized');

  // 7.css picks the button's icon from its label
  const isMaximized = mediaWindow.classList.contains('maximized');
  maximizeButton.ariaLabel = isMaximized ? 'Restore' : 'Maximize';
};

closeButton.onclick = () => {
  video.pause();
  mediaWindow.hidden = true;
};

document.querySelector('.open-player').onclick = () => {
  mediaWindow.hidden = false;
  mediaWindow.classList.remove('minimized');
};


// ===== Dragging the window =====

const titleBar = mediaWindow.querySelector('.title-bar');
let dragging = false;
let grabX = 0; // where on the window you grabbed it
let grabY = 0;

titleBar.onpointerdown = (event) => {
  const onButton = event.target.closest('button');
  if (onButton || mediaWindow.classList.contains('maximized')) return;

  dragging = true;
  grabX = event.clientX - mediaWindow.offsetLeft;
  grabY = event.clientY - mediaWindow.offsetTop;
  titleBar.setPointerCapture(event.pointerId); // keeps working if the mouse moves too fast
};

titleBar.onpointermove = (event) => {
  if (!dragging) return;
  mediaWindow.style.left = (event.clientX - grabX) + 'px';
  mediaWindow.style.top = Math.max(0, event.clientY - grabY) + 'px'; // don't lose it off the top
};

titleBar.onpointerup = () => { dragging = false; };
titleBar.onpointercancel = () => { dragging = false; };


// ===== Start =====

openTrack(0);
