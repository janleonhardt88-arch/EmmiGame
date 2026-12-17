#!/usr/bin/env python3
"""Erzeugt app/css/scenes.css: gezeichnete Dekorationen für die Hintergründe der Orte.

    python3 tools/make-scenes.py

Jede Deko ist ein kleines SVG, das als Hintergrundebene (data-URI) über die bisherigen
Hintergründe gelegt wird. So bleibt der Spielcode unverändert.
"""
import os
import re
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'app', 'css', 'scenes.css')

INK = '#3a2a35'


def url(w, h, body):
    """Kompaktes SVG als data-URI (mit einfachen Anführungszeichen für kleine Dateigröße)."""
    body = re.sub(r'\s+', ' ', body).replace('> <', '><').strip()
    body = body.replace('"', "'")
    s = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}'>{body}</svg>"
    return f'url("data:image/svg+xml,{quote(s, safe=" =:/,.-()\'")}")'


def star4(x, y, r, fill, op=1):
    """Kleiner 4-zackiger Glitzerstern."""
    k = round(r * 0.28, 1)
    a = f" opacity='{op}'" if op != 1 else ''
    return (
        f"<path d='M{x} {y - r} L{x + k} {y - k} L{x + r} {y} L{x + k} {y + k} "
        f"L{x} {y + r} L{x - k} {y + k} L{x - r} {y} L{x - k} {y - k}Z' fill='{fill}'{a}/>"
    )


def star5(x, y, r, fill, stroke='', op=1):
    """Kleiner 5-zackiger Märchenstern."""
    pts = []
    import math
    for i in range(10):
        ang = -math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * 0.45
        pts.append(f'{x + math.cos(ang) * rad:.1f} {y + math.sin(ang) * rad:.1f}')
    st = f" stroke='{stroke}' stroke-width='1' stroke-linejoin='round'" if stroke else ''
    a = f" opacity='{op}'" if op != 1 else ''
    return f"<path d='M{' L'.join(pts)}Z' fill='{fill}'{st}{a}/>"


# ---------- Wimpelkette (für mehrere Orte) ----------
def bunting(palette):
    """Festliche Stoff-Wimpelkette mit sanftem Schwung, Glanzkante und Zierstichen.
    palette: Liste aus (fill, outline, highlight).
    """
    # Sanfte nahtlose Kurve: bei x=0 und x=240 exakt y=5
    flags = []
    # 10 Wimpel im Abstand von 24px
    ys = [6, 9, 12, 12, 9, 6, 9, 12, 12, 9]
    for i, y in enumerate(ys):
        x = 5 + i * 24
        c, o, hi = palette[i % len(palette)]
        flags.append(
            f"<path d='M{x} {y} Q{x + 9} {y + 1.5} {x + 18} {y} L{x + 10.5} {y + 18.5} "
            f"Q{x + 9} {y + 21} {x + 7.5} {y + 18.5}Z' fill='{c}' stroke='{o}' stroke-width='1.5' stroke-linejoin='round'/>"
            f"<path d='M{x + 2.5} {y + 2.2} L{x + 8.6} {y + 16.5}' stroke='{hi}' stroke-width='1.4' stroke-linecap='round' opacity='.55'/>"
            f"<circle cx='{x + 9}' cy='{y + 1}' r='2' fill='#fff6dc' stroke='#c4955c' stroke-width='1'/>"
        )
    return url(240, 38, (
        "<path d='M0 5 Q30 14 60 13 Q90 12 120 6 Q150 14 180 13 Q210 12 240 5' "
        "stroke='#b88954' stroke-width='2' fill='none' stroke-linecap='round'/>"
        + ''.join(flags)
    ))


# ---------- Dojo ----------
dojo_lantern = url(56, 98, f"""
  <defs>
    <radialGradient id='g' cx='36%' cy='32%' r='66%'>
      <stop offset='0%' stop-color='#ffae82'/>
      <stop offset='48%' stop-color='#ff6a5c'/>
      <stop offset='100%' stop-color='#d63d35'/>
    </radialGradient>
    <radialGradient id='a' cx='50%' cy='48%' r='50%'>
      <stop offset='0%' stop-color='#ffe99e' stop-opacity='.55'/>
      <stop offset='100%' stop-color='#ff9a2e' stop-opacity='0'/>
    </radialGradient>
  </defs>
  <circle cx='28' cy='46' r='26' fill='url(#a)'/>
  <path d='M28 0 V13' stroke='#6b4528' stroke-width='2.2' stroke-linecap='round'/>
  <ellipse cx='28' cy='46' rx='18' ry='27' fill='url(#g)' stroke='#ad2f29' stroke-width='2'/>
  <path d='M12 31 Q28 36 44 31 M10 41 Q28 46 46 41 M10 51 Q28 56 46 51 M13 61 Q28 65 43 61'
        stroke='#b8352d' stroke-width='1.3' fill='none' stroke-linecap='round' opacity='.75'/>
  <path d='M21 21 Q15 44 20 69 M35 21 Q41 44 36 69' stroke='#b8352d' stroke-width='1' fill='none' opacity='.35'/>
  <ellipse cx='20' cy='35' rx='4.2' ry='10' fill='#fff8e0' opacity='.38' transform='rotate(-10 20 35)'/>
  <circle cx='19' cy='27' r='2' fill='#fff' opacity='.65'/>
  <rect x='17' y='13' width='22' height='6.5' rx='3' fill='#5a3622' stroke='{INK}' stroke-width='1.4'/>
  <path d='M20 15.5 H36' stroke='#ffd23b' stroke-width='1.4' stroke-linecap='round'/>
  <rect x='18' y='71' width='20' height='6' rx='3' fill='#5a3622' stroke='{INK}' stroke-width='1.4'/>
  <path d='M21 73.5 H35' stroke='#ffd23b' stroke-width='1.4' stroke-linecap='round'/>
  <circle cx='28' cy='80' r='2.8' fill='#ffd23b' stroke='#cc8f12' stroke-width='1.2'/>
  <path d='M28 82.5 L25 94 M28 82.5 L28 96 M28 82.5 L31 94' stroke='#ffae2b' stroke-width='2' stroke-linecap='round'/>
""")

dojo_scroll = url(80, 178, f"""
  <defs>
    <linearGradient id='p' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#fffdf6'/>
      <stop offset='100%' stop-color='#f7ecd6'/>
    </linearGradient>
    <linearGradient id='w' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#a66d3c'/>
      <stop offset='100%' stop-color='#6e4320'/>
    </linearGradient>
    <linearGradient id='m' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#7da8de'/>
      <stop offset='100%' stop-color='#5a80ba'/>
    </linearGradient>
  </defs>
  <rect x='13' y='21' width='58' height='142' rx='3' fill='rgba(90,56,28,.12)'/>
  <path d='M22 18 L40 4 L58 18' stroke='#c4955c' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <circle cx='40' cy='4' r='2.6' fill='#8a5a2e' stroke='#5e391a' stroke-width='1.2'/>
  <rect x='10' y='19' width='60' height='142' rx='2' fill='#f0d9b3' stroke='#c49a62' stroke-width='2'/>
  <rect x='15' y='28' width='50' height='124' rx='1.5' fill='url(#p)' stroke='#dec294' stroke-width='1.2'/>
  <circle cx='41' cy='54' r='14' fill='#ff7062' opacity='.88'/>
  <circle cx='37' cy='49' r='5' fill='#ffb49e' opacity='.45'/>
  <path d='M16 96 L33 69 Q40 66 47 69 L64 96Z' fill='url(#m)' stroke='#4a6a9e' stroke-width='1.4' stroke-linejoin='round'/>
  <path d='M32 71 Q40 66 48 71 L52 78 L46 75 L40 80 L34 75 L28 78Z' fill='#fff'/>
  <path d='M64 40 Q52 44 46 53 M54 45 Q51 39 46 37' stroke='#784a2a' stroke-width='2' fill='none' stroke-linecap='round'/>
  <circle cx='45' cy='53' r='4.2' fill='#ff9ec8' stroke='#e06c9f' stroke-width='1'/>
  <circle cx='45' cy='53' r='1.3' fill='#ffe27a'/>
  <circle cx='53' cy='42' r='3.6' fill='#ffb3d4' stroke='#e06c9f' stroke-width='1'/>
  <circle cx='53' cy='42' r='1.1' fill='#ffe27a'/>
  <circle cx='46' cy='36' r='3' fill='#ff9ec8' stroke='#e06c9f' stroke-width='1'/>
  <path d='M26 112 Q33 106 40 113 Q47 119 54 112 M28 126 Q40 120 52 128 M31 139 Q40 135 49 142'
        stroke='{INK}' stroke-width='3' fill='none' stroke-linecap='round'/>
  <rect x='20' y='137' width='7' height='7' rx='1.5' fill='#e64c44' opacity='.85'/>
  <rect x='5' y='15' width='70' height='8' rx='4' fill='url(#w)' stroke='#593418' stroke-width='1.6'/>
  <rect x='5' y='157' width='70' height='9' rx='4.5' fill='url(#w)' stroke='#593418' stroke-width='1.6'/>
  <rect x='2' y='16' width='6' height='6' rx='2' fill='#ffd23b' stroke='#b88212' stroke-width='1.2'/>
  <rect x='72' y='16' width='6' height='6' rx='2' fill='#ffd23b' stroke='#b88212' stroke-width='1.2'/>
  <rect x='2' y='158.5' width='6' height='6' rx='2' fill='#ffd23b' stroke='#b88212' stroke-width='1.2'/>
  <rect x='72' y='158.5' width='6' height='6' rx='2' fill='#ffd23b' stroke='#b88212' stroke-width='1.2'/>
""")

