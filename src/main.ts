import './style.css';

const videos = document.querySelectorAll('video');

videos.forEach(video => {
	video.addEventListener('mouseenter', () => {
		video.play();
	});
});

videos.forEach(video => {
	video.addEventListener('mouseleave', () => {
		video.pause();
	});
});