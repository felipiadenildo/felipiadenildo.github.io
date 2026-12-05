#!/usr/bin/env bash
# Checks the built site (dist/) without screenshots: static text and SEO checks, then a DOM probe
# in headless Chrome for both pages, two themes and nine viewport sizes.
# Usage: npm run build && npm run check        Needs: google-chrome, python3.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
[ -f dist/index.html ] || { echo "dist/ missing: run npm run build first"; exit 1; }
fail=0
bad() { echo "FAIL $*"; fail=1; }
ok() { echo "ok   $*"; }

# ---------------------------------------------------------------- static checks
for page in dist/index.html dist/pt/index.html; do
  html=$(cat "$page")
  grep -q 'noindex' <<<"$html" && bad "$page has noindex" || ok "$page indexable"
  [ "$(grep -o '<h1' <<<"$html" | wc -l)" = 1 ] && ok "$page one h1" || bad "$page h1 count"
  for tag in 'rel="canonical"' 'hreflang="en"' 'hreflang="pt-BR"' 'hreflang="x-default"' 'og:image' 'name="description"' 'application/ld+json'; do
    grep -q "$tag" <<<"$html" || bad "$page missing $tag"
  done
  python3 - "$page" <<'PY' || fail=1
import json, re, sys
html = open(sys.argv[1], encoding="utf-8").read()
ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S).group(1))
assert ld["name"] == "Felipi Adenildo Soares Sousa" and ld["alternateName"] == "Felipi Adenildo", "JSON-LD name"
assert len(ld["sameAs"]) == 3, "JSON-LD sameAs"
title = re.search(r"<title>(.*?)</title>", html).group(1)
assert title.startswith("Felipi Adenildo Soares Sousa"), "title"
# images need alt text; links that open a new tab need rel=noopener
for img in re.findall(r"<img\b[^>]*>", html):
    assert re.search(r'\balt="[^"]+"', img), f"img without alt: {img[:80]}"
for a in re.findall(r'<a\b[^>]*target="_blank"[^>]*>', html):
    assert "noopener" in a, f"_blank without noopener: {a[:80]}"
# private data that must never be on the page
text = re.sub(r"<[^>]+>", " ", html)
assert not re.search(r"\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}", text), "looks like a phone number"
for word in ("mockup", "lorem", "TODO", "FIXME", "noindex"):
    assert word not in html, f"leftover: {word}"
print(f"ok   {sys.argv[1]} JSON-LD, alt text, noopener, no phone or leftovers")
PY
done

# visible text: sentence length and dashes (house style)
python3 - <<'PY' || fail=1
import re, html as h
bad = 0
for page in ("dist/index.html", "dist/pt/index.html"):
    src = open(page, encoding="utf-8").read()
    body = re.sub(r"<(script|style)\b.*?</\1>", " ", src, flags=re.S)
    for block in re.findall(r"<(?:p|li)\b[^>]*>(.*?)</(?:p|li)>", body, re.S):
        t = h.unescape(re.sub(r"<[^>]+>", "", block)).strip()
        if "—" in t:
            print(f"FAIL em dash in {page}: {t[:70]}"); bad = 1
        for s in re.split(r"(?<=[.!?])\s+", t):
            n = len(s.split())
            if n > 25:
                print(f"FAIL long sentence ({n} words) in {page}: {s[:70]}"); bad = 1
print("ok   text: no em dashes, no sentence over 25 words" if not bad else "")
raise SystemExit(bad)
PY

