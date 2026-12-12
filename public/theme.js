// Copyright (c) 2026 Oliver Gardiner
// SPDX-License-Identifier: GPL-3.0-or-later
(() => {
	const key = 'valve-designer-theme';
	let theme = 'light';
	try {
		const saved = localStorage.getItem(key);
		if (['light', 'dark', 'auto'].includes(saved)) theme = saved;
	} catch { /* Storage can be disabled. */ }
	document.documentElement.dataset.theme = theme;
	document.addEventListener('DOMContentLoaded', () => {
		const control = document.getElementById('theme');
		control.value = theme;
		control.addEventListener('change', () => {
			document.documentElement.dataset.theme = control.value;
			try {
				localStorage.setItem(key, control.value);
			} catch { /* Keep the choice for this page. */ }
		});
		document.getElementById('about-button').addEventListener('click', () => {
			document.getElementById('about').showModal();
		});
	});
})();
