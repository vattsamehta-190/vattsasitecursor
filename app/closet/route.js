import { asset, isSignedIn } from "@/lib/closet";

const headers = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
  "referrer-policy": "same-origin",
  "x-frame-options": "DENY",
};

const NOTES = {
  wrong: "That password doesn’t match. Capital letters count, so tap Show to check it.",
  reload: "Your browser blocked that. Reload the page in Safari or Chrome and try again.",
  wait: "Too many tries. Wait 15 minutes, then try again.",
  down: "The closet can’t be reached right now. Try again in a minute.",
};

const door = (note) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Closet</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Libre+Baskerville:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#fffbf4;color:#1e3a44;font:18px/1.6 "DM Sans",sans-serif}
main{width:min(420px,100%);background:#dce4d8;border-radius:32px;padding:clamp(28px,6vw,48px)}h1{font:700 32px/1.2 "Libre Baskerville",serif;margin:0 0 20px}
label{display:block;font-weight:700;margin-bottom:6px}input,button{width:100%;min-height:52px;border-radius:999px;font:inherit;padding:0 22px}
input{border:2px solid #1e3a44;background:#fffbf4;color:inherit}button{margin-top:14px;border:0;background:#b84a30;color:#fff;font-weight:700;cursor:pointer}
:focus-visible{outline:3px solid #b84a30;outline-offset:3px}p{margin:14px 0 0}a{color:inherit}.show{display:flex;align-items:center;gap:10px;font-weight:400;margin:10px 0 0;min-height:44px}.show input{width:22px;min-height:22px;height:22px;accent-color:#b84a30}</style></head>
<body><main><h1>The closet is locked</h1><form method="post" action="/closet/login"><label for="password">Password</label>
<input id="password" name="password" type="password" autocomplete="current-password" autocapitalize="none" required autofocus spellcheck="false" autocorrect="off">
<label class="show"><input type="checkbox" id="show">Show password</label><button>Open</button></form>
<p role="status">${note}</p><p><a href="/">Back to the site</a></p></main><script>document.getElementById("show").onchange=e=>{document.getElementById("password").type=e.target.checked?"text":"password"}</script></body></html>`;

// Gives the app the same small storage interface it uses elsewhere, backed by this site.
const bridge = `<base href="/closet/"><script>{
window.closetBlob="/closet/blob/";const lists={pieces:[],wears:[]};let state=null;
const tell=()=>{for(const l in lists)for(const f of lists[l])f[0]({docs:Object.entries(state[l]).map(([id,d])=>({id,data:()=>d})),metadata:{fromCache:false}})};
const ask=async(body)=>{const r=await fetch("/closet/data",body?{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}:{cache:"no-store"});if(r.status===401)location.replace("/closet");if(!r.ok)throw new Error("closet "+r.status);state=await r.json();tell()};
let line=Promise.resolve();const send=b=>{const p=line.then(()=>ask(b));line=p.catch(()=>{});return p};
const pull=()=>send().catch(e=>{if(!state)for(const l in lists)for(const f of lists[l])f[1]?.(e)});
const db={collection:l=>({onSnapshot(ok,bad){lists[l].push([ok,bad]);if(state)tell();else if(lists.pieces.length&&lists.wears.length)pull()}}),
doc:path=>({set:data=>send({op:"set",path,data}),update:data=>send({op:"update",path,data}),delete:()=>send({op:"delete",path})})};
const assets={async upload(blob){const r=await fetch("/closet/photo",{method:"POST",headers:{"content-type":blob.type},body:blob});if(!r.ok)throw new Error("photo "+r.status);return r.json()}};
window.claude={use:async n=>n==="db"?db:n==="assets"?assets:null};
const sky={0:"clear",1:"partly cloudy",2:"partly cloudy",3:"cloudy",45:"foggy",48:"foggy",51:"drizzly",53:"drizzly",55:"drizzly",56:"drizzly",57:"drizzly",61:"rainy",63:"rainy",65:"rainy",66:"rainy",67:"rainy",80:"rainy",81:"rainy",82:"rainy",71:"snowy",73:"snowy",75:"snowy",77:"snowy",85:"snowy",86:"snowy",95:"stormy",96:"stormy",99:"stormy"};
// Open-Meteo is free for personal use and needs no key. Coordinates are rounded to about a kilometre.
window.closetWeather=async at=>{let spot={lat:at?.[0],lon:at?.[1],place:"your location"};if(!at){const r=await fetch("/closet/place",{cache:"no-store"});if(!r.ok)throw new Error("place "+r.status);spot=await r.json()}
const q=new URLSearchParams({latitude:spot.lat.toFixed(2),longitude:spot.lon.toFixed(2),current:"temperature_2m,apparent_temperature,weather_code",daily:"temperature_2m_max,temperature_2m_min,precipitation_probability_max",temperature_unit:"fahrenheit",timezone:"auto",forecast_days:"1"});
const r=await fetch("https://api.open-meteo.com/v1/forecast?"+q,{referrerPolicy:"no-referrer",signal:AbortSignal.timeout?.(8000)});if(!r.ok)throw new Error("weather "+r.status);const{current:c,daily:d}=await r.json();
const w={place:spot.place,now:c.temperature_2m,feels:c.apparent_temperature,high:d.temperature_2m_max[0],low:d.temperature_2m_min[0],rain:d.precipitation_probability_max[0]??0,words:sky[c.weather_code]??"mixed skies"};
if(![w.now,w.feels,w.high,w.low].every(Number.isFinite))throw new Error("weather incomplete");return w};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&state)pull()});
}</script>`;
const exit = `<form method="post" action="/closet/logout" class="band"><div class="in"><button>Lock the closet</button></div></form>`;

export async function GET(request) {
  if (!(await isSignedIn())) {
    const note = NOTES[new URL(request.url).searchParams.get("note")] ?? "";
    return new Response(door(note), { headers });
  }
  const page = (await asset("app.html")).toString("utf8");
  return new Response(
    page
      .replace('<meta charset="utf-8">', () => `<meta charset="utf-8"><meta name="robots" content="noindex">${bridge}`)
      .replace("</body>", () => `${exit}</body>`),
    { headers },
  );
}