# ---------------------------------------------------------------- DOM probe
port=4329
python3 -m http.server "$port" --bind 127.0.0.1 --directory dist >/dev/null 2>&1 &
server=$!
trap 'kill $server 2>/dev/null; rm -f dist/__probe.html' EXIT
sleep 1
cat > dist/__probe.html <<'P'
<!doctype html><body style="margin:0"><script>
var q=new URLSearchParams(location.search),f=document.createElement('iframe');
f.src=q.get('p');f.style.cssText='width:'+q.get('w')+'px;height:'+q.get('h')+'px;border:0';
function rgb(c){var x=document.createElement('canvas').getContext('2d');x.fillStyle='#000';x.fillStyle=c;x.fillRect(0,0,1,1);return x.getImageData(0,0,1,1).data;}
function lum(a){var v=[a[0],a[1],a[2]].map(function(c){c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2];}
function cr(a,b){var x=lum(a),y=lum(b);return +((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2);}
var errs=[];f.onload=function(){var w=f.contentWindow,d=f.contentDocument;w.onerror=function(m){errs.push(m)};
 try{w.localStorage.setItem('theme',q.get('t'))}catch(e){} d.documentElement.setAttribute('data-theme',q.get('t'));
 setTimeout(function(){var cs=function(el,p){return w.getComputedStyle(el).getPropertyValue(p)};
 var side=d.querySelector('.side'),si=d.querySelector('.side-in'),desktop=cs(side,'position')==='sticky',r={};
 r.overflowX=d.documentElement.scrollWidth>w.innerWidth;
 r.imgsBroken=[].slice.call(d.querySelectorAll('img')).filter(function(i){return i.offsetParent&&i.loading!=='lazy'&&!(i.complete&&i.naturalWidth)}).length;
 var av=d.querySelector('.avatar').getBoundingClientRect();r.avatarRound=Math.abs(av.width-av.height)<1&&cs(d.querySelector('.avatar img'),'border-radius')==='50%';
 if(desktop){var sb=side.getBoundingClientRect();r.sideFits=sb.bottom<=w.innerHeight+1;r.bioShown=cs(d.querySelector('.bio'),'display')!=='none'&&cs(d.querySelector('.links li.plain'),'display')!=='none';}
 else { r.bioShown=cs(d.querySelector('.bio'),'display')!=='none'; r.headerShare=Math.round(100*d.querySelector('.toc').getBoundingClientRect().bottom/w.innerHeight); }
 /* cover drawings: every label inside its 640x400 box */
 r.coverTextInside=[].slice.call(d.querySelectorAll('.cover text')).every(function(t){var b=t.getBBox();return b.x>=0&&b.x+b.width<=640&&b.y>=0&&b.y+b.height<=400;});
 var bg=rgb(cs(d.body,'background-color')),pc=function(s){var e=d.querySelector(s);return e&&e.getClientRects().length?rgb(cs(e,'color')):null};
 var c={};[['ink','.e-title'],['muted','.org'],['date','.when'],['link','main a.ext'],['nav','.tnav a'],['toc','.toc a'],['updated','.updated'],['tools','.tools']].forEach(function(p){var v=pc(p[1]);if(v)c[p[0]]=cr(v,bg);});
 r.minContrast=Math.min.apply(null,Object.keys(c).map(function(k){return c[k]}));r.lowContrast=Object.keys(c).filter(function(k){return c[k]<4.5});
 d.querySelector('.avatar').click();r.dialogOpens=d.querySelector('.lightbox').open;d.querySelector('.lightbox').close();
 var ref=d.querySelector('main a.ref');ref.focus();r.refFocusUnderline=cs(ref,'text-decoration-line').indexOf('underline')>=0&&cs(ref,'outline-style')!=='none';ref.blur();
 /* justified text: average word gap per line (except the last) against a normal space */
 r.justifyMax=0;d.querySelectorAll('.intro p,.desc,.result,.pts li').forEach(function(el){if(cs(el,'text-align')!=='justify')return;
  var a=d.createElement('span');a.textContent='a a';var b=d.createElement('span');b.textContent='aa';el.append(a,b);var space=a.getBoundingClientRect().width-b.getBoundingClientRect().width;a.remove();b.remove();
  var by={},tw=d.createTreeWalker(el,4),n;while(n=tw.nextNode()){var re=/\S+/g,m;while(m=re.exec(n.data)){var rg=d.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);[].forEach.call(rg.getClientRects(),function(x){if(x.width){var k=Math.round(x.top);(by[k]=by[k]||[]).push(x)}})}}
  var keys=Object.keys(by).map(Number).sort(function(x,y){return x-y});keys.pop();
  keys.forEach(function(k){var ws=by[k].sort(function(x,y){return x.left-y.left}),g=0,c=0;for(var i=1;i<ws.length;i++){var v=ws[i].left-ws[i-1].right;if(v>.5){g+=v;c++}}if(c)r.justifyMax=Math.max(r.justifyMax,+(g/c/space).toFixed(2));});});
 var tg=d.querySelector('main section[id=education]');w.scrollTo({top:tg.getBoundingClientRect().top+w.scrollY-w.innerHeight*.3,behavior:'instant'});w.dispatchEvent(new w.Event('resize'));
 setTimeout(function(){
  var nav=desktop?d.querySelector('.tnav'):d.querySelector('.toc'),a=nav.querySelector('a.active');r.active=a?a.getAttribute('href'):null;
  if(desktop){var ink=nav.querySelector('.ink');r.navFits=nav.scrollWidth<=nav.clientWidth+1;r.barTop=Math.round(d.querySelector('.topbar').getBoundingClientRect().top);
   r.inkUnderActive=!!a&&ink.style.getPropertyValue('--x')===a.offsetLeft+'px';r.sideStill=Math.round(side.getBoundingClientRect().top);}
  else r.tocSticky=Math.round(nav.getBoundingClientRect().top)===0;
  r.errors=errs.length;document.body.setAttribute('data-r',JSON.stringify(r));},900)},1200)};document.body.appendChild(f);
</script></body>
P
for page in / /pt/; do for t in light dark; do # viewport sizes (page area, without the browser's own bars): phone, tablet, small laptop, and the
# page area that common laptop screens leave (1366x768 -> ~657 px tall, 1536x864 -> ~750, 1920x1080 -> ~960)
for s in 390,844 768,1024 1024,600 1280,650 1310,625 1366,657 1440,790 1536,750 1920,960 2560,1300; do
  w=${s%,*}; h=${s#*,}
  out=$(google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --window-size=$(( w < 600 ? 600 : w )),$(( h + 120 )) \
    --virtual-time-budget=9000 --dump-dom "http://127.0.0.1:$port/__probe.html?p=$page&t=$t&w=$w&h=$h" 2>/dev/null \
    | grep -o 'data-r="[^"]*"' | sed 's/&quot;/"/g;s/^data-r="//;s/"$//')
  verdict=$(python3 - "$out" "$w" "$h" <<'PY'
import json, sys
try: r = json.loads(sys.argv[1])
except Exception: print("no result"); raise SystemExit
w = int(sys.argv[2]); desk = w >= 1024
problems = [k for k, bad in [
  ("overflowX", r.get("overflowX")), ("imgsBroken", r.get("imgsBroken")), ("avatarRound", not r.get("avatarRound")),
  ("coverText", not r.get("coverTextInside")), ("contrast " + ",".join(r.get("lowContrast", [])), r.get("lowContrast")),
  ("dialog", not r.get("dialogOpens")), ("refFocus", not r.get("refFocusUnderline")), ("errors", r.get("errors")),
  ("active", r.get("active") != "#education"),
  ("sideFits", desk and not r.get("sideFits")),
  ("bioHidden", (not desk or int(sys.argv[3]) >= 560) and not r.get("bioShown")), ("navFits", desk and not r.get("navFits")),
  ("ink", desk and not r.get("inkUnderActive")), ("barTop", desk and r.get("barTop") != 0),
  ("tocSticky", not desk and not r.get("tocSticky")),
  ("justifyGaps", r.get("justifyMax", 0) > 4),
] if bad]
print("ok" if not problems else "FAIL " + " ".join(problems), f"(min contrast {r.get('minContrast')}, widest word gap {r.get('justifyMax')}x)")
PY
)
  case $verdict in ok*) ok "probe $page $t ${w}x$h $verdict";; *) bad "probe $page $t ${w}x$h $verdict $out";; esac
done; done; done

[ $fail = 0 ] && echo "all checks passed" || echo "some checks failed"
exit $fail