# Bonsai + Teetasse fest vereint auf dem Wandregal, damit nichts schwebt
dojo_bonsai_shelf = url(156, 120, """
  <defs>
    <linearGradient id='pot' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#6db8f7'/>
      <stop offset='100%' stop-color='#3574ba'/>
    </linearGradient>
    <linearGradient id='leaf' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#82e370'/>
      <stop offset='100%' stop-color='#4ab548'/>
    </linearGradient>
    <linearGradient id='sh' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#c98e54'/>
      <stop offset='100%' stop-color='#966030'/>
    </linearGradient>
  </defs>
  <ellipse cx='58' cy='96' rx='26' ry='4' fill='rgba(70,40,15,.16)'/>
  <ellipse cx='122' cy='96' rx='14' ry='3' fill='rgba(70,40,15,.14)'/>
  <path d='M30 78 H86 L80 95 H36Z' fill='url(#pot)' stroke='#25558f' stroke-width='2' stroke-linejoin='round'/>
  <rect x='26' y='73' width='64' height='6.5' rx='3' fill='#7bc4ff' stroke='#25558f' stroke-width='2'/>
  <path d='M32 76 H56' stroke='#fff' stroke-width='1.6' stroke-linecap='round' opacity='.55'/>
  <rect x='39' y='94' width='7' height='3' rx='1' fill='#25558f'/>
  <rect x='70' y='94' width='7' height='3' rx='1' fill='#25558f'/>
  <ellipse cx='58' cy='73' rx='24' ry='3.5' fill='#6e4a2e'/>
  <path d='M56 73 Q48 56 60 44 Q70 35 61 24' stroke='#7c4f2b' stroke-width='8' fill='none' stroke-linecap='round'/>
  <path d='M54 71 Q47 56 58 45' stroke='#a87246' stroke-width='2.5' fill='none' stroke-linecap='round' opacity='.7'/>
  <path d='M55 54 Q43 50 38 45' stroke='#7c4f2b' stroke-width='4.5' fill='none' stroke-linecap='round'/>
  <path d='M62 42 Q74 39 80 34' stroke='#7c4f2b' stroke-width='4' fill='none' stroke-linecap='round'/>
  <ellipse cx='36' cy='42' rx='20' ry='11' fill='url(#leaf)' stroke='#2b8236' stroke-width='2'/>
  <path d='M22 39 Q32 33 44 37' stroke='#b8f79e' stroke-width='2.4' fill='none' stroke-linecap='round' opacity='.75'/>
  <ellipse cx='79' cy='33' rx='21' ry='11' fill='url(#leaf)' stroke='#2b8236' stroke-width='2'/>
  <path d='M65 30 Q76 24 89 28' stroke='#b8f79e' stroke-width='2.4' fill='none' stroke-linecap='round' opacity='.75'/>
  <ellipse cx='59' cy='18' rx='17' ry='10' fill='url(#leaf)' stroke='#2b8236' stroke-width='2'/>
  <path d='M48 15 Q58 10 69 14' stroke='#c4f9ad' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.8'/>
  <circle cx='44' cy='38' r='3.5' fill='#ff9ec8' stroke='#db6398' stroke-width='1'/>
  <circle cx='72' cy='29' r='3.2' fill='#ffb3d4' stroke='#db6398' stroke-width='1'/>
  <circle cx='54' cy='16' r='3' fill='#ff9ec8' stroke='#db6398' stroke-width='1'/>
  <path d='M110 75 H134 L131 94 Q122 97 113 94Z' fill='#fff6e8' stroke='#c79f74' stroke-width='2' stroke-linejoin='round'/>
  <path d='M112 83 Q122 86 132 83' stroke='#ff8cc6' stroke-width='2.4' fill='none' stroke-linecap='round'/>
  <circle cx='122' cy='88' r='2.5' fill='#ff8cc6'/>
  <path d='M118 68 Q115 63 119 59 M126 67 Q129 62 125 57' stroke='#fff' stroke-width='1.8' fill='none' stroke-linecap='round' opacity='.75'/>
  <path d='M22 104 Q22 115 36 104 M134 104 Q134 115 120 104' fill='#825026' stroke='#5e3717' stroke-width='1.8' stroke-linejoin='round'/>
  <rect x='4' y='95' width='148' height='11' rx='4' fill='url(#sh)' stroke='#693f1b' stroke-width='2'/>
  <path d='M10 98 H146' stroke='#e8b882' stroke-width='2' stroke-linecap='round' opacity='.65'/>
""")

dojo_tatami = url(200, 100, """
  <defs>
    <linearGradient id='t1' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#e4df9f'/>
      <stop offset='100%' stop-color='#cfc982'/>
    </linearGradient>
    <linearGradient id='t2' x1='0' y1='0' x2='1' y2='0'>
      <stop offset='0%' stop-color='#e7e2a4'/>
      <stop offset='100%' stop-color='#d2cc87'/>
    </linearGradient>
  </defs>
  <rect x='2' y='2' width='96' height='46' rx='2' fill='url(#t1)' stroke='#5b7d42' stroke-width='3.5'/>
  <rect x='102' y='2' width='96' height='96' rx='2' fill='url(#t2)' stroke='#5b7d42' stroke-width='3.5'/>
  <rect x='2' y='52' width='96' height='46' rx='2' fill='url(#t1)' stroke='#5b7d42' stroke-width='3.5'/>
  <path d='M6 5 H94 M6 55 H94 M106 5 H194' stroke='#f5f2c4' stroke-width='1.5' opacity='.55'/>
""" + ''.join(
    f"<path d='M6 {y} H94' stroke='#9a9448' stroke-width='.7' opacity='.22'/>"
    for y in (12, 20, 28, 36, 44, 62, 70, 78, 86, 94)
) + ''.join(
    f"<path d='M{x} 6 V94' stroke='#9a9448' stroke-width='.7' opacity='.22'/>"
    for x in range(112, 196, 8)
) + """
  <path d='M2 2 H98 V48 H2Z M102 2 H198 V98 H102Z M2 52 H98 V98 H2Z'
        fill='none' stroke='#c4b468' stroke-width='.8' stroke-dasharray='4 4' opacity='.65'/>
""")


# ---------- Ballettstudio ----------
wall_lamp = url(66, 94, """
  <defs>
    <radialGradient id='lg' cx='50%' cy='40%' r='50%'>
      <stop offset='0%' stop-color='#fff6bf' stop-opacity='.85'/>
      <stop offset='55%' stop-color='#ffe08a' stop-opacity='.32'/>
      <stop offset='100%' stop-color='#ffd23b' stop-opacity='0'/>
    </radialGradient>
    <linearGradient id='sh' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#fffdf5'/>
      <stop offset='65%' stop-color='#fff0cc'/>
      <stop offset='100%' stop-color='#f5d396'/>
    </linearGradient>
    <linearGradient id='br' x1='0' y1='0' x2='1' y2='0'>
      <stop offset='0%' stop-color='#f7d288'/>
      <stop offset='100%' stop-color='#c99344'/>
    </linearGradient>
  </defs>
  <circle cx='33' cy='40' r='31' fill='url(#lg)'/>
  <path d='M16 48 L50 48 L56 76 L10 76Z' fill='#fff6c8' opacity='.28'/>
  <path d='M33 84 V48' stroke='url(#br)' stroke-width='4.5' stroke-linecap='round'/>
  <ellipse cx='33' cy='77' rx='11' ry='6.5' fill='url(#br)' stroke='#a6722c' stroke-width='1.8'/>
  <circle cx='33' cy='76' r='3' fill='#ffebb5'/>
  <path d='M13 48 Q33 53 53 48 L43 18 Q33 15 23 18Z' fill='url(#sh)' stroke='#d6a256' stroke-width='2' stroke-linejoin='round'/>
  <path d='M25 18 L20 49 M33 17 V50 M41 18 L46 49' stroke='#e6be7c' stroke-width='1.2' opacity='.65'/>
  <path d='M15 47 Q22 52 28 48 Q33 53 38 48 Q44 52 51 47' stroke='#f2a8c9' stroke-width='2' fill='none' stroke-linecap='round'/>
  <path d='M26 53 C21 49 20 58 27 56 L33 54 L39 56 C46 58 45 49 40 53' fill='#ff9ec8' stroke='#d9689a' stroke-width='1.4' stroke-linejoin='round'/>
  <circle cx='33' cy='54' r='2.8' fill='#ff7eb6' stroke='#d9689a' stroke-width='1.3'/>
""")

pointe = url(126, 74, """
  <defs>
    <linearGradient id='ps' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#ffd6e8'/>
      <stop offset='55%' stop-color='#ff9ec8'/>
      <stop offset='100%' stop-color='#eb6fa4'/>
    </linearGradient>
  </defs>
  <ellipse cx='62' cy='62' rx='52' ry='8' fill='rgba(140,86,44,.16)'/>
  <path d='M34 38 C32 22 44 10 56 14 C64 17 58 26 50 28 M76 38 C78 20 66 8 56 14'
        stroke='#ff85bc' stroke-width='3' fill='none' stroke-linecap='round'/>
  <path d='M52 14 C44 6 39 14 48 18 M60 14 C68 6 73 14 64 18'
        fill='#ffa8d0' stroke='#d96295' stroke-width='1.5' stroke-linejoin='round'/>
  <circle cx='56' cy='15' r='3.2' fill='#ff7eb6' stroke='#d96295' stroke-width='1.4'/>
  <path d='M12 52 Q10 41 20 39 L40 37 Q54 36 58 46 Q60 55 48 58 Q26 62 12 56 Q10 55 12 52Z'
        fill='url(#ps)' stroke='#d15a8d' stroke-width='2' stroke-linejoin='round'/>
  <ellipse cx='36' cy='45' rx='12' ry='4.5' fill='#fff0f6' stroke='#e079a6' stroke-width='1.4' transform='rotate(-6 36 45)'/>
  <path d='M17 44 Q24 41 30 42' stroke='#fff' stroke-width='2' fill='none' stroke-linecap='round' opacity='.65'/>
  <path d='M29 41 L43 49 M44 41 L30 49' stroke='#ff7eb6' stroke-width='1.8' stroke-linecap='round'/>
  <path d='M66 49 Q68 38 82 37 L104 39 Q116 41 114 52 Q114 57 104 59 Q82 62 68 56 Q65 53 66 49Z'
        fill='url(#ps)' stroke='#d15a8d' stroke-width='2' stroke-linejoin='round'/>
  <ellipse cx='88' cy='45' rx='12' ry='4.5' fill='#fff0f6' stroke='#e079a6' stroke-width='1.4' transform='rotate(6 88 45)'/>
  <path d='M94 42 Q103 42 108 45' stroke='#fff' stroke-width='2' fill='none' stroke-linecap='round' opacity='.65'/>
  <path d='M81 41 L95 49 M96 41 L82 49' stroke='#ff7eb6' stroke-width='1.8' stroke-linecap='round'/>
""" + star4(18, 28, 5, '#ffd23b', .85) + star4(108, 24, 4, '#ff9ec8', .85))

stars_pink = url(180, 180, ''.join([
    star4(26, 28, 6, '#ffc2dc', .85),
    star4(102, 58, 5, '#d9c2ff', .75),
    star4(154, 24, 4.5, '#ffd9a8', .8),
    star4(58, 124, 5.5, '#ffb8d6', .8),
    star4(138, 140, 6, '#ffc2dc', .8),
    "<circle cx='70' cy='32' r='2.2' fill='#ffd1e6' opacity='.85'/>",
    "<circle cx='146' cy='86' r='2.4' fill='#e2d4ff' opacity='.8'/>",
    "<circle cx='22' cy='96' r='2' fill='#ffe2b8' opacity='.8'/>",
    "<circle cx='100' cy='158' r='2.2' fill='#ffd1e6' opacity='.85'/>",
]))


