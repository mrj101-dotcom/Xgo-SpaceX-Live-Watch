"use strict";
/* Xgo SpaceX Live Watch — tests. Run: node test.js */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; } else { fail++; console.log("FAIL:", name); }
}
function has(s, name) { ok(html.includes(s), name || ("has: " + s.slice(0, 60))); }
function hasnt(s, name) { ok(!html.toLowerCase().includes(s.toLowerCase()), name || ("lacks: " + s)); }

/* files */
["index.html","icon.webp","launch-photo.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js", ".gitignore", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners moelzy");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");

/* identity / specs */
has("Xgo SpaceX Live Watch", "title name");
has("v1000.0", "version");
has("A$20/month", "price");
has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail");
has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d");
has("railPopIn", "pop animation");
has("translateZ(24px)", "hover pop");
has("prefers-reduced-motion", "reduced motion");

/* sections */
["watch","station","projects","count","check","guide","phases","rockets","sites","glossary","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});


/* detail sections */
has("Mission phases timeline", "phases timeline");
has('data-phase="falcon"', "falcon phase toggle");
has('data-phase="starship"', "starship phase toggle");
has("Max-Q", "phase max-q");
has("Hot-staging", "phase hot staging");
has("Rocket stages in detail", "stages detail");
has("33 Raptor", "super heavy raptors");
has("9 Merlin", "falcon merlins");
has("Telemetry explainer", "telemetry explainer");
has("Downrange distance", "telemetry downrange");
has("Launch sites", "launch sites");
["Starbase, Texas","LC-39A","SLC-40","SLC-4E"].forEach(s=>has(s,"site "+s));
has("Flight 17", "flight 17");
has("late January 2027", "flight 17 timing");
has("Unconfirmed", "flight 17 unconfirmed label");
has("could slip to February", "flight 17 slip warning");
has("No official launch date", "flight 17 no official date");
has("Viewing tips", "viewing tips");
has("Glossary", "glossary");
has('id="glossSearch"', "glossary search");
has("Wet dress rehearsal", "glossary wet dress");
has("Chopsticks", "glossary chopsticks");
ok((html.match(/class="gloss"/g)||[]).length>=14, "glossary entries >=14");
ok((html.match(/<li><b>T/g)||[]).length>=18, "timeline entries >=18");

/* official links only */
has("https://www.spacex.com/launches/", "spacex launches link");
has("https://x.com/SpaceX", "spacex x link");
has("https://www.nasa.gov/live/", "nasa live link");
has("https://www.nasaspaceflight.com/", "nsf link");
has("https://www.nasa.gov/station", "nasa station link");
has("https://azmth.space/tracker/iss", "iss tracker link");
has("THIRD PARTY", "nsf third party label");
has("OFFICIAL", "official label");
ok((html.match(/target="_blank"/g) || []).length >= 6, "links new tab");
ok((html.match(/rel="noopener noreferrer"/g) || []).length >= 6, "links noopener");
/* no other external urls */
const urls = [...html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]); /* Stripe/PayPal subscription hrefs allowlisted, stripped before official-link allowlist check */
const allowed = ["https://www.spacex.com/launches/","https://x.com/SpaceX","https://www.nasa.gov/live/","https://www.nasaspaceflight.com/","https://www.nasa.gov/station","https://azmth.space/tracker/iss","https://www.spacex.com/vehicles/starship","https://starlink.com/","https://www.spacex.com/vehicles/falcon-9","https://www.spacex.com/vehicles/dragon","https://www.nasa.gov/humans-in-space/artemis/","https://www.spacex.com/humanspaceflight/moon","https://www.spacex.com/mars"];
urls.forEach(u => ok(allowed.includes(u), "only allowed url: " + u));
hasnt("<iframe", "no embedded feeds iframe");
hasnt("<video", "no embedded video");
hasnt("getUserMedia", "no camera access");
hasnt("fetch(", "no network fetch");
hasnt("XMLHttpRequest", "no xhr");

/* honest limits */
["does <b>not</b> tap into SpaceX cameras","official public webcasts","only near a launch",
 "Not affiliated","fake","localStorage","Stylised, not to scale","15–45 minutes"]
 .forEach(s => has(s, "honest: " + s.slice(0, 40)));
