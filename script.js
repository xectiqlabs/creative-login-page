// Particles
const container = document.getElementById("particles");
for (let i = 0; i < 60; i++) {
	const s = document.createElement("span");
	const size = Math.random() * 3 + 1;
	s.style.width = s.style.height = size + "px";
	s.style.left = Math.random() * 100 + "%";
	s.style.top = Math.random() * 100 + "%";
	s.style.animationDuration = 8 + Math.random() * 10 + "s";
	s.style.animationDelay = -Math.random() * 8 + "s";
	container.appendChild(s);
}

// Password toggle
const pw = document.getElementById("password");
document.getElementById("togglePw").addEventListener("click", () => {
	pw.type = pw.type === "password" ? "text" : "password";
});

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
	toastEl.textContent = msg;
	toastEl.classList.add("show");
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}
window.toast = toast;

// Fake submit interaction
const form = document.getElementById("form");
const btn = document.getElementById("submitBtn");
const textSpan = btn.querySelector(".btn-text");
const loader = btn.querySelector(".loader");

form.addEventListener("submit", async (e) => {
	e.preventDefault();
	const email = form.email.value.trim();
	const pass = form.password.value;

	if (!email || !pass) {
		toast("Please fill in all fields.");
		return;
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		toast("Enter a valid email.");
		return;
	}

	btn.disabled = true;
	loader.hidden = false;
	textSpan.style.opacity = 0;
	await new Promise((r) => setTimeout(r, 1100));
	const ok = pass.length >= 6;
	loader.hidden = true;

	if (ok) {
		textSpan.textContent = "Welcome 👋";
		textSpan.style.opacity = 1;
		toast("Signed in successfully.");
		confettiBurst();
		await new Promise((r) => setTimeout(r, 1200));
		textSpan.textContent = "Sign in";
		form.reset();
	} else {
		textSpan.textContent = "Try again";
		textSpan.style.opacity = 1;
		toast("Invalid credentials (demo).");
	}
	btn.disabled = false;
});

// Confetti
const cvs = document.getElementById("fx");
const ctx = cvs.getContext("2d");
let flakes = [];
function resize() {
	cvs.width = innerWidth;
	cvs.height = innerHeight;
}
addEventListener("resize", resize);
resize();

function confettiBurst() {
	const count = 80;
	const colors = ["#ffffff", "#22d3ee", "#7c3aed", "#1A2A80", "#f8fafc"];
	for (let i = 0; i < count; i++) {
		flakes.push({
			x: innerWidth / 2 + (Math.random() - 0.5) * 120,
			y: innerHeight / 2,
			vx: (Math.random() - 0.5) * 6,
			vy: -Math.random() * 6 - 2,
			g: 0.12 + Math.random() * 0.06,
			s: 2 + Math.random() * 3,
			r: Math.random() * Math.PI,
			rc: colors[(Math.random() * colors.length) | 0]
		});
	}
}
function tick() {
	ctx.clearRect(0, 0, cvs.width, cvs.height);
	flakes.forEach((f) => {
		f.vy += f.g;
		f.x += f.vx;
		f.y += f.vy;
		f.r += 0.05;
		ctx.save();
		ctx.translate(f.x, f.y);
		ctx.rotate(f.r);
		ctx.fillStyle = f.rc;
		ctx.fillRect(-f.s / 2, -f.s / 2, f.s, f.s * 1.6);
		ctx.restore();
	});
	flakes = flakes.filter((f) => f.y < cvs.height + 20);
	requestAnimationFrame(tick);
}
tick();