# ---------- Singbühne ----------
stage_lights = url(240, 56, """
  <defs>
    <radialGradient id='b0' cx='35%' cy='30%' r='65%'><stop offset='0%' stop-color='#fffbe0'/><stop offset='100%' stop-color='#ffd23b'/></radialGradient>
    <radialGradient id='b1' cx='35%' cy='30%' r='65%'><stop offset='0%' stop-color='#ffe6f2'/><stop offset='100%' stop-color='#ff7eb6'/></radialGradient>
    <radialGradient id='b2' cx='35%' cy='30%' r='65%'><stop offset='0%' stop-color='#e6fbff'/><stop offset='100%' stop-color='#4fb3ff'/></radialGradient>
    <radialGradient id='b3' cx='35%' cy='30%' r='65%'><stop offset='0%' stop-color='#eaffdc'/><stop offset='100%' stop-color='#7ce06e'/></radialGradient>
    <radialGradient id='b4' cx='35%' cy='30%' r='65%'><stop offset='0%' stop-color='#f2e8ff'/><stop offset='100%' stop-color='#b58cff'/></radialGradient>
  </defs>
  <path d='M0 8 Q60 28 120 12 Q180 28 240 8' stroke='#2b1c40' stroke-width='2.4' fill='none' stroke-linecap='round'/>
""" + ''.join(
    f"<circle cx='{x}' cy='{y + 9}' r='14' fill='{glow}' opacity='.24'/>"
    f"<rect x='{x - 3}' y='{y - 1}' width='6' height='5' rx='1.5' fill='#d9a64a' stroke='#7a5318' stroke-width='1'/>"
    f"<circle cx='{x}' cy='{y + 9}' r='6.5' fill='url(#b{i % 5})' stroke='{out}' stroke-width='1.3'/>"
    f"<circle cx='{x - 2}' cy='{y + 6.8}' r='2' fill='#fff' opacity='.8'/>"
    for i, (x, y, glow, out) in enumerate([
        (16, 14, '#ffd23b', '#cc9214'),
        (46, 21, '#ff7eb6', '#cc4985'),
        (76, 22, '#4fb3ff', '#277fc4'),
        (106, 15, '#7ce06e', '#3c9e38'),
        (136, 16, '#c79eff', '#7c54c9'),
        (166, 22, '#ffd23b', '#cc9214'),
        (196, 20, '#ff7eb6', '#cc4985'),
        (226, 12, '#4fb3ff', '#277fc4'),
    ])
))

night_stars = url(280, 200, ''.join([
    star4(32, 34, 6.5, '#fff5c2', .72),
    star4(148, 48, 5, '#e8dcff', .6),
    star4(238, 28, 6, '#ffd23b', .65),
    star4(88, 118, 4.5, '#fff', .5),
    star4(196, 134, 5.5, '#ffd9ea', .6),
    star4(258, 168, 4, '#fff5c2', .55),
    "<path d='M62 66 V54 L72 51 V63' stroke='#d9c4ff' stroke-width='1.8' fill='none' stroke-linecap='round' opacity='.24'/>"
    "<ellipse cx='59.5' cy='66' rx='3' ry='2.2' fill='#d9c4ff' opacity='.24'/>"
    "<ellipse cx='69.5' cy='63' rx='3' ry='2.2' fill='#d9c4ff' opacity='.24'/>",
    "<path d='M214 92 V78 L222 81' stroke='#ffe6a8' stroke-width='1.8' fill='none' stroke-linecap='round' opacity='.22'/>"
    "<ellipse cx='211.5' cy='92' rx='3' ry='2.2' fill='#ffe6a8' opacity='.22'/>",
] + [
    f"<circle cx='{x}' cy='{y}' r='{r}' fill='#fff' opacity='{o}'/>"
    for x, y, r, o in [
        (14, 18, 1.5, .6), (76, 16, 1.3, .5), (118, 26, 1.8, .6), (186, 20, 1.4, .5),
        (264, 68, 1.7, .55), (42, 92, 1.3, .45), (132, 96, 1.5, .5), (174, 86, 1.2, .4),
        (24, 156, 1.6, .5), (116, 168, 1.3, .45), (168, 182, 1.6, .5), (232, 112, 1.3, .45),
    ]
]))

stage_moon = url(110, 110, """
  <defs>
    <radialGradient id='mg' cx='48%' cy='48%' r='50%'>
      <stop offset='0%' stop-color='#fff6c2' stop-opacity='.35'/>
      <stop offset='100%' stop-color='#ffd23b' stop-opacity='0'/>
    </radialGradient>
    <linearGradient id='mc' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#fff9d6'/>
      <stop offset='100%' stop-color='#ffd23b'/>
    </linearGradient>
  </defs>
  <circle cx='52' cy='54' r='48' fill='url(#mg)'/>
  <path d='M62 24 A28 28 0 1 0 78 72 A21 21 0 1 1 62 24Z' fill='url(#mc)' stroke='#d9a326' stroke-width='2' stroke-linejoin='round'/>
  <path d='M45 36 Q38 48 44 64' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round' opacity='.55'/>
""" + star4(78, 32, 6, '#fff6c2', .9) + star4(88, 52, 4, '#ffd9ea', .8))

footlights = url(160, 44, """
  <defs>
    <radialGradient id='fl' cx='50%' cy='20%' r='75%'>
      <stop offset='0%' stop-color='#fff9cc' stop-opacity='.85'/>
      <stop offset='55%' stop-color='#ffe07d' stop-opacity='.32'/>
      <stop offset='100%' stop-color='#ffd23b' stop-opacity='0'/>
    </radialGradient>
    <linearGradient id='hd' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#f0b958'/>
      <stop offset='55%' stop-color='#c78532'/>
      <stop offset='100%' stop-color='#7d4b18'/>
    </linearGradient>
  </defs>
""" + ''.join(
    f"<ellipse cx='{x}' cy='24' rx='30' ry='18' fill='url(#fl)'/>"
    f"<ellipse cx='{x}' cy='13' rx='11' ry='6' fill='#fffbe0' stroke='#f2c652' stroke-width='1.3'/>"
    f"<path d='M{x - 16} 16 Q{x} -2 {x + 16} 16 Q{x} 19 {x - 16} 16Z' fill='url(#hd)' stroke='#633a12' stroke-width='1.8' stroke-linejoin='round'/>"
    f"<path d='M{x - 8} 8 Q{x} 4 {x + 8} 8' stroke='#ffe8a3' stroke-width='1.8' fill='none' stroke-linecap='round' opacity='.7'/>"
    for x in (40, 120)
))


# ---------- Bastelstube ----------
craft_shelf = url(214, 132, f"""
  <defs>
    <linearGradient id='gl' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#eef9ff'/>
      <stop offset='100%' stop-color='#c8ebff'/>
    </linearGradient>
    <linearGradient id='wd' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#dca266'/>
      <stop offset='100%' stop-color='#b57a40'/>
    </linearGradient>
    <radialGradient id='yp' cx='34%' cy='30%' r='66%'>
      <stop offset='0%' stop-color='#ffb5da'/>
      <stop offset='100%' stop-color='#e85c9e'/>
    </radialGradient>
    <radialGradient id='yb' cx='34%' cy='30%' r='66%'>
      <stop offset='0%' stop-color='#9edaff'/>
      <stop offset='100%' stop-color='#3d96e0'/>
    </radialGradient>
  </defs>
  <rect x='14' y='52' width='36' height='50' rx='9' fill='url(#gl)' stroke='#7ab4d9' stroke-width='2'/>
  <rect x='21' y='44' width='22' height='9' rx='3' fill='#d9a36a' stroke='#9e6b38' stroke-width='1.8'/>
  <circle cx='24' cy='92' r='6.5' fill='#ff7eb6' stroke='#d44c88' stroke-width='1.4'/>
  <circle cx='38' cy='92' r='6.5' fill='#ffd23b' stroke='#cc9616' stroke-width='1.4'/>
  <circle cx='31' cy='81' r='6.5' fill='#9b7bff' stroke='#6a4ad4' stroke-width='1.4'/>
  <circle cx='23' cy='73' r='5' fill='#62cc5c' stroke='#35913a' stroke-width='1.3'/>
  <circle cx='40' cy='77' r='5.2' fill='#4fb3ff' stroke='#297ec2' stroke-width='1.3'/>
  <path d='M20 58 V94' stroke='#fff' stroke-width='2.6' stroke-linecap='round' opacity='.65'/>
  <g stroke-linejoin='round'>
    <path d='M64 66 L61 36 L66 26 L71 36 L70 66Z' fill='#ff6464' stroke='#c43737' stroke-width='1.6'/>
    <path d='M62.5 34 H69.5 L66 26Z' fill='#ffe6c4'/><circle cx='66' cy='27' r='1.3' fill='#c43737'/>
    <path d='M73 66 L73 30 L78 20 L83 30 L81 66Z' fill='#ffd23b' stroke='#c49014' stroke-width='1.6'/>
    <path d='M74.5 29 H81.5 L78 20Z' fill='#ffe6c4'/><circle cx='78' cy='21' r='1.3' fill='#c49014'/>
    <path d='M84 66 L87 34 L92 25 L96 35 L92 66Z' fill='#4fb3ff' stroke='#267bc4' stroke-width='1.6'/>
    <path d='M88.5 34 H95 L92 25Z' fill='#ffe6c4'/><circle cx='92' cy='26' r='1.3' fill='#267bc4'/>
    <path d='M93 66 L100 37 L105 38 L99 66Z' fill='#62cc5c' stroke='#2f8a36' stroke-width='1.5'/>
    <path d='M100 37 Q103 25 108 28 Q108 36 105 38Z' fill='#ff7eb6' stroke='#c94a85' stroke-width='1.4'/>
  </g>
  <path d='M60 64 H103 L99 102 H64Z' fill='#fff6e6' stroke='#cca06c' stroke-width='2' stroke-linejoin='round'/>
  <path d='M62 76 H101 M63 89 H100' stroke='#ff9ec8' stroke-width='3' opacity='.75'/>
  <path d='M110 66 L146 92' stroke='#d9a36a' stroke-width='3' stroke-linecap='round'/>
  <circle cx='110' cy='66' r='3.5' fill='#ffd23b' stroke='#bf8b14' stroke-width='1.3'/>
  <circle cx='126' cy='87' r='15.5' fill='url(#yp)' stroke='#c44380' stroke-width='2'/>
  <path d='M113 82 Q126 74 139 83 M112 91 Q126 84 140 92 M118 75 Q128 86 122 101' stroke='#c44380' stroke-width='1.5' fill='none' stroke-linecap='round' opacity='.75'/>
  <ellipse cx='121' cy='79' rx='4' ry='2.5' fill='#fff' opacity='.4' transform='rotate(-25 121 79)'/>
  <circle cx='156' cy='89' r='13' fill='url(#yb)' stroke='#2973b5' stroke-width='2'/>
  <path d='M145 85 Q156 79 167 86 M145 93 Q156 88 167 94' stroke='#2973b5' stroke-width='1.5' fill='none' stroke-linecap='round' opacity='.75'/>
  <ellipse cx='152' cy='83' rx='3.2' ry='2' fill='#fff' opacity='.45' transform='rotate(-20 152 83)'/>
  <circle cx='188' cy='90' r='12' fill='#c9a7ff' stroke='#7c57d4' stroke-width='2'/>
  <circle cx='188' cy='90' r='5.5' fill='#fff6ee' stroke='#7c57d4' stroke-width='1.6'/>
  <path d='M188 78 H203' stroke='#c9a7ff' stroke-width='3.5' stroke-linecap='round'/>
  <path d='M22 112 Q22 126 36 112 M192 112 Q192 126 178 112' fill='#9c6533' stroke='#6e421c' stroke-width='1.8' stroke-linejoin='round'/>
  <rect x='2' y='102' width='210' height='11' rx='4' fill='url(#wd)' stroke='#7d4d23' stroke-width='2'/>
  <path d='M8 105 H206' stroke='#f2c794' stroke-width='2' stroke-linecap='round' opacity='.7'/>
""")

