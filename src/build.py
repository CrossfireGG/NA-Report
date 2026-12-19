import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from schema import schema_json

s = open(os.path.join(HERE, "kit.template.html"), encoding="utf-8").read()
old = "const pull = async () => { try { const N = await fromSheet(sid); const j = JSON.stringify(N); if (j !== lastJson){ lastJson = j; D = N; if (view !== 'ticker' || !tk) cur = draw(obs, view, idx, obs); } } catch(e){} };\n    pull(); setInterval(pull, every);"
new = "obs.style.visibility = 'hidden';\n    const reveal = setTimeout(() => { obs.style.visibility = ''; }, 5000);\n    const pull = async () => { try { const N = await fromSheet(sid); const j = JSON.stringify(N); if (j !== lastJson){ lastJson = j; D = N; cur = draw(obs, view, idx, obs); } } catch(e){} clearTimeout(reveal); obs.style.visibility = ''; };\n    pull(); setInterval(pull, every);"
if old in s:
    s = s.replace(old, new)
s = s.replace("const sb = host.querySelector('.tk'); ", "")
if "[hidden]{display:none!important}" not in s:
    s = s.replace("*{box-sizing:border-box;min-width:0}", "*{box-sizing:border-box;min-width:0}\n[hidden]{display:none!important}")
js = lambda f: open(os.path.join(HERE, f), encoding="utf-8").read()
s = s.replace("/*__BRACKET_CORE__*/", js("bracket_core.js")).replace("/*__BRACKET_VIEW__*/", js("bracket_view.js"))
s = s.replace("__SCHEMA__", schema_json()).replace("__SHEET__", "1bo8C4uiZdS1gwt7K56No2wsklTcpiKLMcvrP6KkiqQo")
import base64
s = s.replace("<!--__TOPPLAYS__-->", js("topplays.html"))
for k, f, mime in (("__HOME_NA__", "home-na-report.png", "image/png"), ("__HOME_TWO__", "home-top-plays.png", "image/png"), ("__HOP_OUT__", "hop-out.wav", "audio/wav"), ("__HOP_IN__", "hop-in.wav", "audio/wav")):
    s = s.replace(k, "data:" + mime + ";base64," + base64.b64encode(open(os.path.join(HERE, f), "rb").read()).decode())
# the power-down outro: the logo, and four sounds that are left out when their files are not in src/outro-sfx
MIME = {".png": "image/png", ".wav": "audio/wav", ".m4a": "audio/mp4", ".mp3": "audio/mpeg"}
for k, f in (("__PD_LOCKUP__", "top-plays-lockup.png"), ("__PD_DINK__", "outro-sfx/headshot dink.m4a"), ("__PD_PUSH__", "outro-sfx/push force.wav"), ("__PD_HISS__", "outro-sfx/crt hiss.m4a"), ("__PD_WHOOSH__", "outro-sfx/metallic whoosh.wav")):
    fp = os.path.join(HERE, f)
    if not os.path.exists(fp): print("left out, file not found:", f)
    s = s.replace(k, "data:" + MIME[os.path.splitext(f)[1]] + ";base64," + base64.b64encode(open(fp, "rb").read()).decode() if os.path.exists(fp) else "")
assert "__" + "SCHEMA" not in s
open(os.path.join(HERE, "..", "index.html"), "w", encoding="utf-8", newline="\n").write(s)
print("built", len(s))