["tap into their cameras live","private feed access","guaranteed live","official SpaceX app"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
ok(readme.includes("does **not** tap into SpaceX cameras"), "readme honest cameras");
ok(readme.includes("No embedded or private feeds"), "readme no embeds");
ok(readme.includes("third party"), "readme third party");
ok(readme.includes("A$20/month"), "readme price");

/* hero animation + zoom pan */
has('id="hero"', "hero canvas");
["zoomIn","zoomOut","zoomReset","pauseBtn","zoomRead"].forEach(id => has('id="' + id + '"', "control " + id));
has("requestAnimationFrame", "animation loop");
has("pointerdown", "pointer drag");
has("pointermove", "pointer move");
has("pinchD", "pinch zoom");
has('"wheel"', "wheel zoom");
has("dblclick", "double tap zoom");
has("clampZoom", "zoom clamp");
has("drawRocket", "rocket drawn");
has("orbitPoint", "orbit maths");
has("createRadialGradient", "earth shading");
has("stars", "starfield");
has("touch-action:none", "canvas touch none");


/* realistic procedural Earth */
has("drawRealisticEarth", "realistic earth renderer");
has("122-simT*1.1", "earth Australia/Asia start + rotation");
has("142,-11", "detailed Australia Cape York");
has("REAL_EARTH_BIOME", "earth biome detail");
has("swirling cloud systems", "earth cloud swirls");
has("Arctic ice cap", "earth arctic ice");
has("Antarctic crescent", "earth antarctic ice");
has("terminator: soft night side", "earth terminator");
has("final specular highlight", "earth specular");
has("atmosphere rim", "earth atmosphere rim");
has("orthographic", "earth sphere projection");
hasnt(".png", "no external earth texture png");
hasnt(".jpg", "no external earth texture jpg");

/* standout + photo strip */
has("LIVE WATCH", "live badge");
has("livePulse", "live badge pulse");
has("launchFlare", "hero launch flare");
has("countFlare", "countdown flare");
has("shootingStars", "shooting stars");
has("glowing exhaust trail", "glowing rocket trail");
has("clamp(30px,7vw,52px)", "big typography");
has("Sound-free", "sound-free label");
hasnt("<audio", "no audio element");
has('src="launch-photo.webp"', "photo strip img");
has("AI-generated illustration — not a SpaceX photo", "photo honest label");
has("photo-strip", "photo banner class");
ok(fs.statSync(path.join(dir,"launch-photo.webp")).size<300000, "photo compressed <300KB");
ok(readme.includes("launch-photo.webp"), "readme photo file");
ok(readme.includes("not a SpaceX photo"), "readme photo label");
ok(readme.includes("19 top-level entries"), "readme 19 top-level entries");
has('href="data:image/webp;base64,', "favicon icon embedded data URI");
has('src="data:image/webp;base64,', "header logo icon embedded data URI");
ok((html.match(/data:image\/webp;base64,/g)||[]).length===4, "icon embedded 3x favicon+apple+logo + v4 hero");
has("icon embedded as base64 data URI", "icon embed comment");
hasnt('href="icon.webp"', "no external favicon ref (preview-safe)");
hasnt('src="icon.webp"', "no external logo ref (preview-safe)");
/* embedded icon decodes to exactly icon.webp */
const iconB64=(html.match(/src="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/)||[])[1]||"";
ok(Buffer.from(iconB64,"base64").equals(fs.readFileSync(path.join(dir,"icon.webp"))), "embedded icon matches icon.webp bytes");
/* official SpaceX links prominent in Watch section */
const watchSection=html.split('id="page-watch"')[1].split('id="page-count"')[0];
ok(watchSection.includes("Watch live (official)"), "watch: official heading");
ok(watchSection.includes('href="https://www.spacex.com/launches/"'), "watch: SpaceX Launches link");
ok(watchSection.includes('href="https://x.com/SpaceX"'), "watch: SpaceX on X link");
ok((watchSection.match(/class="linkcard"/g)||[]).length>=2, "watch: prominent link cards");
ok((watchSection.match(/OFFICIAL/g)||[]).length>=2, "watch: official tags");
ok(watchSection.includes('target="_blank" rel="noopener noreferrer"'), "watch: links new tab noopener");
has('class="logo"', "logo class");
ok(fs.statSync(path.join(dir,"icon.webp")).size<100000, "icon compressed <100KB");
ok(readme.includes("icon.webp"), "readme icon file");
/* big transparent watermark icon behind writing */
has("Big transparent 3D realistic watermark icon behind the XGO writing","watermark comment");
has(".brand .logo{position:absolute","watermark absolute behind writing");
has("width:clamp(250px,68vw,390px)","watermark as big as title block");
has("opacity:.30","watermark low opacity");
has("perspective:900px","watermark 3d perspective");
has("wmFloat3d","watermark float rotate animation");
has("rotateY(-13deg)","watermark perspective tilt");
has("drop-shadow(0 0 26px","watermark glow rim");
has("wmParallax","watermark depth parallax");
has("prefers-reduced-motion:reduce","watermark reduced motion");
has("pointer-events:none","watermark does not block taps");
has("mask-image:radial-gradient(circle","watermark faded edges");
has(".brand>div{position:relative;z-index:2}","writing above watermark");
has('aria-hidden="true" title="AI-generated illustration','watermark decorative honest label');


/* countdown */
["mission","when","setCount","clearCount","countBig","countTitle","countNote"]
  .forEach(id => has('id="' + id + '"', "countdown " + id));
has("data-preset=\"60\"", "preset 1h");
has("data-preset=\"1440\"", "preset 1d");
has("xgo-spacex-count", "countdown storage");
has("T- ", "t minus");
has("T+ ", "t plus");
has("setInterval(tickCount,1000)", "countdown ticks");

/* checklist */
has('id="checkList"', "checklist list");
has('id="checkBar"', "checklist bar");
has('id="resetCheck"', "checklist reset");
has("xgo-spacex-check", "checklist storage");
const items = (html.match(/"Check official|"Convert launch|"Set countdown|"Charge phone|"Wi-Fi|"Open official|"Snacks|"Tell family|"Beware fake|"Replay link/g) || []).length;
ok(items === 10, "10 checklist items, got " + items);

/* guide */
["Find the mission","Join early","Expect holds","Max-Q","Onboard cameras","fake streams","Replays"]
  .forEach(s => has(s, "guide: " + s));

/* JS syntax + id wiring */
const script = html.split("<script>")[1].split("</script>")[0];
let syntaxOk = true;
try { new Function(script); } catch (e) { syntaxOk = false; console.log(e.message); }
ok(syntaxOk, "inline JS syntax");
const idsUsed = [...script.matchAll(/\$\("([A-Za-z]+)"\)/g)].map(m => m[1]);
[...new Set(idsUsed)].forEach(id => ok(html.includes('id="' + id + '"'), "id exists for JS: " + id));
ok(idsUsed.length >= 15, "JS wires many ids: " + idsUsed.length);

/* countdown format logic replicated check */
function fmt(ms){var neg=ms<0;ms=Math.abs(ms);var s=Math.floor(ms/1000),days=Math.floor(s/86400);s%=86400;
  var h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;function p(n){return(n<10?"0":"")+n}
  return(neg?"T+ ":"T- ")+(days>0?days+"d ":"")+p(h)+":"+p(m)+":"+p(sec)}
ok(fmt(0) === "T- 00:00:00", "fmt zero");
ok(fmt(3661000) === "T- 01:01:01", "fmt hms");
ok(fmt(-61000) === "T+ 00:01:01", "fmt plus");
ok(fmt(90061000) === "T- 1d 01:01:01", "fmt days");
ok(fmt(86399000) === "T- 23:59:59", "fmt under day");


/* spacey cosmic icon buttons */
has("Spacey cosmic icon buttons", "spacey: Spacey cosmic icon buttons");
has("nebula", "spacey: nebula");
has("orbit ring", "spacey: orbit ring");
has("starTwinkle", "spacey: starTwinkle");
has("orbitRing", "spacey: orbitRing");
has("radial-gradient(1.5px", "spacey: radial-gradient(1.5px");

/* readable font pass */
has("Readable font pass", "font: Readable font pass");
has("font-size:15.5px", "font: font-size:15.5px");
has("line-height:1.55", "font: line-height:1.55");
has("letter-spacing:.015em", "font: letter-spacing:.015em");
has("font-size:11.5px", "font: font-size:11.5px");
has("font-weight:500", "font: font-weight:500");
has("font-size:15px", "font: font-size:15px");
has("color:#f8fbff", "font: color:#f8fbff");
has("font-weight:700", "font: font-weight:700");

/* link detail panels: preview-safe fallback */
has('id="watchLinkDetail"', "linkdetail watch panel");
has('id="linksLinkDetail"', "linkdetail links panel");
ok((html.match(/class="linkdetail"/g)||[]).length===4, "linkdetail 4 panels");
ok((html.match(/data-copy=/g)||[]).length>=3, "linkdetail copy buttons");
has("📋 Copy link", "linkdetail copy label");
has("What you", "linkdetail what you see");
has("If nothing opens", "linkdetail fallback");
has("paste it into your browser", "linkdetail paste fallback");
has("↗ Open in new tab", "linkdetail open new tab");
has("LINK_INFO", "linkdetail info map");
has("showLinkDetail", "linkdetail show fn");
has("navigator.clipboard.writeText", "linkdetail clipboard");
has("fallbackCopy", "linkdetail copy fallback");
has("no preventDefault: the anchor still opens in a new tab", "linkdetail never blocks anchor");
ok(!/linkcard"\)\.forEach[\s\S]{0,400}preventDefault\(\)/.test(html), "linkdetail click handler no preventDefault call");
["spacex.com/launches","x.com/SpaceX","nasa.gov/live","nasaspaceflight.com","nasa.gov/station","azmth.space/tracker/iss"].forEach(u=>ok(html.split(u).length>=3,"linkdetail url shown: "+u));
ok(readme.includes("Link detail panels"), "readme link detail panels");

/* space station humans section */
has("Space Station — humans in orbit", "station heading");
has('id="stationLinkDetail"', "station linkdetail panel");
has("Crew snapshot — 28 Dec 2026", "station crew dated");
has("7 people aboard", "station 7 aboard");
has("Expedition 75", "station expedition 75");
["Pyotr Dubrov","Anil Menon","Anna Kikina","Jessica Watkins","Luke Delaney","Joshua Kutryk","Sergey Teteryatnikov"]
  .forEach(n=>has(n,"station crew "+n));
has("Commander · Roscosmos", "station commander");
has("Canadian Space Agency", "station CSA");
ok((html.match(/class="crew"/g)||[]).length===7, "station 7 crew cards");
has("no earlier than Tue 29 Dec 2026", "station spacewalk 29 dec note");
has("U.S. EVA-104", "station eva-104");
has("cooling-loop pump", "station pump repair");
const stationSection=html.split('id="page-station"')[1].split('id="page-projects"')[0];
ok(stationSection.includes('href="https://www.nasa.gov/station"'), "station: NASA station card");
ok(stationSection.includes('href="https://www.nasa.gov/live/"'), "station: NASA live card");
ok(stationSection.includes('href="https://azmth.space/tracker/iss"'), "station: tracker card");
ok((stationSection.match(/class="linkcard"/g)||[]).length===3, "station: 3 link cards");
ok((stationSection.match(/OFFICIAL/g)||[]).length>=2, "station: official tags");
ok(stationSection.includes("THIRD PARTY"), "station: tracker third party label");
ok(stationSection.includes('data-copy="https://www.nasa.gov/station"'), "station: copy station link");
ok(stationSection.includes("does not tap into station cameras"), "station: honest cameras");
has('"https://www.nasa.gov/station":{name:"NASA Space Station"', "station LINK_INFO station");
has('"https://azmth.space/tracker/iss":{name:"ISS Tracker",tag:"THIRD PARTY"', "station LINK_INFO tracker");
ok(readme.includes("Space Station — humans in orbit"), "readme station section");
ok(readme.includes("28 Dec 2026"), "readme station dated");
ok(readme.includes("azmth.space/tracker/iss"), "readme tracker link");

/* spacex projects section */
has("SpaceX Projects — what they are working on", "projects heading");
has('id="projectsLinkDetail"', "projects linkdetail panel");
const projSection=html.split('id="page-projects"')[1].split('id="page-count"')[0];
[["starship","https://www.spacex.com/vehicles/starship"],["starlink","https://starlink.com/"],
 ["falcon","https://www.spacex.com/vehicles/falcon-9"],["dragon","https://www.spacex.com/vehicles/dragon"],
 ["artemis","https://www.nasa.gov/humans-in-space/artemis/"],["starmind","https://www.spacex.com/launches/"],
 ["refuelling","https://www.spacex.com/humanspaceflight/moon"],["mars","https://www.spacex.com/mars"]]
 .forEach(([k,u])=>{ ok(projSection.includes('data-info="'+k+'"'), "projects card "+k);
   ok(projSection.includes('href="'+u+'"'), "projects link "+k);
   has('"'+k+'":{name:', "projects LINK_INFO "+k); });
ok((projSection.match(/class="linkcard"/g)||[]).length===8, "projects: 8 link cards");
ok(projSection.includes("REPORTED"), "projects starmind reported label");
ok(projSection.includes("unconfirmed"), "projects starmind unconfirmed");
ok(projSection.includes("none launched yet"), "projects starmind none launched");
ok(projSection.includes("no earlier than 2028"), "projects mars 2028");
ok(projSection.includes('data-copy="https://www.spacex.com/vehicles/starship"'), "projects copy starship");
ok((projSection.match(/OFFICIAL/g)||[]).length>=7, "projects official tags");
has("a.dataset.info", "linkdetail data-info support");
ok(readme.includes("SpaceX Projects"), "readme projects section");
ok(readme.includes("Starmind"), "readme starmind");
ok(readme.includes("reported"), "readme reported label");
console.log(pass + "/" + (pass + fail) + " tests passed");
process.exit(fail ? 1 : 0);