pinboard = url(174, 128, """
  <defs>
    <linearGradient id='ck' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#efd09e'/>
      <stop offset='100%' stop-color='#d9ad74'/>
    </linearGradient>
    <linearGradient id='fr' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#c98c4e'/>
      <stop offset='100%' stop-color='#9e6530'/>
    </linearGradient>
  </defs>
  <rect x='6' y='6' width='164' height='118' rx='12' fill='rgba(95,55,25,.12)'/>
  <rect x='3' y='3' width='164' height='118' rx='11' fill='url(#fr)' stroke='#7a4a1e' stroke-width='2.4'/>
  <rect x='11' y='11' width='148' height='102' rx='6' fill='url(#ck)' stroke='#a6723e' stroke-width='1.8'/>
  <path d='M22 28 h2 M66 18 h2 M142 36 h2 M32 96 h2 M74 102 h2 M148 92 h2 M84 56 h2' stroke='#b8844c' stroke-width='2' stroke-linecap='round' opacity='.5'/>
  <g transform='rotate(-5 46 58)'>
    <rect x='22' y='26' width='50' height='58' rx='4' fill='rgba(90,55,25,.14)'/>
    <rect x='20' y='24' width='50' height='58' rx='4' fill='#fff' stroke='#e3d6c8' stroke-width='1.4'/>
    <rect x='25' y='29' width='40' height='42' rx='2' fill='#e6f6ff'/>
    <path d='M28 60 A16 16 0 0 1 62 60' stroke='#ff7eb6' stroke-width='3' fill='none'/>
    <path d='M31 60 A13 13 0 0 1 59 60' stroke='#ffd23b' stroke-width='3' fill='none'/>
    <path d='M34 60 A10 10 0 0 1 56 60' stroke='#4fb3ff' stroke-width='3' fill='none'/>
    <circle cx='55' cy='38' r='6.5' fill='#ffd23b' stroke='#e0a614' stroke-width='1.2'/>
    <path d='M25 62 Q37 54 49 61 Q57 57 65 62 V71 H25Z' fill='#62cc5c'/>
  </g>
  <g transform='rotate(4 118 48)'>
    <rect x='92' y='24' width='54' height='46' rx='4' fill='rgba(90,55,25,.14)'/>
    <rect x='90' y='22' width='54' height='46' rx='4' fill='#fff5f9' stroke='#f0cfe0' stroke-width='1.4'/>
    <path d='M117 56 C106 47 101 41 106 35 C110 31 115 33 117 37 C119 33 124 31 128 35 C133 41 128 47 117 56Z'
          fill='#ff6e96' stroke='#d44672' stroke-width='1.6' stroke-linejoin='round'/>
    <circle cx='110' cy='38' r='2.2' fill='#fff' opacity='.65'/>
    <rect x='106' y='18' width='22' height='7' rx='2' fill='#8ce6b8' stroke='#4eb884' stroke-width='1.2' opacity='.9'/>
  </g>
  <g transform='rotate(-3 116 92)'>
    <rect x='90' y='78' width='52' height='30' rx='4' fill='rgba(90,55,25,.14)'/>
    <rect x='88' y='76' width='52' height='30' rx='4' fill='#e6f5ff' stroke='#bddff5' stroke-width='1.4'/>
    <path d='M100 94 L114 82 L128 94 L114 100Z' fill='#9b7bff' stroke='#6a4ad4' stroke-width='1.5' stroke-linejoin='round'/>
    <path d='M114 82 V100' stroke='#c9b5ff' stroke-width='1.4'/>
  </g>
  <circle cx='44' cy='25' r='4.6' fill='#ff5e6c' stroke='#ba2e3c' stroke-width='1.4'/><circle cx='42.5' cy='23.5' r='1.4' fill='#fff' opacity='.8'/>
  <circle cx='118' cy='23' r='4.4' fill='#4fb3ff' stroke='#2478bf' stroke-width='1.4'/><circle cx='116.5' cy='21.5' r='1.3' fill='#fff' opacity='.8'/>
  <circle cx='114' cy='77' r='4.4' fill='#62cc5c' stroke='#328c36' stroke-width='1.4'/><circle cx='112.5' cy='75.5' r='1.3' fill='#fff' opacity='.8'/>
""")

cutmat = url(194, 74, """
  <defs>
    <linearGradient id='cm' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#67cc94'/>
      <stop offset='100%' stop-color='#48a673'/>
    </linearGradient>
  </defs>
  <rect x='5' y='6' width='186' height='64' rx='9' fill='rgba(105,65,25,.16)'/>
  <rect x='3' y='3' width='186' height='64' rx='9' fill='url(#cm)' stroke='#2e7d53' stroke-width='2.4'/>
  <rect x='11' y='11' width='170' height='48' rx='4' fill='none' stroke='#a8ecc4' stroke-width='1.3'/>
""" + ''.join(f"<path d='M{x} 11 V59' stroke='#a8ecc4' stroke-width='.75' opacity='.65'/>" for x in range(25, 178, 14))
  + ''.join(f"<path d='M11 {y} H181' stroke='#a8ecc4' stroke-width='.75' opacity='.65'/>" for y in (23, 35, 47))
  + ''.join(f"<path d='M{x} 7 V11 M{x} 59 V63' stroke='#d4fae3' stroke-width='1.1'/>" for x in range(18, 180, 14))
  + """
  <g transform='rotate(-12 36 52)'>
    <rect x='18' y='49' width='36' height='6' rx='2' fill='#ffd23b' stroke='#c48e14' stroke-width='1.3'/>
    <path d='M54 49 L62 52 L54 55Z' fill='#ffe6c4' stroke='#c48e14' stroke-width='1.2' stroke-linejoin='round'/>
    <circle cx='61' cy='52' r='1.2' fill='#3a2a35'/>
    <rect x='15' y='49' width='5' height='6' rx='1.5' fill='#ff8cc6' stroke='#c94c88' stroke-width='1.2'/>
  </g>
  <path d='M148 54 Q158 46 168 54 Q174 58 178 52' stroke='#ff7eb6' stroke-width='3' fill='none' stroke-linecap='round'/>
""")

craft_dots = url(72, 72, """
  <circle cx='18' cy='18' r='4.8' fill='#ffd1e4' opacity='.85'/>
  <circle cx='54' cy='54' r='4.2' fill='#d9f0ff' opacity='.8'/>
  <circle cx='54' cy='18' r='2.6' fill='#ffe6a8' opacity='.8'/>
  <circle cx='18' cy='54' r='2.6' fill='#e3d6ff' opacity='.8'/>
""")


# ---------- Kletterhalle ----------
climb_panels = url(180, 180, """
  <polygon points='0,0 95,0 60,90 0,70' fill='#cad8e8'/>
  <polygon points='95,0 180,0 180,82 60,90' fill='#bed0e4'/>
  <polygon points='0,70 60,90 105,180 0,180' fill='#b6c8de'/>
  <polygon points='60,90 180,82 180,180 105,180' fill='#c3d3e5'/>
  <path d='M0 70 L60 90 L95 0 M60 90 L180 82 M60 90 L105 180' stroke='#9eb4cf' stroke-width='1.6' fill='none' opacity='.75'/>
  <path d='M2 71 L59 91 M61 89 L179 81' stroke='#eef6ff' stroke-width='1.2' fill='none' opacity='.45'/>
""")

climb_holds = url(260, 260, ''.join(
    f"<g transform='translate({x} {y}) rotate({rot})' opacity='.72'>"
    f"<path d='M-11 4 Q-10 -8 2 -9 Q13 -7 11 4 Q5 12 -11 4Z' fill='rgba(45,55,75,.16)' transform='translate(2 3)'/>"
    f"<path d='M-11 4 Q-10 -8 2 -9 Q13 -7 11 4 Q5 12 -11 4Z' fill='{c}' stroke='{o}' stroke-width='1.8' stroke-linejoin='round'/>"
    f"<path d='M-6 -3 Q0 -6 6 -4' stroke='#fff' stroke-width='2' fill='none' stroke-linecap='round' opacity='.55'/>"
    f"<circle cx='0' cy='1' r='2' fill='{o}' opacity='.7'/>"
    f"</g>"
    for x, y, rot, c, o in [
        (34, 42, -12, '#ff7eb6', '#c94985'),
        (124, 26, 8, '#ffd23b', '#c49014'),
        (214, 62, 16, '#62cc5c', '#328c36'),
        (68, 128, 10, '#4fb3ff', '#2478bf'),
        (164, 118, -14, '#9b7bff', '#6746c9'),
        (228, 184, -8, '#ff9a2e', '#c46812'),
        (104, 212, 14, '#ff6464', '#bd3535'),
        (28, 216, -16, '#3fc7b4', '#228c7d'),
        (178, 232, 6, '#ff99cc', '#c95790'),
    ]
))

climb_rope = url(52, 300, """
  <rect x='14' y='2' width='24' height='14' rx='4' fill='#9bb0c9' stroke='#5e748f' stroke-width='1.8'/>
  <circle cx='20' cy='9' r='2' fill='#5e748f'/><circle cx='32' cy='9' r='2' fill='#5e748f'/>
  <rect x='21' y='13' width='10' height='16' rx='5' fill='none' stroke='#ff7eb6' stroke-width='3.4'/>
  <path d='M26 28 Q37 96 22 166 Q12 224 27 300' stroke='#b8721a' stroke-width='8.5' fill='none' stroke-linecap='round'/>
  <path d='M26 28 Q37 96 22 166 Q12 224 27 300' stroke='#f5b042' stroke-width='5.5' fill='none' stroke-linecap='round'/>
  <path d='M26 28 Q37 96 22 166 Q12 224 27 300' stroke='#fff4c8' stroke-width='2.2' stroke-dasharray='5 7' fill='none' stroke-linecap='round'/>
""")

