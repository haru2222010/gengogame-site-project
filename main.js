document.addEventListener('DOMContentLoaded', () => {
	const rows = [
		'あいうえお',
		'かきくけこ',
		'さしすせそ',
		'たちつてと',
		'なにぬねの',
		'はひふへほ',
		'まみむめも',
		'や ゆ よ',
		'らりるれろ',
		'わ を ん'
	];

	const grid = document.getElementById('grid');
	// create grid cells row by row (fill to 5 columns)
	rows.forEach(row => {
		const chars = Array.from(row);
		chars.forEach(ch => {
			const el = document.createElement('div');
			el.className = 'cell';
			el.textContent = ch;
			grid.appendChild(el);
		});
		// fill empty cells so each row has 5 columns
		if (chars.length < 5) {
			for (let i = 0; i < 5 - chars.length; i++) {
				const el = document.createElement('div');
				el.className = 'cell';
				el.textContent = '';
				grid.appendChild(el);
			}
		}
	});

	let timerId = null;

	function highlightRandom() {
		const cells = Array.from(document.querySelectorAll('#grid .cell')).filter(c => c.textContent.trim() !== '');
		if (cells.length === 0) return;
		const idx = Math.floor(Math.random() * cells.length);
		const el = cells[idx];
		el.classList.add('highlight');
		// remove highlight after 1.2s
		setTimeout(() => el.classList.remove('highlight'), 1200);
	}

	const startBtn = document.getElementById('startBtn');
	const stopBtn = document.getElementById('stopBtn');
	const intervalInput = document.getElementById('interval');

	startBtn.addEventListener('click', () => {
		const sec = parseFloat(intervalInput.value);
		if (isNaN(sec) || sec <= 0) {
			alert('正しい秒数を入力してください');
			return;
		}
		if (timerId) clearInterval(timerId);
		highlightRandom();
		timerId = setInterval(highlightRandom, Math.max(200, sec * 1000));
		startBtn.disabled = true;
		stopBtn.disabled = false;
		intervalInput.disabled = true;
	});

	stopBtn.addEventListener('click', () => {
		if (timerId) {
			clearInterval(timerId);
			timerId = null;
		}
		startBtn.disabled = false;
		stopBtn.disabled = true;
		intervalInput.disabled = false;
	});
});
