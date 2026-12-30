const BASE = 'https://file.garden/azVphdYiUWq5Zu--/'
const tracks = [

  { title: 'Whenever - tooi mirai ni yumemiru koufuku -', artist: 'azell aka hidarishita posuto p feat. Megurine Luka', file: '029 - Whenever - tooi mirai ni yumemiru koufuku - - nm7286305.mp3' },
  { title: 'Paradichlorobenzene', artist: 'owata p feat. Kagamine Len', file: '039 - Paradichlorobenzene - sm8269164.mp3' },
  { title: 'En osaka no shitateya', artist: 'aku no p feat. Megurine Luka', file: '045 - En osaka no shitateya - sm9032932.mp3' },
  { title: 'Cendrillon', artist: 'dios/signal p feat. Hatsune Miku and Kaito', file: '012 - Cendrillon - sm4410647.mp3' },
  { title: 'and taboo ...', artist: 'maya feat. Megurine Luka', file: '046 - and taboo ... - sm9138686.mp3' },
  { title: 'Heavens door', artist: 'peperon p feat. Megurine Luka', file: '047 - Heavens door - sm9195638.mp3' },
  { title: 'Ancient Ring', artist: 'SeikoP feat. Megurine Luka', file: '095 - Ancient Ring - nm11066358.mp3' },
  { title: 'Hannyashinkyou (pikopiko arranged)', artist: 'hannya g feat. Hatsune Miku', file: '254 - Hannyashinkyou (pikopiko arranged) - nm12006783.mp3' },
  { title: 'Antichlorobenzene', artist: 'owata p feat. Kagamine Rin', file: '277 - Antichlorobenzene - sm12154467.mp3' },
  { title: 'Himitsu keisatsu', artist: 'buriru p feat. Hatsune Miku', file: '370 - Himitsu keisatsu - sm12695779.mp3' },
  { title: 'Hi jitsuzai seishounen kenzen ikusei hou', artist: 'hikutsu p feat. Hatsune Miku', file: '412 - Hi jitsuzai seishounen kenzen ikusei hou - sm12893030.mp3' },
];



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

  video.src = BASE + track.file;
  video.poster = BASE + track.file.split(' ').pop().replace('.mp3', '.jpg');
  player.querySelector('.track-title').textContent = track.file;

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

openTrack(0);