climb_chalk = url(104, 88, f"""
  <defs>
    <linearGradient id='cb' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#ff9ec8'/>
      <stop offset='100%' stop-color='#e65c9a'/>
    </linearGradient>
  </defs>
  <ellipse cx='54' cy='78' rx='26' ry='6' fill='rgba(25,65,120,.24)'/>
  <circle cx='46' cy='16' r='5' fill='#fff' opacity='.65'/>
  <circle cx='58' cy='12' r='3.5' fill='#fff' opacity='.55'/>
  <circle cx='66' cy='18' r='2.5' fill='#fff' opacity='.5'/>
  <path d='M32 36 Q10 42 16 62 Q19 72 30 68' stroke='{INK}' stroke-width='3.5' fill='none' stroke-linecap='round'/>
  <path d='M30 30 H78 L72 74 Q54 80 36 74Z' fill='url(#cb)' stroke='#bd3c78' stroke-width='2.2' stroke-linejoin='round'/>
  <path d='M37 38 L39 68' stroke='#ffd1e6' stroke-width='3' stroke-linecap='round' opacity='.5'/>
  {star5(54, 54, 9, '#ffd23b', '#c78f14')}
  <ellipse cx='54' cy='30' rx='24' ry='7.5' fill='#fff' stroke='#d9689a' stroke-width='2.2'/>
  <ellipse cx='54' cy='30' rx='17' ry='4.5' fill='#edf4fa'/>
  <path d='M78 33 Q88 38 84 48' stroke='#ffd23b' stroke-width='2.4' fill='none' stroke-linecap='round'/>
  <circle cx='84' cy='48' r='3' fill='#ffd23b' stroke='#c48e14' stroke-width='1.2'/>
""")

climb_shoes = url(104, 68, """
  <ellipse cx='52' cy='58' rx='42' ry='6' fill='rgba(25,65,120,.22)'/>
  <g transform='rotate(-6 34 46)'>
    <path d='M12 48 Q12 36 26 35 L46 38 Q56 41 55 50 Q54 55 40 55 H16 Q11 54 12 48Z'
          fill='#3fc7b4' stroke='#218578' stroke-width='2' stroke-linejoin='round'/>
    <path d='M12 50 H54' stroke='#3a2a35' stroke-width='3' stroke-linecap='round'/>
    <path d='M27 36 L34 44 M35 37 L42 45' stroke='#ffd23b' stroke-width='2.8' stroke-linecap='round'/>
  </g>
  <g transform='rotate(8 72 44)'>
    <path d='M48 47 Q48 35 62 34 L82 37 Q92 40 91 49 Q90 54 76 54 H52 Q47 53 48 47Z'
          fill='#3fc7b4' stroke='#218578' stroke-width='2' stroke-linejoin='round'/>
    <path d='M48 49 H90' stroke='#3a2a35' stroke-width='3' stroke-linecap='round'/>
    <path d='M63 35 L70 43 M71 36 L78 44' stroke='#ffd23b' stroke-width='2.8' stroke-linecap='round'/>
  </g>
""")


# ---------- Wald ----------
forest_rays = url(420, 300, """
  <defs>
    <linearGradient id='r1' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#fffbe0' stop-opacity='.34'/>
      <stop offset='100%' stop-color='#fffbe0' stop-opacity='0'/>
    </linearGradient>
    <linearGradient id='r2' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#fff7cc' stop-opacity='.22'/>
      <stop offset='100%' stop-color='#fff7cc' stop-opacity='0'/>
    </linearGradient>
  </defs>
  <path d='M20 0 L82 0 L210 300 L115 300Z' fill='url(#r1)'/>
  <path d='M140 0 L195 0 L315 300 L235 300Z' fill='url(#r2)'/>
  <path d='M255 0 L312 0 L418 260 L345 300Z' fill='url(#r1)'/>
  <circle cx='106' cy='82' r='3' fill='#fffbe0' opacity='.65'/>
  <circle cx='164' cy='132' r='2.2' fill='#fffbe0' opacity='.55'/>
  <circle cx='248' cy='76' r='2.8' fill='#fffbe0' opacity='.6'/>
  <circle cx='316' cy='148' r='2.4' fill='#fffbe0' opacity='.5'/>
  <circle cx='88' cy='186' r='2' fill='#fffbe0' opacity='.5'/>
""")

forest_canopy = url(180, 110, """
  <path d='M42 0 C50 28 84 32 98 18 C110 42 146 44 162 24 C172 36 180 34 180 34 V0Z'
        fill='#3e9948' stroke='#2b7535' stroke-width='2' opacity='.82'/>
  <path d='M78 0 C88 20 116 24 132 10 C142 28 168 30 180 18 V0Z'
        fill='#5ec45e' stroke='#34853c' stroke-width='1.8' opacity='.9'/>
  <circle cx='106' cy='14' r='4' fill='#a4ed8a' opacity='.5'/>
  <circle cx='152' cy='16' r='5' fill='#a4ed8a' opacity='.45'/>
""")

forest_hills = url(480, 150, """
  <defs>
    <linearGradient id='h1' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#bce6b2'/>
      <stop offset='100%' stop-color='#98d490'/>
    </linearGradient>
    <linearGradient id='h2' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#95d18a'/>
      <stop offset='100%' stop-color='#76ba6c'/>
    </linearGradient>
    <linearGradient id='h3' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#7bc270'/>
      <stop offset='100%' stop-color='#5ea856'/>
    </linearGradient>
  </defs>
  <path d='M0 84 Q64 36 136 72 Q218 22 308 66 Q392 30 480 72 V150 H0Z' fill='url(#h1)'/>
  <path d='M52 54 L60 36 L68 54 M70 58 L77 43 L84 58 M208 46 L216 28 L224 46 M226 50 L233 34 L240 50 M384 52 L392 34 L400 52'
        fill='#a8dca0'/>
  <path d='M0 108 Q96 66 196 98 Q296 62 396 96 Q442 82 480 96 V150 H0Z' fill='url(#h2)'/>
  <path d='M0 128 Q120 104 240 124 Q360 102 480 124 V150 H0Z' fill='url(#h3)'/>
""")

forest_floor = url(480, 96, """
  <defs>
    <linearGradient id='ff' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#5cb552'/>
      <stop offset='100%' stop-color='#3d853c'/>
    </linearGradient>
    <linearGradient id='rk' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#b5bec7'/>
      <stop offset='100%' stop-color='#828b96'/>
    </linearGradient>
  </defs>
  <path d='M0 54 Q60 40 120 52 Q180 62 240 50 Q300 38 360 52 Q420 62 480 54 V96 H0Z' fill='url(#ff)'/>
  <path d='M0 56 Q60 42 120 54 Q180 64 240 52 Q300 40 360 54 Q420 64 480 56'
        stroke='#88db72' stroke-width='2.5' fill='none' opacity='.7'/>
  <g stroke='#2e7532' stroke-width='1.5' stroke-linecap='round' fill='#7ce06e'>
    <path d='M36 56 Q28 40 22 36 Q32 38 38 50 Q42 36 48 32 Q46 44 42 56Z'/>
    <path d='M282 54 Q274 38 268 34 Q278 36 284 48 Q288 34 294 30 Q292 42 288 54Z'/>
  </g>
  <g>
    <rect x='145' y='38' width='9' height='18' rx='4' fill='#fff6e6' stroke='#d4b894' stroke-width='1.6'/>
    <path d='M131 41 Q150 14 168 41 Q150 45 131 41Z' fill='#ff5e5e' stroke='#bf3434' stroke-width='2' stroke-linejoin='round'/>
    <circle cx='144' cy='31' r='3' fill='#fff'/><circle cx='155' cy='28' r='2.5' fill='#fff'/><circle cx='159' cy='36' r='2' fill='#fff'/>
    <rect x='172' y='47' width='6' height='11' rx='3' fill='#fff6e6' stroke='#d4b894' stroke-width='1.4'/>
    <path d='M163 49 Q175 34 187 49 Q175 52 163 49Z' fill='#ff7866' stroke='#bf3434' stroke-width='1.6' stroke-linejoin='round'/>
    <circle cx='173' cy='43' r='2' fill='#fff'/><circle cx='180' cy='45' r='1.5' fill='#fff'/>
  </g>
  <g>
    <ellipse cx='392' cy='58' rx='24' ry='11' fill='url(#rk)' stroke='#646d78' stroke-width='2'/>
    <path d='M376 53 Q386 48 398 51' stroke='#fff' stroke-width='2.2' fill='none' stroke-linecap='round' opacity='.5'/>
    <ellipse cx='406' cy='53' rx='7' ry='3' fill='#7ce06e' opacity='.85'/>
  </g>
  <g>
    <circle cx='92' cy='58' r='4.2' fill='#fff' stroke='#d4c8dc' stroke-width='1'/><circle cx='92' cy='58' r='1.7' fill='#ffd23b'/>
    <circle cx='226' cy='54' r='4' fill='#9ed4ff' stroke='#4d96d6' stroke-width='1'/><circle cx='226' cy='54' r='1.6' fill='#ffd23b'/>
    <circle cx='332' cy='56' r='4.2' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/><circle cx='332' cy='56' r='1.6' fill='#ffd23b'/>
    <circle cx='448' cy='60' r='3.8' fill='#fff' stroke='#d4c8dc' stroke-width='1'/><circle cx='448' cy='60' r='1.5' fill='#ffd23b'/>
  </g>
  <path d='M68 62 q4 -6 8 0 M112 64 q3 -5 6 0 M250 62 q4 -6 8 0 M356 64 q4 -6 8 0'
        stroke='#88e372' stroke-width='2.2' fill='none' stroke-linecap='round'/>
  <path d='M202 62 l7 -4 l2 7z M308 64 l8 -3 l-1 7z' fill='#ffad3b' stroke='#c47514' stroke-width='1' stroke-linejoin='round'/>
""")


