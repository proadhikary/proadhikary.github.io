/* Thoughts: renders the journal list and single entries from thoughts/index.json and thoughts/<slug>.md.
   Open an entry with thoughts.html?p=<slug>. Inside entries, links written as (?p=<slug>) jump between thoughts. */
(function () {
	var list = document.getElementById("thoughtsList");
	var items = document.getElementById("thoughtsItems");
	var view = document.getElementById("thoughtView");
	var search = document.getElementById("thoughtsSearch");
	if (!list || !view) return;

	function esc(s) {
		return String(s).replace(/[&<>"]/g, function (c) {
			return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
		});
	}
	function niceDate(d) {
		var t = new Date(d + "T00:00:00");
		return isNaN(t) ? d : t.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
	}
	function link(t) { return "thoughts.html?p=" + encodeURIComponent(t.slug); }
	// Every thought is listed; only those with "published: true" can be opened on the live site.
	// On localhost everything opens, so drafts can be read while writing.
	var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
	function readable(t) { return local || t.published; }

	function showList(all) {
		var newest = all.slice().reverse();
		function render(q) {
			q = (q || "").trim().toLowerCase();
			var year = null, html = "";
			newest.forEach(function (t) {
				if (q && (t.title + " " + t.summary).toLowerCase().indexOf(q) < 0) return;
				var y = t.date.slice(0, 4);
				if (y !== year) { year = y; html += '<div class="thought-year">' + esc(y) + "</div>"; }
				var meta = '<div class="thought-meta">' + esc(niceDate(t.date)) + " · " + t.minutes + " min read" +
					(t.published ? "" : local ? " · draft" : " · coming soon") + "</div>" +
					'<div class="thought-title">' + esc(t.title) + "</div>" +
					'<div class="thought-summary">' + esc(t.summary) + "</div>";
				html += readable(t)
					? '<a class="thought-item" href="' + link(t) + '">' + meta + "</a>"
					: '<div class="thought-item thought-soon">' + meta + "</div>";
			});
			items.innerHTML = html || '<p class="t-secondary mt-3">Nothing found.</p>';
		}
		if (search) search.addEventListener("input", function () { render(search.value); });
		render("");
	}

	function showEntry(all, slug) {
		all = all.filter(readable);
		var i = all.findIndex(function (t) { return t.slug === slug; });
		if (i < 0) { location.replace("thoughts.html"); return; }
		var t = all[i];
		list.classList.add("d-none");
		view.classList.remove("d-none");
		view.innerHTML = '<p class="t-secondary">Loading…</p>';
		fetch("thoughts/" + encodeURIComponent(slug) + ".md").then(function (r) { return r.text(); }).then(function (md) {
			var body = md.replace(/^---[\s\S]*?---\s*/, "").replace(/^#\s+.*\n+/, "");
			var html = marked.parse(body)
				.replace(/\[STORY PROMPT for Prottay:([^\]]*)\]/g, '<span class="thought-story"><b>Story to add:</b>$1</span>')
				.replace(/href="\?p=/g, 'href="thoughts.html?p=');
			var prev = all[i - 1], next = all[i + 1];
			view.innerHTML =
				'<div class="col-12">' +
				'<a class="thought-back" href="thoughts.html"><i class="fa-solid fa-arrow-left"></i> All thoughts</a>' +
				'<h1 class="thought-h1 mt-3">' + esc(t.title) + "</h1>" +
				'<div class="thought-meta thought-meta-under">' + esc(niceDate(t.date)) + " · " + t.minutes + " min read</div>" +
				'<article class="thought-body">' + html + "</article>" +
				'<nav class="thought-pager">' +
				"<span>" + (prev ? '<span class="thought-meta">Earlier</span><a href="' + link(prev) + '">' + esc(prev.title) + "</a>" : "") + "</span>" +
				'<span class="text-end">' + (next ? '<span class="thought-meta">Later</span><a href="' + link(next) + '">' + esc(next.title) + "</a>" : "") + "</span>" +
				"</nav></div>";
			// Links to thoughts that are not published (yet) become plain text instead of dead links.
			var known = {};
			all.forEach(function (x) { known[x.slug] = 1; });
			view.querySelectorAll('.thought-body a[href^="thoughts.html?p="]').forEach(function (a) {
				var s = decodeURIComponent(a.getAttribute("href").split("?p=")[1] || "");
				if (!known[s]) a.replaceWith(document.createTextNode(a.textContent));
			});
			view.querySelectorAll('.thought-body a[href^="http"]').forEach(function (a) {
				a.target = "_blank";
				a.rel = "noopener";
			});
			document.title = t.title + " | Thoughts";
			window.scrollTo(0, 0);
		});
	}

	fetch("thoughts/index.json").then(function (r) { return r.json(); }).then(function (all) {
		var slug = new URLSearchParams(location.search).get("p");
		if (slug) showEntry(all, slug); else showList(all);
	}).catch(function () {
		items.innerHTML = '<p class="t-secondary mt-3">Could not load thoughts.</p>';
	});
})();
