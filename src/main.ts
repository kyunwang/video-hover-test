import './style.css';

import data from './data.json';

const videoList = document.getElementById('video-list');

window.addEventListener('DOMContentLoaded', () => {
	data.forEach(item => {
		let rafID: number;

		const updateSync = (videoA: HTMLVideoElement, videoB: HTMLVideoElement) => {
			if (videoB.readyState === 4) {
				videoB.currentTime = videoA.currentTime;
			}

			rafID = requestAnimationFrame(() => updateSync(videoA, videoB));
		};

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


		idleVideo.addEventListener('ended', () => {
			console.log('ended');

			cancelAnimationFrame(rafID);
		});

		idleVideo.addEventListener('mouseenter', () => {
			idleVideo.play();
			hoverVideo.classList.add('active');
			updateSync(idleVideo, hoverVideo);
		});

		idleVideo.addEventListener('mouseleave', () => {
			hoverVideo.classList.remove('active');
		});

		videoList?.appendChild(li);
	});
});