# ---------- Garten & Häuschen ----------
garden_hills = url(480, 128, """
  <defs>
    <linearGradient id='gh1' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#d8ecc2'/>
      <stop offset='100%' stop-color='#b9d99f'/>
    </linearGradient>
    <linearGradient id='gh2' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#c3dfa8'/>
      <stop offset='100%' stop-color='#9cc586'/>
    </linearGradient>
    <linearGradient id='gh3' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#b4d898'/>
      <stop offset='100%' stop-color='#a9cf89'/>
    </linearGradient>
  </defs>
  <path d='M0 82 Q64 34 138 68 Q218 22 308 66 Q394 28 480 68 V128 H0Z' fill='url(#gh1)'/>
  <path d='M0 82 Q64 34 138 68 Q218 22 308 66 Q394 28 480 68' stroke='#e6fccf' stroke-width='2.5' fill='none' opacity='.75'/>
  <g>
    <rect x='84' y='52' width='4' height='12' rx='1.5' fill='#9c6b42'/>
    <circle cx='86' cy='46' r='10' fill='#7cd669' stroke='#53ab48' stroke-width='1.5'/>
    <circle cx='83' cy='43' r='3.5' fill='#a6ed92' opacity='.65'/>
    <rect x='234' y='44' width='4' height='12' rx='1.5' fill='#9c6b42'/>
    <circle cx='236' cy='38' r='9' fill='#ffb8d6' stroke='#de7aa6' stroke-width='1.4'/>
    <circle cx='233' cy='35' r='3' fill='#ffe0ee' opacity='.7'/>
    <rect x='378' y='46' width='4' height='12' rx='1.5' fill='#9c6b42'/>
    <circle cx='380' cy='40' r='10' fill='#7cd669' stroke='#53ab48' stroke-width='1.5'/>
    <circle cx='377' cy='37' r='3.5' fill='#a6ed92' opacity='.65'/>
  </g>
  <path d='M0 100 Q96 66 200 94 Q306 62 412 92 Q450 82 480 90 V128 H0Z' fill='url(#gh2)'/>
  <path d='M0 114 Q120 94 240 112 Q360 92 480 110 V128 H0Z' fill='url(#gh3)'/>
""")

sky_clouds = url(480, 150, """
  <g opacity='.92'>
    <path d='M42 58 H116 A16 16 0 0 0 114 28 A22 22 0 0 0 74 20 A18 18 0 0 0 42 36 A12 12 0 0 0 42 58Z' fill='#fff'/>
    <path d='M44 58 H114 Q118 52 110 51 H48 Q40 52 44 58Z' fill='#d6ecff'/>
    <path d='M310 46 H376 A14 14 0 0 0 374 22 A19 19 0 0 0 340 14 A15 15 0 0 0 310 28 A10 10 0 0 0 310 46Z' fill='#fff'/>
    <path d='M312 46 H374 Q377 41 370 40 H316 Q309 41 312 46Z' fill='#d6ecff'/>
    <path d='M188 86 H232 A10 10 0 0 0 230 70 A13 13 0 0 0 206 66 A10 10 0 0 0 188 74 A7 7 0 0 0 188 86Z' fill='#fff' opacity='.85'/>
  </g>
  <path d='M154 34 Q160 28 166 34 Q172 28 178 34 M412 62 Q417 57 422 62 Q427 57 432 62'
        stroke='#5e9ed4' stroke-width='2' fill='none' stroke-linecap='round' opacity='.6'/>
""")

meadow = url(220, 220, ''.join(
    f"<g transform='translate({x} {y})'>"
    f"<circle cx='0' cy='-3.4' r='2.5' fill='{c}'/><circle cx='3.2' cy='-1' r='2.5' fill='{c}'/>"
    f"<circle cx='2' cy='2.8' r='2.5' fill='{c}'/><circle cx='-2' cy='2.8' r='2.5' fill='{c}'/>"
    f"<circle cx='-3.2' cy='-1' r='2.5' fill='{c}'/>"
    f"<circle r='1.9' fill='#ffd23b'/></g>"
    for x, y, c in [
        (26, 34, '#fff'),
        (134, 62, '#ff9ec8'),
        (78, 152, '#fff'),
        (184, 182, '#ffe066'),
        (162, 118, '#c9b3ff'),
        (44, 102, '#b8e4ff'),
    ]
) + ''.join(
    f"<path d='M{x} {y} q2 -8 4 0 M{x + 5} {y + 1} q2 -6 4 -1' stroke='#66b54c' stroke-width='1.7' fill='none' stroke-linecap='round'/>"
    for x, y in [(96, 32), (16, 186), (144, 162), (196, 86), (68, 76), (118, 204)]
) + ''.join(
    f"<circle cx='{x}' cy='{y}' r='2.6' fill='#a4e07c' opacity='.75'/>"
    for x, y in [(54, 52), (176, 36), (112, 114), (28, 148), (190, 144)]
))


# ---------- Flughafen ----------
globe_sky = url(480, 260, """
  <g opacity='.9'>
    <path d='M26 78 H118 A18 18 0 0 0 116 44 A25 25 0 0 0 70 34 A20 20 0 0 0 26 52 A14 14 0 0 0 26 78Z' fill='#fff'/>
    <path d='M28 78 H116 Q120 71 112 70 H32 Q24 71 28 78Z' fill='#cfe8ff'/>
    <path d='M354 62 H446 A18 18 0 0 0 444 28 A24 24 0 0 0 398 18 A20 20 0 0 0 354 36 A14 14 0 0 0 354 62Z' fill='#fff'/>
    <path d='M356 62 H444 Q448 55 440 54 H360 Q352 55 356 62Z' fill='#cfe8ff'/>
    <path d='M206 112 H262 A12 12 0 0 0 260 92 A15 15 0 0 0 232 86 A12 12 0 0 0 206 96 A8 8 0 0 0 206 112Z' fill='#fff' opacity='.72'/>
  </g>
  <path d='M134 52 Q216 14 294 46 Q320 56 340 44' stroke='#fff' stroke-width='2.4' stroke-dasharray='6 6' fill='none' stroke-linecap='round' opacity='.75'/>
  <g transform='translate(342 42) rotate(-18)'>
    <path d='M-10 0 L8 -3 L12 0 L8 3 L-10 0Z' fill='#ff7eb6' stroke='#cc4c85' stroke-width='1.2' stroke-linejoin='round'/>
    <path d='M-2 -1 L4 -8 L6 -1 M-2 1 L4 8 L6 1' fill='#fff' stroke='#4d96d6' stroke-width='1' stroke-linejoin='round'/>
  </g>
""" + star4(174, 38, 4.5, '#fff', .8) + star4(456, 86, 4, '#ffd23b', .7))

airport_runway = url(360, 76, """
  <defs>
    <linearGradient id='rw' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#8590a6'/>
      <stop offset='100%' stop-color='#68738a'/>
    </linearGradient>
    <linearGradient id='gr' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#7ce06e'/>
      <stop offset='100%' stop-color='#4eb54a'/>
    </linearGradient>
  </defs>
  <rect x='0' y='14' width='360' height='12' fill='url(#gr)'/>
  <path d='M0 15 H360' stroke='#b2f29e' stroke-width='2'/>
  <rect x='0' y='24' width='360' height='52' fill='url(#rw)'/>
  <path d='M0 28 H360 M0 71 H360' stroke='#e6eef8' stroke-width='2' opacity='.7'/>
""" + ''.join(
    f"<rect x='{x}' y='47' width='32' height='5.5' rx='2.7' fill='#fff' opacity='.92'/>"
    for x in range(14, 360, 60)
) + ''.join(
    f"<circle cx='{x}' cy='24' r='6.5' fill='#ffe27a' opacity='.32'/>"
    f"<circle cx='{x}' cy='24' r='2.6' fill='#ffd23b' stroke='#c48e14' stroke-width='.9'/>"
    for x in range(18, 360, 45)
))

airport_tower = url(116, 134, """
  <defs>
    <linearGradient id='tw' x1='0' y1='0' x2='1' y2='0'>
      <stop offset='0%' stop-color='#fffdf6'/>
      <stop offset='100%' stop-color='#e6dfd0'/>
    </linearGradient>
    <linearGradient id='gl' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#9ee0ff'/>
      <stop offset='100%' stop-color='#4fa8e8'/>
    </linearGradient>
  </defs>
  <path d='M32 130 L38 56 H64 L70 130Z' fill='url(#tw)' stroke='#a69d8f' stroke-width='2' stroke-linejoin='round'/>
  <path d='M36 86 H66 M34 108 H68' stroke='#ff7eb6' stroke-width='3.5' opacity='.85'/>
  <path d='M26 56 L22 34 H80 L76 56Z' fill='url(#gl)' stroke='#2d76b5' stroke-width='2.2' stroke-linejoin='round'/>
  <path d='M32 37 L28 52 M42 37 L38 52' stroke='#fff' stroke-width='2.2' stroke-linecap='round' opacity='.6'/>
  <rect x='20' y='28' width='62' height='7' rx='3.5' fill='#ff7eb6' stroke='#c94a85' stroke-width='2'/>
  <path d='M51 28 V14' stroke='#8590a6' stroke-width='2.6' stroke-linecap='round'/>
  <circle cx='51' cy='12' r='4.2' fill='#ffd23b' stroke='#c48e14' stroke-width='1.5'/>
  <path d='M86 130 V74' stroke='#8590a6' stroke-width='2.6' stroke-linecap='round'/>
  <path d='M86 76 L112 80 L110 92 L86 90Z' fill='#ff6464' stroke='#bf3434' stroke-width='1.6' stroke-linejoin='round'/>
  <path d='M95 77.5 L94 90.5 M103 78.8 L102 91.2' stroke='#fff' stroke-width='3'/>
""")


# ---------- Hofladen ----------
def shop_garland(flip=False):
    """Blühende Ranke mit Erdbeeren und Gänseblümchen für die oberen Ecken im Hofladen."""
    tx = " transform='translate(170 0) scale(-1 1)'" if flip else ''
    return url(170, 128, f"""
      <g{tx}>
        <path d='M-4 14 Q48 18 82 54 Q112 86 154 74' stroke='#4ea346' stroke-width='3.5' fill='none' stroke-linecap='round'/>
        <path d='M22 18 Q12 48 28 74' stroke='#4ea346' stroke-width='2.6' fill='none' stroke-linecap='round'/>
        <ellipse cx='26' cy='20' rx='12' ry='6.5' fill='#6dd464' stroke='#358a38' stroke-width='1.6' transform='rotate(-18 26 20)'/>
        <ellipse cx='60' cy='34' rx='13' ry='6.5' fill='#6dd464' stroke='#358a38' stroke-width='1.6' transform='rotate(28 60 34)'/>
        <ellipse cx='96' cy='68' rx='12' ry='6' fill='#7ce06e' stroke='#358a38' stroke-width='1.6' transform='rotate(-22 96 68)'/>
        <ellipse cx='134' cy='76' rx='11' ry='5.5' fill='#6dd464' stroke='#358a38' stroke-width='1.6' transform='rotate(12 134 76)'/>
        <ellipse cx='20' cy='50' rx='10' ry='5.5' fill='#7ce06e' stroke='#358a38' stroke-width='1.6' transform='rotate(52 20 50)'/>
        <g transform='translate(74 56) rotate(10)'>
          <path d='M-9 -4 Q0 -10 9 -4 Q10 10 0 14 Q-10 10 -9 -4Z' fill='#ff5e74' stroke='#c43249' stroke-width='1.8'/>
          <path d='M-6 -5 L0 -10 L6 -5 L0 -3Z' fill='#62cc5c' stroke='#328c36' stroke-width='1.2' stroke-linejoin='round'/>
          <circle cx='-3' cy='2' r='1.1' fill='#ffe27a'/><circle cx='3' cy='3' r='1.1' fill='#ffe27a'/><circle cx='0' cy='7' r='1.1' fill='#ffe27a'/>
        </g>
        <g transform='translate(28 76)'>
          <circle cx='0' cy='-6' r='4.2' fill='#fff' stroke='#e0d4c8' stroke-width='1.1'/>
          <circle cx='5.7' cy='-2' r='4.2' fill='#fff' stroke='#e0d4c8' stroke-width='1.1'/>
          <circle cx='3.5' cy='4.8' r='4.2' fill='#fff' stroke='#e0d4c8' stroke-width='1.1'/>
          <circle cx='-3.5' cy='4.8' r='4.2' fill='#fff' stroke='#e0d4c8' stroke-width='1.1'/>
          <circle cx='-5.7' cy='-2' r='4.2' fill='#fff' stroke='#e0d4c8' stroke-width='1.1'/>
          <circle r='4' fill='#ffd23b' stroke='#cc9014' stroke-width='1.2'/>
        </g>
        <g transform='translate(116 74)'>
          <circle cx='0' cy='-5' r='3.6' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/>
          <circle cx='4.8' cy='-1.5' r='3.6' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/>
          <circle cx='3' cy='4' r='3.6' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/>
          <circle cx='-3' cy='4' r='3.6' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/>
          <circle cx='-4.8' cy='-1.5' r='3.6' fill='#ffb3d4' stroke='#d9689a' stroke-width='1'/>
          <circle r='3.2' fill='#ffd23b' stroke='#cc9014' stroke-width='1.1'/>
        </g>
        <circle cx='46' cy='24' r='4' fill='#ffd23b' stroke='#cc9014' stroke-width='1.2'/>
        <circle cx='152' cy='72' r='3.6' fill='#ff8cc6' stroke='#cc528a' stroke-width='1.2'/>
      </g>
    """)


