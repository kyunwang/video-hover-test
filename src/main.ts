import './style.css';

import data from './data.json';

const videoList = document.getElementById('video-list');

window.addEventListener('DOMContentLoaded', () => {
	const STATE = {
		_videos: [] as HTMLVideoElement[],
		_activeTimerVideo: null as HTMLVideoElement | null, // Active idle loop video
		_activeUserVideo: null as HTMLVideoElement | null, // Active video being hovered
		_isUserActive: false,
		_timeoutID: null as number | null,
	};

	data.forEach(item => {
		let rafID: number;

		// Sync the videos - Ticker
		const updateSync = (videoA: HTMLVideoElement, videoB: HTMLVideoElement) => {
			rafID = requestAnimationFrame(() => updateSync(videoA, videoB));

			if (videoB.readyState === 4 && (videoA === STATE._activeUserVideo || videoA === STATE._activeTimerVideo)) {
				videoB.currentTime = videoA.currentTime;
			}
		};

		// Create the video list item
		const li = document.createElement('li');
		li.classList.add('video-item');

		const idleVideo = document.createElement('video');
		idleVideo.src = `/videos/${item.video_idle}.mp4`;
		idleVideo.muted = true;
		idleVideo.playsInline = true;
		idleVideo.classList.add('idle-video');
		li.appendChild(idleVideo);

		const hoverVideo = document.createElement('video');
		hoverVideo.src = `/videos/${item.video_hover}.mp4`;
		hoverVideo.muted = true;
		hoverVideo.playsInline = true;
		hoverVideo.classList.add('hover-video');
		li.appendChild(hoverVideo);


		// Video events
		// Trigger the ticker
		idleVideo.addEventListener('play', () => {
			hoverVideo.classList.add('active');

			updateSync(idleVideo, hoverVideo);
		});

		// Cancel running ticker
		// Restart the intermittent play if the user is not hoverin gover an item
		idleVideo.addEventListener('ended', () => {
			cancelAnimationFrame(rafID);
			hoverVideo.classList.remove('active');

			if (STATE._activeTimerVideo === idleVideo && !STATE._isUserActive) {
				intermittentPlay();
			}
		});

		// User events
		idleVideo.addEventListener('mouseenter', () => {
			idleVideo.loop = true;
			hoverVideo.loop = true;

			STATE._isUserActive = true;
			STATE._activeUserVideo = idleVideo;

			if (!idleVideo.paused) {
				// STATE._isPlaying = true;
				cancelAnimationFrame(rafID);
				hoverVideo.classList.add('active');
				updateSync(idleVideo, hoverVideo);
				return;
			}

			idleVideo.play();
		});

		idleVideo.addEventListener('mouseleave', () => {
			hoverVideo.classList.remove('active');
			idleVideo.loop = false;
			hoverVideo.loop = false;

			STATE._isUserActive = false;

			STATE._activeUserVideo = null;
		});

		// Add to DOM once all events are attached
		videoList?.appendChild(li);

		STATE._videos.push(idleVideo);
	});

	const intermittentPlay = () => {
		if (STATE._timeoutID) {
			clearTimeout(STATE._timeoutID);
		}

		const randomVideo = STATE._videos[Math.floor(Math.random() * STATE._videos.length)];

		// Prevent the same video from being played twice in a row
		if (STATE._activeTimerVideo === randomVideo) {
			return intermittentPlay();
		}

		STATE._activeTimerVideo = randomVideo;

		STATE._timeoutID = setTimeout(() => {
			randomVideo.play();
		}, 1000);
	};

	intermittentPlay();
});



// Placement of video components
// On top of each other

// randomly play 1 video at a time
// once it's done, select the next video randomly. this has to be a different video from the previous one.

// If you hover over a video, it should play and fade in the hover variant on TOP of the idle variant.
// Both videos play

// IF an idle video was playing, it should continue playing until ist done

// The random playing of videos will be paused  until you stop the hover.

// When you stop hovering, the video should fade out the hover variant and show the idle variant.

// Alternatively: you let the hover variant finish playing then fade it out
// by itself it won't be seamless hover