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
	// Comments go to a Google Form with one paragraph field; the page is written at the top of each comment.
	var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSefuywsFd9T5Nr9UlQoNLhE8FB8ZTl1gmO6J5WahyCMzSZW8g";
	var FIELD = "entry.966287149";
	function commentBox() {
		return '<section class="thought-comment" id="comment">' +
			'<h2 class="thought-comment-h">Leave a comment</h2>' +
			'<p class="thought-meta mb-2">It goes straight to him and is not shown publicly.</p>' +
			'<form id="commentForm" novalidate>' +
			'<input class="form-control form-control-sm mb-2" id="cName" maxlength="120" placeholder="Your name or email (optional)" autocomplete="name">' +
			'<input class="d-none" id="cWebsite" tabindex="-1" autocomplete="off" aria-hidden="true">' +
			'<textarea class="form-control mb-2" id="cText" rows="4" maxlength="5000" placeholder="What did you think?" aria-label="Comment"></textarea>' +
			'<div class="d-flex align-items-center gap-3"><button class="btn btn-outline-dark btn-sm" type="submit">Send</button>' +
			'<span class="thought-meta" id="cStatus" role="status"></span></div>' +
			"</form></section>";
	}
	function wireComment(t) {
		var form = document.getElementById("commentForm");
		if (!form) return;
		form.addEventListener("submit", function (e) {
			e.preventDefault();
			var text = document.getElementById("cText").value.trim();
			var name = document.getElementById("cName").value.trim();
			var st = document.getElementById("cStatus");
			if (document.getElementById("cWebsite").value) return; // bots fill hidden fields
			if (!text) { st.textContent = "Please write something first."; return; }
			var page = window.thoughtPage ? location.origin + location.pathname : location.origin + location.pathname + "?p=" + t.slug;
			var body = "Page: " + t.title + "\n" + page + "\n" + (name ? "From: " + name + "\n" : "") + "\n" + text;
			var data = new URLSearchParams();
			data.append(FIELD, body);
			form.querySelector("button").disabled = true;
			st.textContent = "Sending…";
			fetch(FORM + "/formResponse", { method: "POST", mode: "no-cors", body: data })
				.then(function () {
					form.reset();
					st.textContent = "Thank you, it reached him.";
				})
				.catch(function () {
					st.innerHTML = 'Could not send. <a href="' + FORM + "/viewform?usp=pp_url&" + FIELD + "=" +
						encodeURIComponent(body) + '" target="_blank" rel="noopener">Send it through the form instead</a>.';
				})
				.then(function () { form.querySelector("button").disabled = false; });
		});
	}
	// Read counter (abacus.jasoncameron.dev, free, no cookies). A visit on the live site counts once per
	// browser session; localhost only reads the number, so writing and previewing never inflate it.
	var COUNTER = "https://abacus.jasoncameron.dev";
	var COUNTER_NS = "proadhikary-thoughts";
	function showReads(t) {
		var el = document.getElementById("thoughtReads");
		if (!el) return;
		var key = "read:" + t.slug, seen = false;
		try { seen = sessionStorage.getItem(key) === "1"; } catch (e) { }
		var count = !local && t.published && !seen;
		fetch(COUNTER + "/" + (count ? "hit" : "get") + "/" + COUNTER_NS + "/" + encodeURIComponent(t.slug))
			.then(function (r) { return r.ok ? r.json() : null; })
			.then(function (j) {
				if (count) { try { sessionStorage.setItem(key, "1"); } catch (e) { } }
				var n = j && j.value;
				if (n > 0) el.textContent = " · " + n.toLocaleString("en-IN") + (n === 1 ? " read" : " reads");
			})
			.catch(function () { });
	}
	// Published thoughts have their own page (thoughts/<slug>/, made by scripts/build_seo.py). Localhost
	// keeps using thoughts.html?p=<slug>, which always shows the latest text.
	function link(t) {
		return !local && t.published ? "thoughts/" + t.slug + "/" : "thoughts.html?p=" + encodeURIComponent(t.slug);
	}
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
				'<div class="thought-meta thought-meta-under">' + esc(niceDate(t.date)) + " · " + t.minutes + ' min read<span id="thoughtReads"></span></div>' +
				'<article class="thought-body">' + html + "</article>" +
				commentBox() +
				'<nav class="thought-pager">' +
				"<span>" + (prev ? '<span class="thought-meta">Earlier</span><a href="' + link(prev) + '">' + esc(prev.title) + "</a>" : "") + "</span>" +
				'<span class="text-end">' + (next ? '<span class="thought-meta">Later</span><a href="' + link(next) + '">' + esc(next.title) + "</a>" : "") + "</span>" +
				"</nav></div>";
			wireComment(t);
			showReads(t);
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
			var canon = document.querySelector('link[rel="canonical"]');
			if (canon && t.published) canon.href = "https://proadhikary.github.io/thoughts/" + t.slug + "/";
			window.scrollTo(0, 0);
		});
	}

	// A thought's own page already holds its text; only the comment box and read count are added here.
	if (window.thoughtPage) {
		var pager = view.querySelector(".thought-pager");
		if (pager) pager.insertAdjacentHTML("beforebegin", commentBox());
		wireComment(window.thoughtPage);
		showReads(window.thoughtPage);
		return;
	}

	fetch("thoughts/index.json").then(function (r) { return r.json(); }).then(function (all) {
		var slug = new URLSearchParams(location.search).get("p");
		if (slug) showEntry(all, slug); else showList(all);
	}).catch(function () {
		items.innerHTML = '<p class="t-secondary mt-3">Could not load thoughts.</p>';
	});
})();