shop_garland_l = shop_garland(False)
shop_garland_r = shop_garland(True)

shop_pattern = url(120, 120, """
  <path d='M30 24 L33 30 L30 36 L27 30Z M90 84 L93 90 L90 96 L87 90Z' fill='#f0d9b8' opacity='.5'/>
  <circle cx='90' cy='30' r='2.4' fill='#f2d5b0' opacity='.55'/>
  <circle cx='30' cy='90' r='2.4' fill='#f2d5b0' opacity='.55'/>
""")


# ---------- Hafen ----------
harbor_coast = url(480, 160, """
  <defs>
    <linearGradient id='cl' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0%' stop-color='#a6df96'/>
      <stop offset='100%' stop-color='#7ac470'/>
    </linearGradient>
    <radialGradient id='lh' cx='50%' cy='50%' r='50%'>
      <stop offset='0%' stop-color='#fff6b0' stop-opacity='.85'/>
      <stop offset='100%' stop-color='#ffd23b' stop-opacity='0'/>
    </radialGradient>
  </defs>
  <path d='M18 160 Q72 134 128 148 Q174 136 226 160Z' fill='#bde6c6' opacity='.85'/>
  <g transform='translate(148 122)'>
    <path d='M0 24 H24 L20 30 H4Z' fill='#ff9a2e' stroke='#bf6812' stroke-width='1.4' stroke-linejoin='round'/>
    <path d='M12 24 V6 L23 22 H12Z' fill='#fff' stroke='#a8bed4' stroke-width='1.2' stroke-linejoin='round'/>
    <path d='M10 24 V10 L2 22 H10Z' fill='#ffe2f0' stroke='#e08cb4' stroke-width='1.2' stroke-linejoin='round'/>
  </g>
  <path d='M308 160 Q346 116 404 114 Q452 112 480 126 V160Z' fill='url(#cl)' stroke='#5ca856' stroke-width='2'/>
  <path d='M304 160 Q338 146 376 150 Q426 146 480 156 V160Z' fill='#f5deb0'/>
  <circle cx='424' cy='52' r='36' fill='url(#lh)'/>
  <path d='M410 116 L415 58 H433 L438 116Z' fill='#fff' stroke='#c46464' stroke-width='2' stroke-linejoin='round'/>
  <path d='M413.5 74 H434.5 L435.8 87 H412.2Z M411.2 100 H436.8 L437.8 112 H410.2Z' fill='#ff6464'/>
  <rect x='411' y='54' width='26' height='5' rx='2.5' fill='#e05252' stroke='#a82e2e' stroke-width='1.5'/>
  <rect x='416' y='41' width='16' height='13' rx='2' fill='#fff6b0' stroke='#c98e1e' stroke-width='1.8'/>
  <path d='M413 42 Q424 24 435 42Z' fill='#ff5e5e' stroke='#b82e2e' stroke-width='1.8' stroke-linejoin='round'/>
  <circle cx='424' cy='28' r='2.6' fill='#ffd23b' stroke='#b88212' stroke-width='1.2'/>
  <rect x='420' y='96' width='8' height='12' rx='4' fill='#5a3622'/>
  <rect x='362' y='108' width='22' height='14' rx='2' fill='#fff7e6' stroke='#cca06c' stroke-width='1.6'/>
  <path d='M358 109 L373 96 L388 109Z' fill='#ff85a8' stroke='#c94a72' stroke-width='1.6' stroke-linejoin='round'/>
  <rect x='369' y='113' width='6' height='6' rx='1.2' fill='#7cc8ff'/>
""")

harbor_gulls = url(280, 90, """
  <path d='M28 40 Q38 28 48 40 Q58 28 68 40' stroke='#fff' stroke-width='3.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <path d='M28 40 Q38 28 48 40 Q58 28 68 40' stroke='#5e92c2' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <path d='M104 22 Q112 14 120 22 Q128 14 136 22' stroke='#fff' stroke-width='2.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <path d='M104 22 Q112 14 120 22 Q128 14 136 22' stroke='#5e92c2' stroke-width='1.3' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <path d='M206 54 Q213 47 220 54 Q227 47 234 54' stroke='#fff' stroke-width='2.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
  <path d='M206 54 Q213 47 220 54 Q227 47 234 54' stroke='#5e92c2' stroke-width='1.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/>
""")

harbor_sea = url(260, 120, """
  <path d='M16 26 Q34 20 52 26 M124 18 Q144 12 164 18 M208 32 Q226 26 244 32'
        stroke='#fff' stroke-width='2.6' fill='none' stroke-linecap='round' opacity='.32'/>
  <path d='M62 56 Q86 50 110 56 M174 64 Q198 58 222 64 M10 88 Q36 82 62 88 M136 96 Q164 90 192 96'
        stroke='#9be6ff' stroke-width='2.4' fill='none' stroke-linecap='round' opacity='.28'/>
""" + star4(88, 28, 4.5, '#fff9cc', .55) + star4(194, 46, 3.8, '#fff', .45) + star4(42, 74, 3.5, '#fff9cc', .45))


# ---------- Kleiderschrank ----------
boutique = url(200, 260, """
  <defs>
    <linearGradient id='ct' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#ffbddb'/>
      <stop offset='100%' stop-color='#ff87bd'/>
    </linearGradient>
    <radialGradient id='rg' cx='50%' cy='40%' r='60%'>
      <stop offset='0%' stop-color='#fff2f8'/>
      <stop offset='100%' stop-color='#ffc4df'/>
    </radialGradient>
  </defs>
  <ellipse cx='100' cy='240' rx='88' ry='18' fill='rgba(200,100,150,.14)'/>
  <ellipse cx='100' cy='237' rx='84' ry='17' fill='#ffb8d9' stroke='#e379aa' stroke-width='2'/>
  <ellipse cx='100' cy='235' rx='70' ry='13' fill='url(#rg)' stroke='#f09bc2' stroke-width='1.8' stroke-dasharray='5 4'/>
  <ellipse cx='100' cy='235' rx='46' ry='7.5' fill='#fff8fb' opacity='.75'/>
  <path d='M0 0 H56 Q44 46 18 76 Q10 92 0 104Z' fill='url(#ct)' stroke='#d9689a' stroke-width='2' stroke-linejoin='round'/>
  <path d='M16 0 Q14 38 6 64 M34 0 Q30 34 14 62' stroke='#e677a8' stroke-width='1.5' fill='none' opacity='.6'/>
  <path d='M200 0 H144 Q156 46 182 76 Q190 92 200 104Z' fill='url(#ct)' stroke='#d9689a' stroke-width='2' stroke-linejoin='round'/>
  <path d='M184 0 Q186 38 194 64 M166 0 Q170 34 186 62' stroke='#e677a8' stroke-width='1.5' fill='none' opacity='.6'/>
  <path d='M2 64 Q14 60 22 68' stroke='#ffd23b' stroke-width='4' fill='none' stroke-linecap='round'/>
  <circle cx='18' cy='66' r='4' fill='#ffd23b' stroke='#c78f14' stroke-width='1.3'/>
  <path d='M198 64 Q186 60 178 68' stroke='#ffd23b' stroke-width='4' fill='none' stroke-linecap='round'/>
  <circle cx='182' cy='66' r='4' fill='#ffd23b' stroke='#c78f14' stroke-width='1.3'/>
  <path d='M42 12 Q100 32 158 12' stroke='#e6b873' stroke-width='1.8' fill='none' stroke-linecap='round'/>
""" + ''.join(
    f"<circle cx='{x}' cy='{y}' r='7' fill='#fff3a8' opacity='.35'/>"
    f"<circle cx='{x}' cy='{y}' r='3.3' fill='#fffbe0' stroke='#e0a826' stroke-width='1'/>"
    for x, y in [(56, 17), (78, 22), (100, 24), (122, 22), (144, 17)]
) + star5(22, 126, 7, '#ffd23b', '#d49a1a', .85)
  + star5(178, 134, 6, '#ffd23b', '#d49a1a', .85)
  + star4(174, 96, 5, '#ff9ec8', .85)
  + star4(28, 174, 4.5, '#c9a7ff', .8))


# ---------- Wimpel-Paletten ----------
ballet_bunting = bunting([
    ('#ff9ec8', '#d9669a', '#ffe6f2'),
    ('#ffe066', '#d19d1a', '#fffbe0'),
    ('#cdb3ff', '#8b68d9', '#f2ebff'),
    ('#fff7fb', '#e0adc4', '#ffffff'),
])
craft_bunting = bunting([
    ('#ff7eb6', '#cc4a85', '#ffd6e8'),
    ('#5cc0ff', '#2b7fc4', '#dcf2ff'),
    ('#ffd23b', '#c79014', '#fff5cc'),
    ('#6ed668', '#339138', '#d8fad4'),
    ('#a688ff', '#6c4cd4', '#ece4ff'),
])

