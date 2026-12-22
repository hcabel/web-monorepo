(() => {
	const root = document.querySelector('.tl');
	const language = document.querySelector('.nav .lang');

	function start() {
		const chart = root.querySelector('.chart');
		const band = chart.querySelector('.band');
		const closeAll = chart.querySelector('.closeall');
		const more = chart.querySelector('.more');
		const count = chart.querySelector('.count');
		const rows = [...chart.querySelectorAll('.row')];
		const months = Number(chart.style.getPropertyValue('--months'));
		const openRows = [];
		const at = (row, key) => Number(row.style.getPropertyValue(key));

		// The band carries an entry's period across every other line.
		function showBand(row) {
			const wide = row && at(row, '--e') - at(row, '--s') > months * 0.9;
			if (!row || wide) { band.hidden = true; return; }
			band.style.setProperty('--s', at(row, '--s'));
			band.style.setProperty('--e', at(row, '--e'));
			band.hidden = false;
		}
		const rest = () => showBand(chart.querySelector('summary:focus-visible')?.closest('.row') ?? openRows.at(-1));

		chart.addEventListener('pointerover', (e) => {
			if (e.pointerType !== 'mouse') return;
			const row = e.target.closest('.row');
			if (row) showBand(row); else rest();
		});
		chart.addEventListener('pointerleave', rest);
		chart.addEventListener('focusin', (e) => {
			const row = e.target.closest('.row');
			if (row && e.target.matches(':focus-visible')) showBand(row);
		});

		for (const row of rows) {
			const details = row.querySelector('details');
			details.addEventListener('toggle', () => {
				const i = openRows.indexOf(row);
				if (i >= 0) openRows.splice(i, 1);
				if (details.open) openRows.push(row);
				closeAll.classList.toggle('on', openRows.length > 1);
				// The other language opens on the entry opened last.
				language.hash = openRows.at(-1)?.querySelector('.panel').id ?? '';
				rest();
				if (details.open) {
					try { history.replaceState(null, '', '#' + details.querySelector('.panel').id); } catch { /* sandboxed */ }
				}
			});
		}
		closeAll.addEventListener('click', () => {
			for (const row of [...openRows]) row.querySelector('details').open = false;
		});

		// Main projects or all of them. The button at the end repeats the choice made at the top.
		const main = root.querySelector('#show-main');
		const all = root.querySelector('#show-all');
		const minor = rows.filter((r) => r.classList.contains('minor'));
		function label() {
			more.textContent = all.checked ? more.dataset.less : more.dataset.more.replace('{n}', minor.length);
		}
		function flash() {
			for (const r of minor) { r.classList.add('fresh'); r.addEventListener('animationend', () => r.classList.remove('fresh'), { once: true }); }
		}
		more.hidden = minor.length === 0;
		more.addEventListener('click', () => {
			if (all.checked) main.checked = true; else { all.checked = true; flash(); }
			label();
		});
		main.addEventListener('change', label);
		all.addEventListener('change', () => { flash(); label(); });
		label();

		const projects = rows.filter((r) => r.closest('.projects'));
		function tally() {
			const area = root.querySelector('.filter input:checked').value;
			const shown = projects.filter((r) => r.dataset.areas.split(' ').includes(area)).length;
			count.textContent = area === 'all' ? '' : count.dataset.text.replace('{n}', shown).replace('{total}', projects.length);
		}
		root.querySelector('.filter').onchange = tally;
		tally();
	}

	// A link such as #hugomeet opens that entry, even when it isn't in the first view.
	function openFromAddress() {
		const id = decodeURIComponent(location.hash.slice(1));
		const panel = id && document.getElementById(id);
		if (!panel || !panel.matches('.panel')) return;
		const row = panel.closest('.row');
		if (row.classList.contains('minor')) root.querySelector('#show-all').checked = true;
		panel.closest('details').open = true;
		row.scrollIntoView({ block: 'center' });
	}

	start();
	openFromAddress();
	addEventListener('hashchange', openFromAddress);

	// Mockup only: swap today's timeline for the one filled with sample projects.
	const today = root.innerHTML;
	const later = document.getElementById('later').innerHTML;
	document.querySelector('.mock fieldset').addEventListener('change', (e) => {
		root.innerHTML = e.target.value === 'later' ? later : today;
		start();
	});
})();
