// Chiffre index.html avec un mot de passe (PBKDF2-SHA256 600 000 itérations + AES-GCM 256).
// Usage (depuis la racine du dépôt) : MOTDEPASSE="..." node _outils/chiffrer.js _source/guide.html index.html
const fs = require("fs"), crypto = require("crypto");
const [,, src, dst] = process.argv;
const mdp = process.env.MOTDEPASSE;
if (!mdp || mdp.length < 8) { console.error("MOTDEPASSE manquant (8 caractères min.)"); process.exit(1); }
const path = require("path");
let html = fs.readFileSync(src, "utf8");
// dictee.js est intégré dans la page chiffrée : le guide ne dépend plus d'un fichier qui pourrait arriver en retard
const balise = '<script src="dictee.js"></script>';
if (html.includes(balise)) {
  const js = fs.readFileSync(path.join(path.dirname(src), "..", "dictee.js"), "utf8").replace(/<\/script/gi, "<\\/script");
  html = html.replace(balise, () => "<script>\n" + js + "\n</script>"); // fonction : évite que « $& » soit interprété
}
const sel = crypto.randomBytes(16), iv = crypto.randomBytes(12), ITER = 600000;
const cle = crypto.pbkdf2Sync(mdp, sel, ITER, 32, "sha256");
const c = crypto.createCipheriv("aes-256-gcm", cle, iv);
const ct = Buffer.concat([c.update(html, "utf8"), c.final(), c.getAuthTag()]);
const b64 = b => b.toString("base64");
const page = `<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guide d'accueil – Techniciens</title><meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b6e4f"><link rel="manifest" href="manifest.json"><link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>
 body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f4f6f8;color:#1d2733;min-height:100vh;display:grid;place-items:center}
 form{background:#fff;border:1px solid #d9dee4;border-radius:14px;padding:28px 24px;width:min(360px,90vw);box-shadow:0 2px 8px rgba(0,0,0,.06);text-align:center}
 .pl{display:inline-block;background:#0b6e4f;color:#fff;font-weight:800;border-radius:7px;padding:3px 9px;margin-bottom:8px}
 h1{font-size:21px;margin:6px 0 18px}
 input[type=password]{width:100%;box-sizing:border-box;font-size:18px;padding:12px;border:2px solid #9aa5b1;border-radius:10px}
 input[type=password]:focus{outline:none;border-color:#0b6e4f}
 label.souv{display:flex;gap:8px;align-items:center;justify-content:center;margin:12px 0;font-size:15px;color:#5b6775}
 button{width:100%;font-size:18px;font-weight:700;padding:12px;border:none;border-radius:10px;background:#0b6e4f;color:#fff;cursor:pointer}
 .err{color:#b3261e;min-height:22px;margin:10px 0 0;font-size:15px}
</style></head><body>
<form id="f" autocomplete="on">
  <span class="pl">PL 67</span><h1>Guide d'accueil – Techniciens</h1>
  <input type="password" id="mdp" placeholder="Mot de passe" autocomplete="current-password" required autofocus>
  <label class="souv"><input type="checkbox" id="souv" checked> Se souvenir sur cet appareil</label>
  <button type="submit" id="ok">Ouvrir le guide</button>
  <p class="err" id="err"></p>
</form>
<script>
const D = { sel: "${b64(sel)}", iv: "${b64(iv)}", ct: "${b64(ct)}", iter: ${ITER} };
const deb = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const CLE_STOCKEE = "guideCle";
let ouvert = false;
async function ouvrir(cleBrute){
  const cle = await crypto.subtle.importKey("raw", cleBrute, "AES-GCM", false, ["decrypt"]);
  const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: deb(D.iv) }, cle, deb(D.ct));
  const html = new TextDecoder().decode(clair);
  // Remplacer la page seulement quand elle est complètement chargée (sinon le guide s'ajoute dessous)
  if (document.readyState !== "complete") await new Promise(r => window.addEventListener("load", r, { once: true }));
  if (ouvert) return; ouvert = true;
  document.open(); document.write(html); document.close();
}
async function deriver(mdp){
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(mdp), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: deb(D.sel), iterations: D.iter }, base, 256));
}
(async () => { // ouverture automatique si l'appareil s'en souvient
  let k = null; try { k = localStorage.getItem(CLE_STOCKEE); } catch (e) {}
  if (k) { try { await ouvrir(deb(k)); return; } catch (e) { try { localStorage.removeItem(CLE_STOCKEE); } catch (_) {} } }
})();
document.getElementById("f").onsubmit = async e => {
  e.preventDefault();
  const err = document.getElementById("err"), b = document.getElementById("ok");
  err.textContent = ""; b.disabled = true; b.textContent = "Ouverture…";
  const souvenir = document.getElementById("souv").checked;
  try {
    const k = await deriver(document.getElementById("mdp").value);
    await crypto.subtle.decrypt({ name: "AES-GCM", iv: deb(D.iv) }, await crypto.subtle.importKey("raw", k, "AES-GCM", false, ["decrypt"]), deb(D.ct));
    if (souvenir) try { localStorage.setItem(CLE_STOCKEE, btoa(String.fromCharCode(...k))); } catch (_) {}
    await ouvrir(k);
  } catch (x) { err.textContent = "Mot de passe incorrect."; b.disabled = false; b.textContent = "Ouvrir le guide"; }
};
</script></body></html>`;
fs.writeFileSync(dst, page);
console.log("Page chiffrée écrite :", dst, Math.round(page.length / 1024) + " Ko");