css = f'''/* Gezeichnete Hintergrund-Dekorationen – erzeugt mit tools/make-scenes.py, bitte nicht von Hand ändern */

/* Wiederverwendete Deko-Ebenen als CSS-Variablen (hält die Datei kompakt) */
:root {{
  --sc-lantern: {dojo_lantern};
  --sc-lamp: {wall_lamp};
  --sc-bunt-craft: {craft_bunting};
  --sc-pinboard: {pinboard};
  --sc-craft-dots: {craft_dots};
  --sc-rope: {climb_rope};
  --sc-hills: {garden_hills};
  --sc-clouds: {sky_clouds};
  --sc-meadow: {meadow};
  --sc-coast: {harbor_coast};
  --sc-gulls: {harbor_gulls};
}}

/* Dojo: Schriftrolle, Laternen, Bonsai auf Regal, Tatami-Matten */
.dojo-wall {{ background:
  var(--sc-lantern) 20% 0 / auto 29% no-repeat,
  var(--sc-lantern) 80% 0 / auto 29% no-repeat,
  {dojo_scroll} 5% 18% / auto 68% no-repeat,
  {dojo_bonsai_shelf} 96% 96% / auto 40% no-repeat,
  linear-gradient(180deg, rgba(138, 90, 46, .22), transparent 14px),
  linear-gradient(#c9995f 0 5px, transparent 5px) 0 0 / 130px 100px,
  linear-gradient(90deg, #c9995f 0 5px, transparent 5px) 0 0 / 130px 100px,
  radial-gradient(ellipse at 22% 14%, #fffbf0, #faeed7 72%, #f2e1c2); opacity: 1; }}
.dojo-floor {{ background:
  linear-gradient(180deg, rgba(110, 74, 34, .18), transparent 22%),
  {dojo_tatami} 0 0 / 260px auto repeat, #d8d49a; border-top-color: #7d582e; }}

/* Ballettstudio: Wimpel, Wandlampen, Spitzenschuhe */
.studio-wall {{ background:
  {ballet_bunting} 0 0 / 280px auto repeat-x,
  var(--sc-lamp) 1.2% 40% / 7.5% auto no-repeat,
  var(--sc-lamp) 98.8% 40% / 7.5% auto no-repeat,
  {stars_pink} 0 0 / 220px 220px repeat,
  linear-gradient(90deg, #ffd6e6 0 2px, transparent 2px) 0 0 / 90px 100%,
  linear-gradient(180deg, #fff5f9, #ffe6f0); }}
.studio-floor {{ background:
  {pointe} 96% 74% / auto 54% no-repeat,
  linear-gradient(180deg, rgba(255, 255, 255, .42), rgba(255, 255, 255, .08) 38%, transparent 65%),
  repeating-linear-gradient(90deg, #f5d3a6 0 110px, #e3b57d 110px 114px); }}

/* Singbühne: Lichterkette, Mond, Sterne, Rampenlicht */
.stage {{ background:
  {stage_lights} 0 24px / 290px auto repeat-x,
  {stage_moon} 16% 16% / auto 17% no-repeat,
  {night_stars} 0 0 / 300px 210px repeat,
  radial-gradient(ellipse at 50% 28%, #63449c, #3b2766 56%, #24163e 92%); }}
.stage-floor {{ background:
  {footlights} 0 0 / 220px 44px repeat-x,
  radial-gradient(ellipse 60% 70% at 50% 10%, rgba(255, 240, 180, .28), transparent 72%),
  repeating-linear-gradient(90deg, #cf8e4e 0 120px, #b27438 120px 124px); }}

/* Bastelstube: Wimpel, Regal, Pinnwand, Schneidematte */
.craft-wall {{ background:
  var(--sc-bunt-craft) 0 0 / 260px auto repeat-x,
  {craft_shelf} 2.5% 96% / auto 44% no-repeat,
  var(--sc-pinboard) 97.5% 26% / auto 46% no-repeat,
  var(--sc-craft-dots) 0 0 / 72px 72px repeat,
  linear-gradient(180deg, #fff6f9, #ffeaf2); }}
.craft-table {{ background:
  {cutmat} 50% 42% / auto 74% no-repeat,
  linear-gradient(180deg, rgba(255, 255, 255, .22), transparent 22%),
  repeating-linear-gradient(90deg, rgba(168, 112, 62, .08) 0 120px, rgba(168, 112, 62, .16) 120px 124px),
  linear-gradient(#f2c88e, #dfa868); }}
/* Beim Basteln selbst und auf schmalen Bildschirmen nur Wimpel – Regal und Pinnwand würden verdecken */
.craft.round .craft-wall {{ background:
  var(--sc-bunt-craft) 0 0 / 260px auto repeat-x,
  var(--sc-craft-dots) 0 0 / 72px 72px repeat,
  linear-gradient(180deg, #fff6f9, #ffeaf2); }}
.craft.round .craft-table {{ background:
  linear-gradient(180deg, rgba(255, 255, 255, .2), transparent 22%),
  linear-gradient(#f2c88e, #dfa868); }}
@media (orientation: portrait), (max-width: 760px) {{
  .craft-wall {{ background:
    var(--sc-bunt-craft) 0 0 / 220px auto repeat-x,
    var(--sc-pinboard) 96% 14% / auto 17% no-repeat,
    var(--sc-craft-dots) 0 0 / 72px 72px repeat,
    linear-gradient(180deg, #fff6f9, #ffeaf2); }}
  .craft.round .craft-wall {{ background:
    var(--sc-bunt-craft) 0 0 / 220px auto repeat-x,
    var(--sc-craft-dots) 0 0 / 72px 72px repeat,
    linear-gradient(180deg, #fff6f9, #ffeaf2); }}
  .craft-table {{ background: linear-gradient(#f2c88e, #dfa868); }}
}}

/* Kletterhalle: bunte Griffe, Seile, Wandpaneele, Kreidebeutel, Kletterschuhe */
.climb > .climb-wall {{ background:
  var(--sc-rope) 6.5% 0 / auto 100% no-repeat,
  var(--sc-rope) 93.5% 0 / auto 100% no-repeat,
  {climb_holds} 0 0 / 260px 260px repeat,
  {climb_panels} 0 0 / 180px 180px repeat,
  #b8c7d9; }}
.climb-floor {{ background:
  {climb_chalk} 3.5% 50% / auto 92% no-repeat,
  {climb_shoes} 96.5% 65% / auto 76% no-repeat,
  linear-gradient(180deg, rgba(255, 255, 255, .26), transparent 28%),
  repeating-linear-gradient(90deg, #4f96de 0 90px, #3c7ec2 90px 94px); }}

/* Wald: Sonnenstrahlen, Blätterdach, Hügelkette, Waldboden */
.forest {{ background:
  {forest_canopy} 100% 0 / auto 22% no-repeat,
  {forest_rays} 48% 0 / 100% 72% no-repeat,
  {forest_hills} 0 60% / 100% 34% no-repeat,
  linear-gradient(180deg, #d4f2cc 0%, #9cd994 52%, #6ab864 82%, #529c4e 100%); }}
.forest-bg {{ background: {forest_floor} 0 100% / 480px 18% repeat-x; }}

/* Garten und Häuschen: Wolkenhimmel, Obsthügel und Blumenwiese */
.garden-top {{ background:
  var(--sc-hills) 0 100% / 100% 58% no-repeat,
  var(--sc-clouds) 50% 6% / min(960px, 100%) auto no-repeat,
  linear-gradient(180deg, #8fd3ff, #d4f1ff 68%, #eefaff); }}
.garden, .garden .beds {{ background:
  var(--sc-meadow) 0 0 / 220px 220px repeat,
  linear-gradient(180deg, var(--grass), #98c281); }}
.house-scene {{ background:
  var(--sc-hills) 0 calc(45% + 1px) / 100% 22% no-repeat,
  var(--sc-meadow) 0 100% / 220px 220px repeat,
  linear-gradient(#8fd3ff, #e4f6ff 55%, var(--grass) 55%); }}
.house-scene .map-sky {{ background:
  var(--sc-hills) 0 100% / 100% 38% no-repeat,
  var(--sc-clouds) 50% 8% / min(960px, 100%) auto no-repeat,
  linear-gradient(180deg, #8fd3ff, #d4f1ff 72%, #eefaff); }}

/* Flughafen: Wolkenhimmel, Flugspur, Kontrollturm und Landebahn */
.globe-bg {{ background:
  {globe_sky} 50% 6% / min(1040px, 100%) auto no-repeat; }}
.globe.round {{ background:
  {airport_tower} 2% 99% / auto 25% no-repeat,
  {airport_runway} 0 100% / 360px 11.5% repeat-x,
  radial-gradient(ellipse at 50% 115%, #9ad6ff, #cfeaff 52%, #ebf7ff); }}

/* Hofladen: warme Streifentapete und Blütenranken in den oberen Ecken */
.shop {{ background:
  {shop_garland_l} 0 44px / min(180px, 24vw) auto no-repeat,
  {shop_garland_r} 100% 44px / min(180px, 24vw) auto no-repeat,
  {shop_pattern} 0 0 / 120px 120px repeat,
  repeating-linear-gradient(90deg, #fff8eb 0 60px, #fff1dc 60px 120px);
  background-attachment: local; }}

/* Hafen: Küste mit Leuchtturm, Möwen und glitzerndes Meer */
.harbor .sea-bg {{ background:
  var(--sc-coast) 100% 44.7% / auto 24% no-repeat,
  var(--sc-gulls) 28% 14% / min(340px, 42vw) auto no-repeat,
  radial-gradient(circle at 90% 12%, rgba(255, 246, 180, .55), transparent 36%),
  linear-gradient(180deg, #9ad9ff, #d8f2ff 54%, #eef9ff); }}
.harbor .sea-water {{ background:
  {harbor_sea} 0 0 / 260px 120px repeat,
  radial-gradient(ellipse 35% 40% at 88% 8%, rgba(255, 246, 178, .35), transparent 70%),
  linear-gradient(180deg, #5cc4f2, #389ce0 58%, #267dc2); }}
@media (orientation: portrait), (max-width: 560px) {{
  .harbor .sea-bg {{ background:
    var(--sc-coast) 100% 63.4% / auto 18% no-repeat,
    var(--sc-gulls) 32% 16% / min(280px, 50vw) auto no-repeat,
    radial-gradient(circle at 90% 10%, rgba(255, 246, 180, .55), transparent 36%),
    linear-gradient(180deg, #9ad9ff, #d8f2ff 68%, #eef9ff); }}
}}

/* Kleiderschrank: Laufsteg mit Samtvorhängen, Lichterkette und Teppich */
.w-preview {{ background:
  {boutique} 50% 100% / 100% auto no-repeat,
  radial-gradient(ellipse at 50% 82%, #ffe3f0, #fff7fb 70%); }}
.w-tile {{ background-image: linear-gradient(#fff, #fdf7ff); }}
.w-tile.sel {{ background-image: linear-gradient(#fcf8ff, #ece1ff); }}
'''

with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(css)
print('geschrieben:', OUT, len(css), 'Zeichen')
