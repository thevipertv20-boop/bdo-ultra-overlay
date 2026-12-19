// THE VIPERTV – BDO Ultra Edition · WebGL-2.0-Animationsengine (Phase 2)
// Zeichenfläche 1080×1920, Spielfläche bleibt vollständig transparent.
// Jeder Effekt: an/aus, Stärke, Tempo, Testaktion. Stärke 0 (oder Ruhebild) = exakt das Standbild.
(() => {
'use strict';
const EFFECTS = {
  clouds:      { de: 'Wolken (2 Schichten)', tests: { rush: 'Wolkenzug' } },
  moonlight:   { de: 'Mondschein', tests: { beams: 'Mondstrahlen' } },
  sun:         { de: 'Sonne', tests: { flare: 'Sonnenstrahlen' } },
  mist:        { de: 'Nebel', tests: { wave: 'Nebelwelle' } },
  waterfalls:  { de: 'Wasserfälle (3)', tests: { flood: 'Hochwasser' } },
  water:       { de: 'Wasserwellen', tests: { wind: 'Windböe' } },
  reflections: { de: 'Spiegelungen', tests: { glitter: 'Glitzern' } },
  ships:       { de: 'Schiffe (4) – Fahrt & Segel', tests: { fullspeed: 'Volle Fahrt', reset: 'Auf Position' } },
  flags:       { de: 'Flaggen (3)', tests: { gust: 'Windstoß' } },
  blossoms:    { de: 'Kirschblüten & Blätter', tests: { storm: 'Blütensturm' } },
  windows:     { de: 'Fenster', tests: { flicker: 'Lichter flackern' } },
  torches:     { de: 'Fackeln', tests: { flare: 'Auflodern' } },
  sparks:      { de: 'Funken', tests: { burst: 'Funkenregen' } },
  particles:   { de: 'Partikel (Glut, Mondstaub, Glühwürmchen)', tests: { swarm: 'Partikelschwarm' } },
  // Phase 3 – Musa
  musaHead:      { group: 'Musa', de: 'Kopf (Skelett, starr – keine Gesichtsverzerrung)', tests: { look: 'Kopf drehen', nod: 'Nicken' } },
  musaEyes:      { group: 'Musa', de: 'Auge & Blickrichtung', tests: { scan: 'Blick schweifen' } },
  musaBlink:     { group: 'Musa', de: 'Blinzeln', tests: { blink: 'Blinzeln', double: 'Doppelt' } },
  musaHair:      { group: 'Musa', de: 'Haare (Wind)', tests: { gust: 'Windstoß' } },
  musaBreath:    { group: 'Musa', de: 'Atmung', tests: { deep: 'Tief einatmen' } },
  musaShoulders: { group: 'Musa', de: 'Schultern', tests: { lift: 'Schultern heben' } },
  musaHand:      { group: 'Musa', de: 'Hand & Arm', tests: { grip: 'Griff festigen' } },
  katana:        { group: 'Musa', de: 'Katana-Bewegung', tests: { swing: 'Klinge anheben' } },
  musaRibbons:   { group: 'Musa', de: 'Stoffbänder (Wind)', tests: { gust: 'Windstoß' } },
  musaArmor:     { group: 'Musa', de: 'Rüstung (Glanz, folgt Atmung)', tests: { glint: 'Glanzlicht' } },
  katanaRunes:   { group: 'Katana', de: 'Wandernde Runen', tests: { surge: 'Runen aufleuchten' } },
  katanaLightning:{ group: 'Katana', de: 'Rote Blitze', tests: { strike: 'Blitzschlag' } },
  katanaGlint:   { group: 'Katana', de: 'Lichtreflexionen', tests: { sweep: 'Reflex' } },
  katanaCharge:  { group: 'Katana', de: 'Magische Energieaufladung', tests: { charge: 'Aufladen' } },
  // Phase 4 – Pferd
  horseHead:     { group: 'Pferd', de: 'Kopf & Hals', tests: { raise: 'Kopf heben' } },
  horseEars:     { group: 'Pferd', de: 'Ohren', tests: { twitch: 'Ohren zucken' } },
  horseMane:     { group: 'Pferd', de: 'Mähne (Wind)', tests: { gust: 'Windstoß' } },
  horseTail:     { group: 'Pferd', de: 'Schweif', tests: { swish: 'Schweif schlagen' } },
  horseBreath:   { group: 'Pferd', de: 'Atmung', tests: { snort: 'Schnauben' } },
  horseLegs:     { group: 'Pferd', de: 'Beine (dezent)', tests: { hoof: 'Huf heben' } },
  horseVapor:    { group: 'Pferd', de: 'Sichtbarer Atem', tests: { puff: 'Atemwolke' } },
  // Phase 4 – Schwarzgeist
  spiritHover:   { group: 'Schwarzgeist', de: 'Schweben', tests: { rise: 'Aufsteigen' } },
  spiritBlink:   { group: 'Schwarzgeist', de: 'Blinzeln', tests: { blink: 'Blinzeln' } },
  spiritGaze:    { group: 'Schwarzgeist', de: 'Blickbewegung', tests: { look: 'Umsehen' } },
  spiritMouth:   { group: 'Schwarzgeist', de: 'Mund & Zähne', tests: { open: 'Mund öffnen' } },
  spiritLaugh:   { group: 'Schwarzgeist', de: 'Lachen', tests: { laugh: 'Lachen' } },
  spiritSmoke:   { group: 'Schwarzgeist', de: 'Schwarzer Rauch', tests: { burst: 'Rauchstoß' } },
  spiritLightning:{ group: 'Schwarzgeist', de: 'Rote Blitze', tests: { strike: 'Blitzschlag' } },
  spiritDischarge:{ group: 'Schwarzgeist', de: 'Magische Energieentladung', tests: { discharge: 'Entladung' } },
  // Phase 5 – Drachen (beide unabhängig: eigene Zufallszeiten, eigene Testknöpfe)
  dragonHead:    { group: 'Drachen', de: 'Köpfe (Rig, unabhängig)', tests: { left: 'Links: Kopf heben', right: 'Rechts: Kopf heben' } },
  dragonEyes:    { group: 'Drachen', de: 'Augen (Glühen & Blinzeln)', tests: { flare: 'Augen glühen' } },
  dragonJaw:     { group: 'Drachen', de: 'Maul / Unterkiefer', tests: { left: 'Links brüllen', right: 'Rechts brüllen' } },
  dragonFire:    { group: 'Drachen', de: 'Feueratem', tests: { left: 'Links Feuer', right: 'Rechts Feuer' } },
  dragonGold:    { group: 'Drachen', de: 'Goldreflexionen', tests: { sweep: 'Goldreflex' } },
  // Phase 5 – Krone, Edelsteine, Namensplatte
  crownShine:    { group: 'Königlich', de: 'Krone: Goldglanz', tests: { gleam: 'Glanz' } },
  gemSparkle:    { group: 'Königlich', de: 'Edelsteine: Lichtbrechung & Funkeln', tests: { sparkle: 'Funkeln' } },
  nameSheen:     { group: 'Königlich', de: 'Namensplatte & Schrift: metallischer 3D-Lichtdurchlauf', tests: { sweep: 'Lichtdurchlauf' } },
  // Phase 5 – Rahmen
  frameEnergy:   { group: 'Rahmen', de: 'Umlaufende rote Energie', tests: { surge: 'Energiestoß' } },
  frameLightning:{ group: 'Rahmen', de: 'Rahmenblitze', tests: { strike: 'Blitze' } },
  frameSparks:   { group: 'Rahmen', de: 'Rahmenfunken', tests: { burst: 'Funkenregen' } },
  // Phase 5 – Spezialanimation
  royalCharge:   { group: 'Spezial', de: 'Königliche Energieaufladung mit Entladung', tests: { charge: 'Aufladen & Entladen' } },
};
const QUALITY = {
  low:   { fps: 30, mesh: 10, particles: 0.4, oct: 2, maxParticles: 1400 },   // maxParticles: Obergrenze aller Partikelpuffer (Phase 5)
  high:  { fps: 60, mesh: 6,  particles: 1.0, oct: 3, maxParticles: 1500 },
  ultra: { fps: 60, mesh: 4,  particles: 1.7, oct: 4, maxParticles: 2600 },
};
const defaultState = () => ({ quality: 'high', rest: false, effects: Object.fromEntries(Object.keys(EFFECTS).map((k) => [k, { on: true, strength: 1, speed: 1 }])) });

// ---------------------------------------------------------------- GLSL
const NOISE = `
float h12(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(h12(i),h12(i+vec2(1,0)),u.x), mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<OCT;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.3); a*=0.5; } return s; }
`;
const VS = (mode) => `#version 300 es
precision highp float;
#define MODE ${mode}
#define OCT 3
layout(location=0) in vec2 aUV;
uniform vec2 uRes; uniform vec4 uRect;
uniform float uT, uS, uB, uWind;
uniform sampler2D uAux;
uniform vec2 uOff, uPivot; uniform float uRot; uniform vec4 uP;
uniform sampler2D uFlow; uniform mat3 uPartM, uHov; uniform vec4 uHB, uHL, uHP1, uHP2, uHP3;
vec2 rot2(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c*v.x - s*v.y, s*v.x + c*v.y); }
uniform mat3 uBone[5]; uniform vec4 uHead, uArm, uRig, uSh1, uSh2; uniform vec2 uLift, uAttach; uniform int uForce, uWindL;
out vec2 vUV; out float vShade;
${NOISE}
void main(){
  vec2 p = uRect.xy + aUV*uRect.zw;
  vShade = 0.0;
#if MODE == 1   // Schiff: Segel blähen sich (Mesh-Deformation), Rumpf schaukelt
  float w = textureLod(uAux, aUV, 0.0).r;
  float billow = (0.55 + 0.45*sin(uT*0.7 + uP.x)) * (1.0 + 0.6*max(0.0,-uWind));
  float flutter = sin(uT*3.1 + aUV.y*9.0 + uP.x)*0.35 + (vnoise(vec2(aUV.y*4.0, uT*1.3)) - 0.5)*0.6;
  float k = uS*(1.0 + uB*0.8);
  p += vec2(-w*(billow*2.4 + flutter*1.2), w*0.45*sin(uT*2.3 + aUV.x*6.0)) * k;
  vShade = w*(flutter*0.07 - billow*0.035)*k;
  vec2 q = p - uPivot; float c = cos(uRot), s = sin(uRot);
  p = uPivot + vec2(c*q.x - s*q.y, s*q.x + c*q.y) + uOff;
#elif MODE == 2 // Flagge: Tuchwelle läuft nach unten, Stange bleibt fest
  float w = textureLod(uAux, aUV, 0.0).r;
  float ph = clamp((p.y - uP.x)/(uP.y - uP.x), 0.0, 1.0);
  float arg = ph*7.0 - uT*2.4 + uP.z;
  float wave = sin(arg)*(0.6 + 0.4*sin(uT*0.37 + uP.z)) + (vnoise(vec2(ph*3.0, uT*0.9 + uP.z)) - 0.5);
  float amp = 7.0*w*uS*(1.0 + 0.8*max(0.0,-uWind))*(1.0 + uB*1.6);
  p += vec2(-amp*(0.45 + 0.6*wave), -abs(amp)*0.1*(0.5 + 0.5*cos(arg)));
  vShade = cos(arg)*w*0.2*uS;
#elif MODE == 3 // Blüten/Blätter: kohärentes Wiegen im Wind + Flattern
  float w = textureLod(uAux, aUV, 0.0).r;
  float n1 = vnoise(p*0.015 + vec2(uT*0.35, uT*0.21)) - 0.5;
  float n2 = vnoise(p*0.07 + vec2(uT*1.4, 3.0)) - 0.5;
  float n3 = vnoise(p*0.015 + vec2(5.0, uT*0.3)) - 0.5;
  p += vec2(n1*2.0 + n2*0.7 + uWind*0.9, n3*1.2) * uP.x * w * uS * (1.0 + uB*2.2);
  vShade = n2*0.12*w*uS;
#elif MODE == 4 // Musa: lineares Blend-Skinning (Wurzel, Brust, Kopf, Arm, Katana) + Wind auf Haare/Stoffbänder
  vec2 r = p; float wH, wA, wR;
  if (uForce == 1) { wH = 1.0; wA = 0.0; wR = 0.0; }
  else if (uForce >= 2) { wH = 0.0; wA = 1.0; wR = 0.0; }
  else {
    vec2 q = (r - uHead.xy)/uHead.zw; float de = (length(q) - 1.0)*min(uHead.z, uHead.w);
    wH = 1.0 - smoothstep(0.0, uRig.z, de);                       // Kopf: innen starr, nur am Hals weicher Übergang
    vec2 ab = uArm.zw - uArm.xy; float h = clamp(dot(r - uArm.xy, ab)/dot(ab, ab), 0.0, 1.0);
    float da = length(r - uArm.xy - ab*h) - uRig.x;
    wA = (1.0 - smoothstep(0.0, uRig.y, da))*(1.0 - wH);
    wR = smoothstep(uRig.w - 80.0, uRig.w, r.y)*max(0.0, 1.0 - wH - wA);
  }
  float wC = max(0.0, 1.0 - wH - wA - wR);
  float wS = max(exp(-pow(length(r - uSh1.xy)/uSh1.z, 2.0)), exp(-pow(length(r - uSh2.xy)/uSh2.z, 2.0)));
  vec3 P3 = vec3(r, 1.0);
  mat3 MA = uForce == 3 ? uBone[4] : uBone[3];
  p = wC*((uBone[1]*P3).xy + uLift*wS) + wH*(uBone[2]*P3).xy + wA*(MA*P3).xy + wR*r;
  if (uWindL == 1) {          // Haare: Welle läuft von den Wurzeln zu den Spitzen, Böen schieben
    vec2 dv = r - uHead.xy; float d = length(dv);
    float w = smoothstep(uHead.z*0.85, uHead.z*2.4, d);
    vec2 dir = dv/max(d, 1.0), perp = vec2(-dir.y, dir.x);
    float ph = d*0.028 - uT*1.9;
    float wave = sin(ph)*0.6 + (vnoise(vec2(d*0.02 - uT*0.9, atan(dv.y, dv.x)*3.0)) - 0.5)*1.2;
    float amp = 3.2*uS*(1.0 + max(0.0, -uWind)*0.6 + uB*2.0);
    p += (perp*wave + vec2((uWind + 0.55)*1.6, -0.3*abs(uWind + 0.55)))*w*amp;
    vShade = cos(ph)*w*0.10*uS;
  } else if (uWindL == 2) {   // Stoffbänder: Welle vom Ansatz zum freien Ende
    vec2 dv = r - uAttach; float d = length(dv);
    float w = smoothstep(20.0, 460.0, d);
    float ph = d*0.022 - uT*2.3;
    float wave = sin(ph)*0.7 + (vnoise(vec2(d*0.015 - uT*1.1, r.y*0.01)) - 0.5);
    float amp = 4.5*uS*(1.0 + max(0.0, -uWind)*0.6 + uB*2.0);
    p += vec2((uWind + 0.55)*1.2 + sin(ph*0.5 + 1.0)*0.3, wave)*w*amp;
    vShade = cos(ph)*w*0.14*uS;
  }
#elif MODE == 5 // Schwarzgeist: Teil-Transformation (Blinzeln, Blick, Kiefer) und Schweben (Verschiebung, Neigung, Stauchung)
  p = (uHov*(uPartM*vec3(p, 1.0))).xy;
#elif MODE == 6 // Pferd: Rig über Teilmasken (Kopf/Hals, Ohren, Schweif, Vorder-/Hinterbeine, Bauch, Mähne)
  vec4 w = textureLod(uAux, aUV, 0.0); vec3 w2 = textureLod(uFlow, aUV, 0.0).rgb; vec2 r = p;
  p += w.r*(rot2(r - uHP1.xy, uHB.x) + uHP1.xy - r);
  p += w2.g*(rot2(r - uHP1.zw, uHB.y) + uHP1.zw - r);
  vec2 dt0 = r - uHP2.xy; float dl = length(dt0);
  p += w.g*(rot2(dt0, uHB.z*sin(uHB.w - dl*0.05)*smoothstep(0.0, 70.0, dl)) - dt0);
  p += w.b*(rot2(r - uHP2.zw, uHL.x) + uHP2.zw - r) + vec2(0.0, -uHL.y*w.b*smoothstep(uHP2.w + 30.0, uHP2.w + 62.0, r.y));
  p += w.a*(rot2(r - uHP3.xy, uHL.z) + uHP3.xy - r);
  p += vec2(0.0, uHL.w*w2.b*1.3) + vec2(0.0, -uHL.w*0.3*(1.0 - w.b - w.a));
  float ph = r.y*0.18 - uT*3.2;
  p += vec2(((uWind + 0.55)*1.4 + sin(ph)*0.5)*w2.r*uS*(1.0 + uB*2.0), 0.0);
  vShade = cos(ph)*w2.r*0.12*uS;
#elif MODE == 7 // Drache: Rig über Teilmasken – Unterkiefer um das Kiefergelenk, dann Kopf (mit Kiefer) um das Halsgelenk
  vec2 w = textureLod(uAux, aUV, 0.0).rg;
  vec2 r = p + w.g*(rot2(p - uHP1.zw, uHB.y) + uHP1.zw - p);
  p = r + w.r*(rot2(r - uHP1.xy, uHB.x) + uHP1.xy - r);
#endif
  vUV = aUV;
  gl_Position = vec4(p.x/uRes.x*2.0 - 1.0, 1.0 - p.y/uRes.y*2.0, 0.0, 1.0);
}`;
const FS = (fx, oct) => `#version 300 es
precision highp float;
#define OCT ${oct}
in vec2 vUV; in float vShade;
uniform sampler2D uTex, uAux, uFlow;
uniform vec4 uRect, uGame, uP; uniform vec2 uRes;
uniform vec4 uQ, uK, uKt, uKB; uniform sampler2D uLid; uniform vec4 uArc[3];
uniform float uT, uS, uB, uAlpha, uT2, uS2, uB2, uWind;
out vec4 o;
${NOISE}
float edgeFade(vec2 px, float d){ return smoothstep(0.0,d,px.x)*smoothstep(0.0,d,uRect.z-px.x)*smoothstep(0.0,d,px.y)*smoothstep(0.0,d,uRect.w-px.y); }
vec4 unpm(vec4 c){ return vec4(c.rgb/max(c.a,1e-4), c.a); }
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  if (fc.x >= uGame.x && fc.x < uGame.x+uGame.z && fc.y >= uGame.y && fc.y < uGame.y+uGame.w) discard;  // Spielfläche bleibt leer
  vec2 px = vUV*uRect.zw;           // Texturpixel
  vec2 P = uRect.xy + px;           // Leinwandpixel
  vec4 st = texture(uTex, vUV);     // Standbild (vormultipliziert)
  vec4 c = st;
  float on = clamp(uS*4.0, 0.0, 1.0);
#if defined(FX_STATIC)
  c = st;
#elif defined(FX_MESH)
  c = st; c.rgb *= 1.0 + vShade;
#elif defined(FX_FLOW)   // Wasserfall: Strähnen fließen nach unten (Zwei-Phasen-Flowmap auf der Helligkeit), Farbe & Form bleiben; Gischt am Fuß
  vec4 ax = texture(uAux, vUV);
  float sp = 1.0 + uB*1.4;
  float ph = uT*sp/0.9 + vnoise(px*vec2(0.06,0.012))*0.4;
  float f1 = fract(ph), f2 = fract(ph + 0.5), w1 = 1.0 - abs(2.0*f1 - 1.0);
  vec2 o1 = vec2(0.0, -f1*36.0)/uRect.zw, o2 = vec2(0.0, -f2*36.0)/uRect.zw;
  vec3 m = texture(uFlow, vUV + o1).rgb*w1 + texture(uFlow, vUV + o2).rgb*(1.0 - w1);
  vec3 s0 = texture(uFlow, vUV).rgb;
  float lm = dot(m, vec3(0.3,0.59,0.11)), ls = dot(s0, vec3(0.3,0.59,0.11));
  float ratio = mix(1.0, clamp((lm + 0.05)/(ls + 0.05), 0.75, 1.35), smoothstep(0.5, 0.9, ax.g)); // nur auf deckendem Wasser
  float streak = 0.88 + 0.24*fbm(vec2(px.x*0.3, px.y*0.022 - uT*1.9*sp)) ; // fallende Strähnen (senkrecht gestreckt)
  float k = mix(1.0, ratio*streak*(0.9 + 0.1*ls), clamp(uS, 0.0, 1.5));
  vec4 an = vec4(min(st.rgb*k, vec3(st.a)), st.a);
  float foam = smoothstep(0.6, 0.85, vUV.y)*smoothstep(1.0, 0.88, vUV.y)*ax.g*fbm(vec2(px.x*0.09, px.y*0.05 - uT*2.2*sp));
  an.rgb += vec3(0.92,0.95,1.0)*foam*0.18*(1.0 + uB)*uS*st.a;
  c = an;
#elif defined(FX_WATER)  // Wellen: Verschiebung nimmt nach vorn zu, Form bleibt; wandernde Lichtkämme
  vec4 ax = texture(uAux, vUV); float depth = ax.g;
  float amp = (0.45 + 1.15*depth)*uS*(1.0 + uB*0.8);
  vec2 d = vec2(sin(px.y*0.55 + uT*1.7 + sin(px.x*0.03)*2.0)*0.5 + (vnoise(px*vec2(0.04,0.18) + vec2(uT*0.6,0.0)) - 0.5)*1.4,
                sin(px.x*0.05 - uT*1.2)*0.35) * amp;
  vec4 m = unpm(texture(uTex, vUV + d/uRect.zw));
  c = vec4(m.rgb*st.a, st.a);
  float g = pow(vnoise(vec2(px.x*0.09 - uT*0.8, px.y*0.45 + uT*0.25)), 9.0)*ax.r*uS*(0.5 + depth)*(1.0 + uB);
  c.rgb += vec3(0.95,0.88,0.75)*g*0.55*st.a;
#elif defined(FX_REFLECT) // Sonnenspiegelung: waagerechtes Zittern + wanderndes Glitzern (Mittelwert = Original)
  float dx = (sin(px.y*0.42 - uT*3.2)*1.4 + (vnoise(vec2(px.y*0.3, uT*1.5)) - 0.5)*2.5)*(0.4 + vUV.y)*uS*(1.0 + uB);
  vec4 m = texture(uTex, vUV + vec2(dx, 0.0)/uRect.zw);
  float gl = mix(1.0, 0.55 + 0.9*vnoise(vec2(px.x*0.2, px.y*0.6 - uT*2.4)), clamp(uS,0.0,1.0))*(1.0 + uB*0.7);
  c = m*gl;
#elif defined(FX_CLOUD)  // Wolken/Nebel: Strömung (Flowmap, zwei Phasen) + Domain-Warp + feine Schwaden
  float dep = uP.x;
  float n0 = vnoise(px*0.008)*0.6;
  float per = mix(26.0, 14.0, dep) / (1.0 + uB*2.5);
  float ph = uT/per + n0;
  float f1 = fract(ph), f2 = fract(ph + 0.5), w1 = 1.0 - abs(2.0*f1 - 1.0);
  vec2 dir = normalize(vec2(-1.0, uP.y));
  float Lp = mix(34.0, 52.0, dep);
  vec2 wp = (vec2(vnoise(px*0.018 + uT*0.05), vnoise(px*0.018 + vec2(7.0, uT*0.05))) - 0.5)*12.0;
  vec2 o1 = (dir*(f1 - 0.5)*Lp + wp)*uS, o2 = (dir*(f2 - 0.5)*Lp + wp)*uS;
  vec4 m = texture(uTex, vUV - o1/uRect.zw)*w1 + texture(uTex, vUV - o2/uRect.zw)*(1.0 - w1);
  float env = max(st.r, max(st.g, st.b));
  float wisp = fbm(px*0.011 + vec2(uT*0.035*(1.0 + dep), uT*0.01*uP.y)) - 0.45;
  m.rgb += vec3(0.78,0.84,0.95)*max(0.0, wisp)*env*0.9*uS;
  c = mix(st, m*edgeFade(px, 24.0), on);
#elif defined(FX_HALO)   // Mondschein: Halo dreht langsam, Mondstrahlen kreisen
  vec2 cd = P - uP.xy; float ang = sin(uT*0.05)*0.10;
  vec2 q = vec2(cos(ang)*cd.x + sin(ang)*cd.y, -sin(ang)*cd.x + cos(ang)*cd.y) + uP.xy;
  vec4 m = texture(uTex, (q - uRect.xy)/uRect.zw) * (1.0 + 0.07*sin(uT*0.45)*uS);
  float r = length(cd), a = atan(cd.y, cd.x), R = uP.z;
  float beams = pow(vnoise(vec2(a*6.0 + uT*0.05, uT*0.07)), 3.0) * smoothstep(R*0.97, R*1.12, r) * exp(-(r - R)/(R*0.9));
  m.rgb += vec3(0.55,0.66,0.88)*beams*0.26*uS*(1.0 + uB*2.2)*edgeFade(px, 40.0);
  c = mix(st, m, on);
#elif defined(FX_SUN)    // Sonne: Hitzeflimmern im Kern, kreisende Strahlen, Puls
  vec2 cd = P - uP.xy; float r = length(cd), a = atan(cd.y, cd.x);
  vec2 wv = (vec2(vnoise(P*0.08 + uT*1.3), vnoise(P*0.08 + vec2(3.0, uT*1.3))) - 0.5)*1.3*smoothstep(70.0, 12.0, r)*uS;
  vec4 m = texture(uTex, vUV + wv/uRect.zw)*(1.0 + 0.04*sin(uT*0.8)*uS);
  float rays = pow(max(0.0, sin(a*9.0 + uT*0.15)*0.5 + 0.5), 6.0)*0.6 + pow(vnoise(vec2(a*5.0 + uT*0.08, uT*0.1)), 4.0)*0.8;
  float fall = smoothstep(0.0, 14.0, r)*exp(-r/42.0)*edgeFade(px, 30.0);
  m.rgb += vec3(1.0,0.8,0.5)*rays*fall*0.38*uS*(1.0 + uB*2.0);
  c = mix(st, m, on);
#elif defined(FX_MUSA)    // Musa-Ebenen: Schattierung aus der Wind-Welle; Rüstung: wandernder Glanz auf Metall
  c = st; c.rgb *= 1.0 + vShade;
  if (uP.x > 0.5) {
    float m = texture(uAux, vUV).r;
    float s = dot(P, normalize(vec2(1.0, 0.45)));
    float pos = mix(430.0, 1300.0, fract(uT2));
    float band = exp(-pow((s - pos)/24.0, 2.0)) + 0.35*exp(-pow((s - pos + 60.0)/10.0, 2.0));
    c.rgb += vec3(1.0,0.9,0.72)*band*m*0.6*uS2*(1.0 + uB2*1.2)*st.a;
  }
#elif defined(FX_EYE)     // Auge: Iris wandert im Augapfel (Blick), Oberlid schließt von oben (Blinzeln)
  vec2 e = (P - uQ.xy)/uQ.zw;
  float inside = 1.0 - smoothstep(0.7, 1.05, length(e));
  vec4 ey = texture(uTex, vUV - uP.xy*inside/uRect.zw);
  ey = mix(st, vec4(unpm(ey).rgb*st.a, st.a), inside);
  float lidY = mix(uQ.y - uQ.w*1.9, uQ.y + uQ.w*1.7, uP.z) - 1.6*e.x*e.x;
  float cover = (1.0 - smoothstep(lidY - 0.7, lidY + 0.7, P.y))*step(0.001, uP.z);
  vec4 lid = texture(uLid, vUV);
  c = mix(ey, lid, cover);
#elif defined(FX_KATANA)  // Katana: wandernde Runen, rote Blitze, Lichtreflexe, Energieaufladung (Licht additiv, Alpha bleibt)
  vec2 A = uQ.xy, Bq = uQ.zw; vec2 dd = Bq - A; float Lb = length(dd); vec2 nn = dd/Lb;
  vec2 rp = P - A; float u = dot(rp, nn)/Lb; float hw = uP.x; float v = (rp.x*nn.y - rp.y*nn.x)/hw;
  float blade = texture(uAux, vUV).r;
  float along = smoothstep(0.0, 0.035, u)*(1.0 - smoothstep(0.95, 1.0, u));
  float ch = uKt.w;
  vec3 add = vec3(0.0);
  // Runen: Glyphen aus 3–4 Strichen auf einem 3×3-Raster, wandern Richtung Spitze
  float sR = u*Lb - uKt.x*36.0; float cell = floor(sR/15.0);
  vec2 f = vec2(fract(sR/15.0), v*0.9 + 0.5);
  vec2 g = (f - vec2(0.18, 0.12))/vec2(0.64, 0.76);
  float glyph = 0.0;
  if (h12(vec2(cell, 3.7)) > 0.22 && all(greaterThan(g, vec2(-0.2))) && all(lessThan(g, vec2(1.2)))) {
    for (int k = 0; k < 4; k++) {
      float hk = h12(vec2(cell, float(k)*7.1));
      if (k == 3 && hk < 0.5) break;
      vec2 a0 = vec2(floor(h12(vec2(cell, float(k)*3.3 + 1.0))*3.0), floor(h12(vec2(cell, float(k)*5.9 + 2.0))*3.0))*0.5;
      vec2 a1 = vec2(floor(h12(vec2(cell, float(k)*2.7 + 4.0))*3.0), floor(h12(vec2(cell, float(k)*6.1 + 5.0))*3.0))*0.5;
      if (distance(a0, a1) < 0.1) a1 = vec2(1.0) - a0;
      vec2 pa = g - a0, ba = a1 - a0; float hh = clamp(dot(pa, ba)/dot(ba, ba), 0.0, 1.0);
      float dl = length((pa - ba*hh)*vec2(15.0*0.64, hw/0.9*0.76));
      glyph = max(glyph, 1.0 - smoothstep(0.55, 1.25, dl));
    }
  }
  float rEnv = 0.55 + 0.45*sin(uKt.x*1.1 + cell*1.7);
  float runeI = min(1.3, glyph*blade*along*(0.5*rEnv + 0.5)*uK.x*(1.0 + 0.8*uKB.x + 0.9*ch));
  add += vec3(1.0,0.16,0.05)*runeI*0.85 + vec3(1.0,0.55,0.35)*max(0.0, runeI - 0.8)*0.5;
  // rote Blitze: zwei zuckende Bahnen entlang der Klinge, auch über die Kante hinaus
  for (int k = 0; k < 2; k++) {
    float seed = floor(uKt.y*14.0) + float(k)*31.0;
    float off = (vnoise(vec2(u*9.0, seed)) - 0.5)*2.6 + (vnoise(vec2(u*33.0, seed + 5.0)) - 0.5)*0.8;
    float dist = abs(v - off)*hw;
    float seg = step(h12(vec2(seed, floor(u*6.0))), 0.78);
    add += (vec3(1.0,0.82,0.8)*exp(-dist*dist/0.9) + vec3(1.0,0.07,0.04)*exp(-dist/4.5)*0.75)*seg*uKB.y*along;
  }
  // Lichtreflexe: Glanzband läuft über die Klinge, funkelnde Punkte
  float gp = fract(uKt.z)*1.8 - 0.4;
  float band = exp(-pow((u - gp)*Lb/16.0, 2.0))*(0.7 + 0.3*vnoise(vec2(v*3.0, u*20.0)));
  float star = step(0.992, h12(floor(P/3.0) + floor(uKt.z*9.0)))*blade;
  add += vec3(1.0,0.97,0.92)*(band*0.85*blade + star*0.6)*uK.z*(1.0 + uKB.z*1.5)*along;
  // Energieaufladung: rote Aura, Klinge glüht
  float aura = exp(-max(0.0, abs(v) - 0.5)*hw/7.0)*along*ch*uK.w;
  add += vec3(1.0,0.1,0.05)*aura*0.7*(0.85 + 0.15*sin(uKt.y*25.0));
  c = st;
  c.rgb = mix(c.rgb, c.rgb*vec3(1.35,0.75,0.72) + vec3(0.12,0.0,0.0)*c.a, clamp(ch*blade*uK.w*0.7, 0.0, 1.0));
  c.rgb += add;
#elif defined(FX_SPIRIT)   // Schwarzgeist-Teil: Helligkeit (Augen glühen bei Aufladung)
  c = st*uP.x;
#elif defined(FX_SMOKE)    // schwarzer Rauch: steigt auf (Domain-Warp-fbm), umhüllt den Körper, vorn nur am Fuß
  float e = length((P - uQ.xy)/uQ.zw);
  vec2 q = P*0.016 + vec2(0.0, uT*0.42);
  vec2 wq = vec2(fbm(q + vec2(uT*0.05, 0.0)), fbm(q + vec2(5.2, 1.3)));
  float n = fbm(q*1.3 + wq*1.6);
  float dens;
  if (uP.x > 0.5) dens = smoothstep(uQ.y + 55.0, uQ.y + 110.0, P.y)*(1.0 - smoothstep(1.0, 1.55, e));
  else dens = smoothstep(0.8, 1.0, e)*(1.0 - smoothstep(1.05, 1.7 + uB*0.5, e))*(0.35 + 0.65*smoothstep(uQ.y - 40.0, uQ.y + 110.0, P.y))
            + (1.0 - smoothstep(0.0, 1.0, abs(P.x - uQ.x)/90.0))*smoothstep(uQ.y - uQ.w*1.9, uQ.y - uQ.w*1.0, P.y)*(1.0 - smoothstep(0.98, 1.05, e))*0.55;
  float a = smoothstep(0.42, 0.78, n)*dens*0.8*min(uS, 1.5)*(1.0 + uB*0.8)*edgeFade(px, 30.0);
  c = vec4(vec3(0.035, 0.02, 0.045)*a, a);
#elif defined(FX_SPFX)     // rote Blitzbögen vom Körper, Entladungsring, glühendes Stirnsymbol
  vec3 add = vec3(0.0);
  for (int k = 0; k < 3; k++) {
    vec4 A = uArc[k]; if (A.z <= 0.001) continue;
    vec2 dir = vec2(cos(A.x), sin(A.x)), st0 = uQ.xy + dir*uQ.zw*0.93;
    vec2 d = P - st0; float s = dot(d, dir), t = dir.x*d.y - dir.y*d.x;
    float off = (vnoise(vec2(s*0.07, A.w)) - 0.5)*22.0*clamp(s/A.y, 0.0, 1.0) + (vnoise(vec2(s*0.3, A.w + 3.0)) - 0.5)*5.0;
    float dist = abs(t - off), along = smoothstep(-2.0, 4.0, s)*(1.0 - smoothstep(A.y*0.7, A.y, s));
    add += (vec3(1.0, 0.85, 0.85)*exp(-dist*dist/1.1) + vec3(1.0, 0.06, 0.04)*exp(-dist/5.5)*0.8)*along*A.z;
  }
  vec2 dc = P - uQ.xy; float rr = length(dc/vec2(1.0, 1.05));
  add += vec3(1.0, 0.15, 0.08)*exp(-pow((rr - uKB.x)/7.0, 2.0))*uKB.y*0.8*smoothstep(uQ.z*0.92, uQ.z*1.05, rr)*(0.7 + 0.3*vnoise(vec2(atan(dc.y, dc.x)*6.0, uT*4.0))); // Druckwelle ab dem Körperrand nach außen, nie über das Gesicht
  add += vec3(1.0, 0.2, 0.12)*exp(-max(0.0, rr - uQ.z*0.95)/18.0)*uKB.y*0.35*smoothstep(uQ.z*0.75, uQ.z*1.0, rr);
  vec2 sd = P - uK.xy; float dia = (abs(sd.x) + abs(sd.y))/1.0;
  add += (vec3(1.0, 0.95, 0.95)*exp(-pow((dia - 19.0)/2.2, 2.0)) + vec3(1.0, 0.1, 0.06)*exp(-abs(dia - 19.0)/9.0)*0.8)*uKB.z;
  c = vec4(add*edgeFade(px, 20.0), 0.0);
#elif defined(FX_CRAWL)    // Bodenblitze: kriechende Pulse + Zucken (kleine Verschiebung)
  vec2 j = (vec2(vnoise(P*0.05 + uT*2.0), vnoise(P*0.05 + vec2(7.0, uT*2.0))) - 0.5)*1.6*min(uS, 1.5);
  vec4 m = texture(uTex, vUV + j/uRect.zw);
  float pulse = 0.55 + 0.9*smoothstep(0.35, 0.75, vnoise(P*0.03 + vec2(-uT*1.8, uT*0.7)));
  float flick = 0.85 + 0.3*vnoise(vec2(uT*11.0, P.x*0.01));
  c = mix(st, m*pulse*flick*(1.0 + uB*0.8), clamp(uS*4.0, 0.0, 1.0));
#elif defined(FX_DRAGON)    // Drache: Auge glüht und blinzelt (Lid aus den Schuppen darüber), Goldreflexe wandern über die Schuppen, Aufladung
  vec4 ax = texture(uAux, vUV); float eye = ax.b, gold = ax.a;
  vec2 e = px - uQ.xy; float R = uQ.z, lid = uQ.w;
  float cov = eye*(1.0 - smoothstep(-R + 2.2*R*lid - 1.0, -R + 2.2*R*lid + 1.0, e.y))*step(0.01, lid);
  c = mix(st, texture(uTex, vUV + vec2(0.0, -(2.0*R + 3.0))/uRect.zw), cov);
  float lumc = dot(unpm(st).rgb, vec3(0.2126, 0.7152, 0.0722));
  float bpos = mix(-80.0, uRect.z*0.85 + uRect.w*0.53 + 80.0, uK.z);
  float band = exp(-pow((dot(px, vec2(0.85, 0.53)) - bpos)/18.0, 2.0)) + 0.4*exp(-pow((dot(px, vec2(0.85, 0.53)) - bpos + 45.0)/7.0, 2.0));
  vec3 add = vec3(1.0, 0.9, 0.64)*band*gold*(0.3 + lumc)*1.3*uK.y + vec3(1.0, 0.8, 0.4)*gold*0.07*uK.y*(vnoise(px*0.14 + vec2(uT*1.2, 0.0)) - 0.35);
  add += vec3(1.0, 0.4, 0.1)*gold*0.35*uK.w;
  add += vec3(1.0, 0.16, 0.05)*eye*(1.0 - cov)*uK.x;
  c.rgb += add*c.a + vec3(1.0, 0.12, 0.04)*exp(-dot(e, e)/(R*R*5.0))*uK.x*0.55*(1.0 - lid);
#elif defined(FX_FIRE)     // Feueratem: Flammenstrahl aus dem Maul, steigt durch Auftrieb nach oben (prozedural, additiv)
  float I = uQ.w; if (I <= 0.001) discard;
  float m = uQ.z; vec2 M0 = uQ.xy; float best = 1e9, bs = 0.0;
  vec2 pa = M0;
  for (int k = 1; k <= 24; k++) { float s1 = float(k)/24.0;     // Abstand zur Flammenachse (Polylinie, exakt je Segment)
    vec2 pb = M0 + vec2(-m*(58.0*s1 - 14.0*s1*s1), 20.0*s1 - 205.0*s1*s1)*uK.y;
    vec2 ab = pb - pa; float h = clamp(dot(P - pa, ab)/dot(ab, ab), 0.0, 1.0);
    float d = length(P - pa - ab*h); if (d < best) { best = d; bs = (float(k) - 1.0 + h)/24.0; } pa = pb; }
  float wdt = (6.0 + 40.0*bs)*(0.8 + 0.4*vnoise(vec2(bs*8.0 - uK.x*6.0, 1.0)));
  float n = fbm(vec2(P.x*0.055 + m*uK.x*1.6, P.y*0.055 + uK.x*5.0));
  float body = smoothstep(wdt*1.3, wdt*0.15, best + (n - 0.5)*wdt*0.9);
  float reach = 1.0 - smoothstep(0.45, 1.0, bs/(0.2 + 0.8*min(1.0, I*1.3)));
  float heat = body*reach*(0.55 + 1.0*n)*(1.0 - 0.45*bs);
  float core = smoothstep(wdt*0.55, 0.0, best)*(1.0 - bs)*reach;
  vec3 col = mix(vec3(0.85, 0.1, 0.02), vec3(1.0, 0.55, 0.08), smoothstep(0.2, 0.8, heat));
  vec3 Lf = col*heat*1.8 + vec3(1.0, 0.92, 0.7)*core*1.1 + vec3(1.0, 0.35, 0.08)*exp(-length(P - M0)/16.0)*1.0;
  c = vec4(Lf*I*edgeFade(px, 12.0), 0.0);
#elif defined(FX_ROYAL)    // Krone/Namensplatte (Goldglanz), Edelsteine (Lichtbrechung, Funkeln, Stern), Schrift (metallischer 3D-Lichtdurchlauf)
  vec3 cu = unpm(st).rgb; float lumc = dot(cu, vec3(0.2126, 0.7152, 0.0722)); vec3 add = vec3(0.0), free = vec3(0.0);
  float S = clamp(uS, 0.0, 1.5), chg = uK.x, fl = uK.y;
  if (uP.x < 0.5) {
    float gold = smoothstep(0.06, 0.28, cu.r - cu.b)*smoothstep(0.3, 0.75, lumc);
    float diag = P.x*0.82 + P.y*0.57, d0 = uRect.x*0.82 + uRect.y*0.57, d1 = d0 + uRect.z*0.82 + uRect.w*0.57;
    float pos = mix(d0 - 70.0, d1 + 70.0, fract(uT*0.11*(1.0 + 2.5*uB) + uQ.w));   // Glanzband läuft über die eigene Ebene
    float band = exp(-pow((diag - pos)/26.0, 2.0)) + 0.45*exp(-pow((diag - pos + 60.0)/9.0, 2.0));
    add += vec3(1.0, 0.9, 0.62)*band*gold*(0.35 + lumc)*1.15*S + vec3(1.0, 0.75, 0.35)*gold*0.07*S*(vnoise(P*0.09 + vec2(uT*0.8, 0.0)) - 0.35);
    add += vec3(1.0, 0.42, 0.12)*gold*(0.45*chg + 0.8*fl);
  } else if (uP.x < 1.5) {
    float gem = smoothstep(0.12, 0.35, cu.r - max(cu.g, cu.b));
    float an = uT*1.3; vec2 off = vec2(cos(an), sin(an))*1.6*min(S, 1.0)/uRect.zw;
    vec3 refr = vec3(unpm(texture(uTex, vUV + off)).r, cu.g, unpm(texture(uTex, vUV - off)).b);
    float facet = vnoise(P*0.22 + vec2(uT*0.9, -uT*0.6));
    c = mix(c, vec4(refr*(0.85 + 0.45*facet)*st.a, st.a), gem*min(S, 1.0));
    float cell = h12(floor(P/3.0) + floor(uT*4.0 + h12(floor(P/3.0))*7.0));
    add += vec3(1.0, 0.92, 0.9)*gem*lumc*lumc*step(0.965 - 0.03*uB, cell)*1.6*S + vec3(1.0, 0.18, 0.1)*gem*(0.6*chg + 1.2*fl);
    if (uP.w > 0.5) { vec2 d = P - uP.yz; float tw = pow(max(0.0, sin(uT*1.7 + uQ.w*40.0)), 18.0)*(1.0 + uB)*S + 0.5*chg + 1.5*fl;
      float star = exp(-abs(d.y)*0.8)*exp(-abs(d.x)/16.0) + exp(-abs(d.x)*0.8)*exp(-abs(d.y)/16.0) + 0.5*exp(-length(d)*0.5)
                 + 0.35*(exp(-abs(d.x - d.y)*0.9) + exp(-abs(d.x + d.y)*0.9))*exp(-length(d)/9.0);
      free += vec3(1.0, 0.9, 0.92)*star*tw*0.9*edgeFade(px, 4.0); }
  } else {
    vec2 tx = 1.0/uRect.zw; vec3 k3 = vec3(0.3333);
    float lx0 = dot(unpm(texture(uTex, vUV - vec2(tx.x, 0.0))).rgb, k3), lx1 = dot(unpm(texture(uTex, vUV + vec2(tx.x, 0.0))).rgb, k3);
    float ly0 = dot(unpm(texture(uTex, vUV - vec2(0.0, tx.y))).rgb, k3), ly1 = dot(unpm(texture(uTex, vUV + vec2(0.0, tx.y))).rgb, k3);
    vec3 n = normalize(vec3((lx0 - lx1)*3.0, (ly0 - ly1)*3.0, 1.0));
    float sat = max(cu.r, max(cu.g, cu.b)) - min(cu.r, min(cu.g, cu.b));
    float metal = smoothstep(0.3, 0.75, lumc)*(1.0 - smoothstep(0.25, 0.5, sat));
    float lxp = mix(uRect.x - 160.0, uRect.x + uRect.z + 160.0, fract(uT*0.085*(1.0 + 2.0*uB)));
    vec3 Hh = normalize(normalize(vec3(lxp - P.x, -40.0, 90.0)) + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(n, Hh), 0.0), 28.0), band = exp(-pow((P.x - lxp + (P.y - uRect.y)*0.35)/48.0, 2.0));
    add += vec3(1.0, 0.97, 0.92)*(spec*band*1.6 + band*0.4*lumc)*metal*S + vec3(1.0, 0.3, 0.15)*metal*(0.25*chg + 0.6*fl);
  }
  c.rgb += add*c.a + free;
#elif defined(FX_FRAME)    // Rahmen: umlaufende rote Energie (oben nach rechts, unten nach links), Blitze entlang der Leisten, Aufladung
  vec4 ax = texture(uAux, vUV); float trim = ax.r, body = ax.g, red = ax.b;
  float E = uP.y, chg = uQ.z, fl = uQ.w, s = P.x/1080.0, tE = uQ.x;
  float pulse = pow(0.5 + 0.5*sin((s*3.0 - uP.x*tE*0.22*(1.0 + 1.5*uQ.y))*6.2831853), 10.0);
  float pulse2 = 0.5*pow(0.5 + 0.5*sin((s*7.0 - uP.x*tE*0.5)*6.2831853 + 1.7), 16.0);
  float conv = chg*pow(0.5 + 0.5*sin((abs(s - 0.5)*8.0 + tE*1.6)*6.2831853), 6.0);
  float en = E*((pulse + pulse2)*(1.0 + 1.5*uQ.y) + 0.18*(0.55 + 0.45*sin(tE*1.3))) + conv*1.4 + fl*1.5;
  vec3 Lr = vec3(1.0, 0.1, 0.04)*(red*1.3 + trim*0.55 + body*0.1)*en + vec3(1.0, 0.75, 0.5)*trim*pulse*pulse*pulse*E*0.35*(1.0 + uQ.y);
  float bl = 0.0;
  for (int k = 0; k < 3; k++) { vec4 a = uArc[k]; if (a.w <= 0.0) continue;
    float x0 = min(a.x, a.y), x1 = max(a.x, a.y), tp = (P.x - x0)/max(1.0, x1 - x0); if (tp < 0.0 || tp > 1.0) continue;
    float taper = sin(tp*3.14159), yb = a.z + (fbm(vec2(P.x*0.045, float(k)*7.3 + a.x*0.01)) - 0.5)*30.0*taper, d = abs(P.y - yb);
    bl += (exp(-d*d/1.2)*1.2 + exp(-d/5.0)*0.5)*a.w*taper; }
  Lr += (vec3(1.0, 0.3, 0.25) + vec3(0.4))*bl*uP.z;
  c = vec4(Lr, 0.0);
#elif defined(FX_ROYALFX)  // Königliche Aufladung: Energie strömt zum Kronjuwel, Kern glüht; Entladung: Blitzlicht + Druckwelle
  vec2 d = P - uQ.xy; float rr = length(d), ang = atan(d.y, d.x), chg = uQ.z, fl = uQ.w;
  float ph = rr/90.0 + uK.z*1.8, f = fract(ph);
  float rays = pow(vnoise(vec2(ang*7.0, floor(ph)*3.1)), 3.0)*2.2;
  float stream = exp(-pow((f - 0.85)/0.06, 2.0))*rays*smoothstep(340.0, 60.0, rr)*chg;
  vec3 Lx = vec3(1.0, 0.22, 0.07)*stream*1.6 + vec3(1.0, 0.82, 0.55)*(exp(-rr/16.0)*1.6 + exp(-rr/50.0)*0.45)*chg;
  Lx += vec3(1.0, 0.85, 0.7)*(exp(-rr/90.0)*1.4 + exp(-rr/24.0)*2.0)*fl;
  Lx += vec3(1.0, 0.28, 0.1)*exp(-pow((rr - uK.x)/9.0, 2.0))*uK.y*(0.7 + 0.3*vnoise(vec2(ang*10.0, uK.z*4.0)));
  c = vec4(Lx*edgeFade(px, 30.0), 0.0);
#elif defined(FX_WINDOWS) // Fenster flackern einzeln, Schatten ziehen vorbei; Fackeln: Flammen züngeln nach oben
  float torch = texture(uAux, vUV).r;
  vec2 wv = vec2((vnoise(vec2(px.x*0.25, px.y*0.12 + uT2*5.0)) - 0.5)*2.6, -vnoise(vec2(px.x*0.2 + 9.0, px.y*0.1 + uT2*4.0))*3.2) * torch * uS2 * (1.0 + uB2);
  vec4 m = texture(uTex, vUV + wv/uRect.zw);
  float cell = h12(floor(P/7.0));
  float fw = 1.0 + uS*(0.17*(vnoise(vec2(cell*50.0, uT*2.2)) - 0.5)*2.0)*(1.0 + uB*2.0);
  float ft = 1.0 + uS2*(0.30*(vnoise(vec2(P.x*0.05, uT2*7.0)) - 0.5)*2.0 + 0.08*sin(uT2*13.0 + P.x))*(1.0 + uB2*1.2);
  float band = fract(P.x/520.0 - uT*0.018);
  float sh = 1.0 - 0.55*uS*smoothstep(0.0, 0.04, band)*smoothstep(0.12, 0.06, band)*(1.0 - torch);
  c = m*mix(fw, ft, torch)*sh*(1.0 + uB2*0.35*torch);
  c = mix(st, c, clamp(max(uS, uS2)*4.0, 0.0, 1.0));
#endif
  o = c*uAlpha;
}`;
// Partikel (zustandslos auf der GPU berechnet)
const PVS = `#version 300 es
precision highp float;
#define OCT 2
layout(location=0) in vec4 aSeed;
uniform vec2 uRes; uniform float uT, uS, uB, uWind, uFrac, uVar; uniform int uKind, uEmN; uniform vec4 uEm[16];
out vec4 vCol; out float vRot; out float vStretch; flat out int vKind;
${NOISE}
float hs(float x){ return fract(sin(x)*43758.5453); }
void main(){
  vKind = uKind; vRot = 0.0; vStretch = 1.0;
  float idx = float(gl_VertexID);
  float vis = step(aSeed.w, uFrac);               // Anteil sichtbarer Partikel (Qualität, Stärke, Testschub)
  float extra = uKind >= 8 ? 1.0 - smoothstep(uFrac - 0.08, uFrac, aSeed.w) : smoothstep(uFrac - 0.08, uFrac, aSeed.w); // Phase 2/3: Verhalten unverändert (freigegebenes Aussehen); Atemdampf (Phase 4): voller Anteil
  float life = uKind==0 ? 12.0 : uKind==1 ? 11.0 : uKind==2 ? 4.5 : uKind==3 ? 0.85 : uKind==4 ? 9.0 : uKind==5 ? 6.0 : uKind==6 ? 1.7 : uKind==7 ? 2.2 : uKind==9 ? 1.3 : uKind==10 ? 1.0 : 2.4;
  life *= 0.75 + 0.5*aSeed.x;
  float tt = uT + aSeed.y*life;
  float cyc = floor(tt/life), age = tt - cyc*life, u = age/life;
  float r1 = hs(aSeed.x*91.3 + cyc*17.7), r2 = hs(aSeed.y*53.1 + cyc*7.3), r3 = hs(aSeed.z*27.9 + cyc*3.1);
  int e = int(min(float(uEmN) - 1.0, floor(r3*float(uEmN))));
  vec4 em = uEm[e];
  vec2 p = em.xy + vec2(r1, r2)*em.zw;
  float dep = 0.35 + 0.65*aSeed.z;                 // Tiefe -> Parallaxe
  float size = 2.0, a = 1.0; vec3 col = vec3(1.0);
  float fade = smoothstep(0.0, 0.08, u)*(1.0 - smoothstep(0.82, 1.0, u));
  if (uKind == 0 || uKind == 1) {                  // Blütenblatt / Blatt: fällt, treibt im Wind, taumelt
    float fall = (uKind == 0 ? 34.0 : 44.0)*(0.7 + 0.6*r1)*mix(0.7, 1.2, dep);
    float sway = sin(age*(0.8 + r2) + r1*6.28)*(14.0 + 10.0*r3);
    p += vec2((uWind*22.0 - 8.0)*age*dep + sway, fall*age);
    vRot = age*(1.5 + 2.0*r2) + r1*6.28;
    size = (uKind == 0 ? 3.2 + 3.2*r2 : 4.0 + 3.0*r2)*mix(0.65, 1.3, dep);
    col = uKind == 0 ? mix(vec3(1.0,0.74,0.84), vec3(0.93,0.42,0.62), r3) : mix(vec3(0.9,0.18,0.1), vec3(0.62,0.06,0.05), r3);
    a = fade*mix(0.55, 1.0, dep);
  } else if (uKind == 2 || uKind == 5) {           // Glut: steigt, wirbelt, flackert
    float rise = (uKind == 2 ? 48.0 : 34.0)*(0.6 + 0.8*r1)*mix(0.6, 1.2, dep);
    vec2 curl = vec2(vnoise(p*0.01 + vec2(0.0, age*0.6)) - 0.5, vnoise(p*0.01 + vec2(4.0, age*0.6)) - 0.5);
    p += vec2(curl.x*60.0 + uWind*10.0*age + 6.0*age*(r2 - 0.5), -rise*age + curl.y*20.0);
    size = (uKind == 2 ? 1.6 + 2.2*r2 : 1.1 + 1.4*r2)*mix(0.7, 1.25, dep);
    col = mix(vec3(1.0,0.62,0.18), vec3(1.0,0.22,0.06), u)*(0.75 + 0.5*vnoise(vec2(age*9.0, r1*40.0)));
    a = fade*(1.0 - u*0.5);
  } else if (uKind == 3) {                         // Funke: schnell, Schwerkraft, Schweif in Flugrichtung
    vec2 v0 = vec2((r1 - 0.5)*200.0, -140.0 - 140.0*r2)*mix(0.7, 1.15, dep);
    vec2 v = v0 + vec2(0.0, 320.0*age);
    p += v0*age + vec2(0.0, 160.0*age*age);
    vRot = atan(v.y, v.x); vStretch = clamp(length(v)/70.0, 1.0, 4.0);
    size = (1.3 + 1.1*r3)*mix(0.8, 1.2, dep);
    col = mix(vec3(1.0,0.95,0.7), vec3(1.0,0.45,0.12), u);
    a = (1.0 - smoothstep(0.55, 1.0, u))*smoothstep(0.0, 0.05, u);
  } else if (uKind == 4) {                         // Mondstaub (e=0) / Glühwürmchen (e>0): langsames Wandern
    vec2 wnd = vec2(vnoise(vec2(r1*30.0, age*0.25)) - 0.5, vnoise(vec2(r2*30.0, age*0.25 + 9.0)) - 0.5);
    p += wnd*70.0 + vec2(uWind*4.0*age, -3.0*age);
    size = (1.4 + 1.8*r3)*mix(0.7, 1.2, dep);
    if (uVar < 0.5) { col = vec3(0.72,0.82,1.0); a = fade*0.55; }
    else { col = vec3(1.0,0.86,0.42); a = fade*pow(max(0.0, sin(age*2.1 + r1*6.28)), 3.0); }
  } else if (uKind == 8) {                         // Atemdampf aus den Nüstern: nur beim Ausatmen, wächst, verweht
    float spawn = uT - age;                          // Zeitpunkt der Entstehung (gleiche Uhr wie die Atmung)
    float exhale = smoothstep(-0.2, -0.75, cos(spawn*6.2831853/3.6));
    p = em.xy + vec2(r1*2.0, (r2 - 0.5)*2.0);
    vec2 drift = vec2(vnoise(vec2(r1*20.0, age*0.8)) - 0.5, vnoise(vec2(r2*20.0, age*0.8 + 4.0)) - 0.5)*16.0*u;
    p += vec2((9.0 + 8.0*r2)*age*(1.0 + 0.5*uB) + uWind*4.0*age, (2.0 + 4.0*r3)*age - 3.0*age*age) + drift;
    size = (2.0 + 6.0*u)*(0.8 + 0.4*r3)*(1.0 + uB*0.3);
    col = vec3(0.9, 0.93, 1.0); a = fade*(1.0 - u)*0.12*max(exhale, 0.7*uB);
  } else if (uKind == 9) {                         // Drachenglut: fliegt mit dem Feueratem aus dem Maul und steigt auf
    p = em.xy + vec2(r1 - 0.5, r2 - 0.5)*6.0;
    vec2 curl = vec2(vnoise(p*0.03 + vec2(0.0, age*1.5)) - 0.5, vnoise(p*0.03 + vec2(5.0, age*1.5)) - 0.5);
    p += vec2(-em.z*(60.0 + 90.0*r1)*age, (20.0*(r2 - 0.3))*age - 110.0*age*age) + curl*26.0*age;
    size = 1.2 + 1.8*r3; col = mix(vec3(1.0, 0.8, 0.35), vec3(1.0, 0.16, 0.04), u); a = fade*(1.0 - u*0.5);
  } else if (uKind == 10) {                        // Rahmenfunken: springen von den Goldleisten, fallen zurück
    vec2 v0 = vec2((r1 - 0.5)*260.0, -60.0 - 160.0*r2);
    p += v0*age + vec2(uWind*4.0*age, 150.0*age*age);
    size = 1.1 + 1.5*r3; col = mix(vec3(1.0, 0.78, 0.35), vec3(1.0, 0.15, 0.05), r3); a = fade*(0.7 + 0.3*r1);
  } else if (uKind == 7) {                         // Klingenfunken: lösen sich von der Klinge, steigen und verglühen
    vec2 A = em.xy, Bq = em.zw; vec2 nrm = normalize(vec2(-(Bq.y - A.y), Bq.x - A.x));
    p = mix(A, Bq, 0.05 + 0.9*r1) + nrm*(r2 - 0.5)*30.0;
    vec2 curl = vec2(vnoise(p*0.02 + vec2(0.0, age)) - 0.5, vnoise(p*0.02 + vec2(4.0, age)) - 0.5);
    p += vec2(curl.x*30.0 + uWind*6.0*age, -26.0*age*(0.6 + r3) + curl.y*10.0);
    size = 1.0 + 1.6*r3; col = mix(vec3(1.0,0.75,0.6), vec3(1.0,0.12,0.05), u); a = fade*(1.0 - u*0.4);
  } else if (uKind == 6) {                         // Gischt am Wasserfallfuß
    vec2 v0 = vec2((r1 - 0.5)*44.0, -18.0 - 22.0*r2);
    p += v0*age + vec2(uWind*6.0*age, 38.0*age*age);
    size = 1.4 + 1.8*r3; col = vec3(0.92,0.96,1.0); a = fade*0.45;
  }
  a *= vis*extra*clamp(uS, 0.0, 1.5);
  vCol = vec4(col, a);
  gl_PointSize = a > 0.001 ? size*vStretch*2.0 + 2.0 : 0.0;
  gl_Position = vec4(p.x/uRes.x*2.0 - 1.0, 1.0 - p.y/uRes.y*2.0, 0.0, 1.0);
}`;
const PFS = `#version 300 es
precision highp float;
in vec4 vCol; in float vRot; in float vStretch; flat in int vKind;
uniform vec4 uGame; uniform vec2 uRes;
out vec4 o;
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  if (fc.x >= uGame.x && fc.x < uGame.x+uGame.z && fc.y >= uGame.y && fc.y < uGame.y+uGame.w) discard;
  vec2 q = gl_PointCoord*2.0 - 1.0;
  float a;
  if (vKind == 0 || vKind == 1) {               // taumelndes Blatt: rotierte Ellipse, Breite pulsiert (3D-Drehung)
    float c = cos(vRot), s = sin(vRot); vec2 r = vec2(c*q.x - s*q.y, s*q.x + c*q.y);
    float squash = 0.35 + 0.65*abs(sin(vRot*0.7));
    float d = length(vec2(r.x/max(squash,0.2), r.y*1.6));
    a = smoothstep(1.0, 0.7, d);
    o = vec4(vCol.rgb*(0.8 + 0.25*r.y)*a*vCol.a, a*vCol.a);   // normal (vormultipliziert)
    return;
  } else if (vKind == 3) {                      // Funke: gestreckt in Flugrichtung
    float c = cos(vRot), s = sin(vRot); vec2 r = vec2(c*q.x + s*q.y, -s*q.x + c*q.y);
    a = exp(-(r.x*r.x*1.2 + r.y*r.y*vStretch*vStretch*4.0)*3.0);
  } else a = exp(-dot(q, q)*3.2);
  o = vec4(vCol.rgb*a*vCol.a, 0.0);             // additiv
}`;

// ---------------------------------------------------------------- Engine
class Engine {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.base = opts.base || '/assets/gl/';
    this.quality = opts.quality || 'high';
    this.state = defaultState();
    this.rt = Object.fromEntries(Object.keys(EFFECTS).map((k) => [k, { t: 0, boost: [], }]));
    this.ships = {}; this.windT = 0; this.gust = [];
    this.perf = { fps: 0, frames: 0, dt: [], cpu: [], glErrors: 0, lost: 0, started: performance.now(), quality: this.quality, renderer: '' };
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: !!opts.antialias, preserveDrawingBuffer: !!opts.preserve, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2.0 nicht verfügbar');
    this.gl = gl;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    this.perf.renderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    // Phase 7: Kontextverlust -> anhalten; Wiederherstellung -> alle GPU-Ressourcen neu aufbauen (Zustand, Zeiten, Kunde, Name bleiben erhalten)
    this.lostNow = false; this.perf.restored = 0;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.perf.lost++; this.lostNow = true; this.lostAt = performance.now(); this.tqPend = this.tq ? [] : this.tqPend; this.tqCur = null; if (this.onLost) this.onLost(); });
    canvas.addEventListener('webglcontextrestored', async () => {
      try { await this.initGPU(); this.lostNow = false; this.perf.restored++; this.perf.lastRestoreMs = +(performance.now() - this.lostAt).toFixed(0); if (this.onRestored) this.onRestored(); }
      catch (err) { console.error('Wiederherstellung fehlgeschlagen', err); if (this.onRestoreFailed) this.onRestoreFailed(err); }
    });
    // Phase 7: optionale GPU-Zeitmessung je Bild (EXT_disjoint_timer_query_webgl2), nur für Messungen (?gpu=1)
    if (opts.gpuTimer) { this.tq = gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.tqPend = []; this.perf.gpu = []; }
  }
  gpuBegin() { if (!this.tq || this.tqPend.length > 6) return; const q = this.gl.createQuery(); this.gl.beginQuery(this.tq.TIME_ELAPSED_EXT, q); this.tqCur = q; }
  gpuEnd() {
    if (!this.tq) return;
    const gl = this.gl; if (this.tqCur) { gl.endQuery(this.tq.TIME_ELAPSED_EXT); this.tqPend.push(this.tqCur); this.tqCur = null; }
    while (this.tqPend.length && gl.getQueryParameter(this.tqPend[0], gl.QUERY_RESULT_AVAILABLE)) {
      const q = this.tqPend.shift(); if (!gl.getParameter(this.tq.GPU_DISJOINT_EXT)) { this.perf.gpu.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); if (this.perf.gpu.length > 600) this.perf.gpu.shift(); } gl.deleteQuery(q); }
  }
  // ---------- Laden
  async load() {
    const gl = this.gl, L = this.perf.load = { start: performance.now() }, mark = (k) => (L[k] = +(performance.now() - L.start).toFixed(1));
    this.M = await (await fetch(this.base + 'gl_manifest.json', { cache: 'no-cache' })).json();
    const G = this.M.game; this.game = [G.x, G.y, G.w, G.h];
    // Phase 7: Kachel-Geometrie statischer Ebenen (optional; fehlt die Datei, wird wie bisher das ganze Rechteck gezeichnet)
    this.tiles = await fetch(this.base + 'gl_tiles.json').then((x) => (x.ok ? x.json() : null)).catch(() => null);
    await this.initGPU(mark);
    // Schiffe: Fahrweg von rechts (hinter dem Schwarzgeist) nach links (hinter dem Hafen)
    const enter = 813, exitLeft = 505; // Einfahrt hinter dem Schwarzgeist, Ausfahrt vor der geraden Kante der Hafen-Ebene (dort im Dunst ausblenden)
    for (const it of this.M.items.filter((i) => i.fx === 'ship')) {
      const x0 = it.rect[0], w = it.rect[2];
      this.ships[it.id] = { dist: 0, s0: enter - x0, span: enter - exitLeft, phase: x0 * 0.037 };
    }
  }
  // GPU-Ressourcen (Texturen, Shader, Geometrie, Partikel) – beim Start und nach einem Kontextverlust
  async initGPU(mark = () => {}) {
    const gl = this.gl;
    // Objekte eines verlorenen Kontexts nur vergessen (nicht löschen – sie gehören nicht mehr zu diesem Kontext)
    this.progs = null; this.pprog = null; this.systems = null; if (this.M) for (const it of this.M.items) it.vao = it.vb = it.ib = null;
    if (this.tq) this.tq = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    const tex = async (name, pm) => {
      const blob = await (await fetch(this.base + name)).blob();
      const bmp = await createImageBitmap(blob, { premultiplyAlpha: pm ? 'premultiply' : 'none', colorSpaceConversion: 'none' });
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      bmp.close(); return t;
    };
    this.white = (() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255])); return t; })();
    await Promise.all(this.M.items.map(async (it) => {
      it.t = it.tex ? await tex(it.tex, true) : this.white;
      if (it.aux) it.ta = await tex(it.aux, false);
      if (it.flow) it.tf = await tex(it.flow, false);
      if (it.lid) it.tl = await tex(it.lid, true);
    }));
    mark('textures');
    this.buildPrograms(); mark('shaders'); this.buildMeshes(); this.buildParticles(); mark('meshes');
    // dynamischer Streamername: Textur neu erzeugen
    const nt = this.M.items.find((i) => i.id === 'name_text'); if (nt) { delete nt.t0; this.nameKey = null; if (this.nameArg !== undefined) await this.setStreamerName(this.nameArg); }
  }
  // Phase 7: beim Schließen/Neuladen der Seite VRAM sofort freigeben (sonst hält der Browser alte Kontexte noch eine Weile)
  release() {
    const gl = this.gl; if (!gl || gl.isContextLost()) return;
    const ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext();
  }
  compile(type, src) { const gl = this.gl, s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src.split('\n').map((l, i) => i + 1 + ': ' + l).join('\n')); return s; }
  program(vs, fs) {
    const gl = this.gl, p = gl.createProgram();
    gl.attachShader(p, this.compile(gl.VERTEX_SHADER, vs)); gl.attachShader(p, this.compile(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name); }
    return { p, u };
  }
  // Phase 7: Qualitätsstufe ohne Neuladen wechseln (adaptive Qualität); alte GPU-Objekte werden freigegeben
  setQuality(q) {
    if (!QUALITY[q] || q === this.quality || this.lostNow) return false;
    this.quality = this.perf.quality = q;
    this.buildPrograms(); this.buildMeshes(); this.buildParticles();
    return true;
  }
  buildPrograms() {
    const oct = QUALITY[this.quality].oct;
    const fsWith = (def) => FS(def, oct).replace('#define OCT', `#define ${def}\n#define OCT`);
    this.parallel ??= this.gl.getExtension('KHR_parallel_shader_compile');
    const map = { plate: [0, 'FX_STATIC'], ship: [1, 'FX_MESH'], cloth: [2, 'FX_MESH'], sway: [3, 'FX_MESH'], flow: [0, 'FX_FLOW'], water: [0, 'FX_WATER'], reflect: [0, 'FX_REFLECT'], cloud: [0, 'FX_CLOUD'], mist: [0, 'FX_CLOUD'], halo: [0, 'FX_HALO'], sun: [0, 'FX_SUN'], windows: [0, 'FX_WINDOWS'], musa: [4, 'FX_MUSA'], eye: [4, 'FX_EYE'], katana: [4, 'FX_KATANA'], spirit: [5, 'FX_SPIRIT'], horse: [6, 'FX_MESH'], smoke: [0, 'FX_SMOKE'], spfx: [0, 'FX_SPFX'], crawl: [0, 'FX_CRAWL'], dragon: [7, 'FX_DRAGON'], fire: [0, 'FX_FIRE'], royal: [0, 'FX_ROYAL'], frame: [0, 'FX_FRAME'], royalfx: [0, 'FX_ROYALFX'] };
    const gl = this.gl;
    if (this.progs && !gl.isContextLost()) { for (const p of new Set([...Object.values(this.progs), this.pprog].filter(Boolean).map((x) => x.p))) gl.deleteProgram(p); }
    const list = Object.entries(map).map(([k, [mode, def]]) => [k, VS(mode), fsWith(def)]); list.push(['__particles', PVS, PFS]);
    const sh = new Map(), pg = new Map();
    const shader = (type, src) => { if (!sh.has(src)) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); sh.set(src, s); } return sh.get(src); };
    for (const [, vs, fs] of list) { const key = vs + '\u0000' + fs; if (pg.has(key)) continue;
      const p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, vs)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); pg.set(key, { p, vs, fs }); }
    for (const x of pg.values()) { // Status erst jetzt abfragen -> Treiber kann parallel übersetzen
      if (!gl.getProgramParameter(x.p, gl.LINK_STATUS)) {
        for (const src of [x.vs, x.fs]) { const s = sh.get(src); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src.split('\n').map((l, i) => i + 1 + ': ' + l).join('\n')); }
        throw new Error(gl.getProgramInfoLog(x.p)); }
      const u = {}; const n = gl.getProgramParameter(x.p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(x.p, i); u[info.name.replace('[0]', '')] = gl.getUniformLocation(x.p, info.name); }
      x.u = u;
      // konstante Uniforms nur einmal setzen (Phase 7: weniger GL-Aufrufe je Bild)
      gl.useProgram(x.p); if (u.uRes) gl.uniform2f(u.uRes, 1080, 1920); if (u.uGame) gl.uniform4f(u.uGame, ...this.game);
      [['uTex', 0], ['uAux', 1], ['uFlow', 2], ['uLid', 3]].forEach(([k, i]) => u[k] && gl.uniform1i(u[k], i));
    }
    for (const s of sh.values()) gl.deleteShader(s); // nach dem Linken nicht mehr nötig
    this.progs = {};
    for (const [k, vs, fs] of list) { const x = pg.get(vs + '\u0000' + fs); if (k === '__particles') this.pprog = { p: x.p, u: x.u }; else this.progs[k] = { p: x.p, u: x.u }; }
    this.programCount = pg.size; this.shaderCount = sh.size;
    this.cur = null;
  }
  buildMeshes() {
    const gl = this.gl, step = QUALITY[this.quality].mesh;
    const alive = !gl.isContextLost();
    for (const it of this.M.items) {
      if (it.vao && alive) { gl.deleteVertexArray(it.vao); gl.deleteBuffer(it.vb); gl.deleteBuffer(it.ib); }
      const mesh = ['ship', 'cloth', 'sway', 'musa', 'eye', 'katana', 'horse', 'dragon'].includes(it.fx);
      const tl = !mesh && this.tiles && this.tiles.items[it.id];
      let v, idx;
      if (tl) { // nur Kacheln mit sichtbaren Pixeln (horizontal zu Läufen zusammengefasst)
        const T = this.tiles.tile, W = it.rect[2], H = it.rect[3]; v = new Float32Array(tl.runs.length * 8); idx = new Uint32Array(tl.runs.length * 6);
        tl.runs.forEach(([ty, c0, c1], i) => { const u0 = c0 * T / W, u1 = Math.min(1, c1 * T / W), v0 = ty * T / H, v1 = Math.min(1, (ty + 1) * T / H), b = i * 4;
          v.set([u0, v0, u1, v0, u0, v1, u1, v1], i * 8); idx.set([b, b + 1, b + 2, b + 1, b + 3, b + 2], i * 6); });
      } else {
        const nx = mesh ? Math.max(1, Math.ceil(it.rect[2] / step)) : 1, ny = mesh ? Math.max(1, Math.ceil(it.rect[3] / step)) : 1;
        v = new Float32Array((nx + 1) * (ny + 1) * 2); let k = 0;
        for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) { v[k++] = x / nx; v[k++] = y / ny; }
        idx = new Uint32Array(nx * ny * 6); k = 0;
        const keep = mesh ? this.cellFilter(it, nx, ny) : null;
        for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { if (keep && !keep(x, y)) continue; const a = y * (nx + 1) + x, b = a + 1, c = a + nx + 1, d = c + 1; idx.set([a, b, c, b, d, c], k); k += 6; }
        if (keep) idx = idx.slice(0, k);
      }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
      it.n = idx.length; it.vao = vao; it.vb = vb; it.ib = ib;
    }
    gl.bindVertexArray(null);
  }
  // Phase 7: Gitterzellen ohne sichtbare Pixel weglassen (Maske aus gl_tiles.json, je Zelle konservativ ±1 Block geprüft).
  // Katana: Zellen im Leuchtband um die Klinge (Kapsel 120 px – Blitze/Aura fallen dort unter 1e-5) bleiben immer erhalten.
  cellFilter(it, nx, ny) {
    const m = this.tiles && this.tiles.mesh && this.tiles.mesh[it.id]; if (!m) return null;
    const bits = m.bitsU8 ||= Uint8Array.from(atob(m.bits), (ch) => ch.charCodeAt(0));
    const W = it.rect[2], H = it.rect[3], B = m.b;
    const on = (bx, by) => { if (bx < 0 || by < 0 || bx >= m.bw || by >= m.bh) return false; const k = by * m.bw + bx; return (bits[k >> 3] >> (k & 7)) & 1; };
    let band = null;
    if (it.fx === 'katana' && it.params.blade) { const { A, B: Bb } = it.params.blade, dx = Bb[0] - A[0], dy = Bb[1] - A[1], L2 = dx * dx + dy * dy;
      band = (px, py, rad) => { const t = Math.max(0, Math.min(1, ((px - A[0]) * dx + (py - A[1]) * dy) / L2)); return Math.hypot(px - A[0] - t * dx, py - A[1] - t * dy) <= 120 + rad; }; }
    return (x, y) => {
      const x0 = x / nx * W, x1 = (x + 1) / nx * W, y0 = y / ny * H, y1 = (y + 1) / ny * H;
      if (band && band(it.rect[0] + (x0 + x1) / 2, it.rect[1] + (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) / 2)) return true;
      for (let by = Math.floor(y0 / B) - 1; by <= Math.floor(y1 / B) + 1; by++) for (let bx = Math.floor(x0 / B) - 1; bx <= Math.floor(x1 / B) + 1; bx++) if (on(bx, by)) return true;
      return false;
    };
  }
  buildParticles() {
    const gl = this.gl, q = QUALITY[this.quality].particles, M = this.M;
    if (this.systems && !gl.isContextLost()) for (const s of this.systems) { gl.deleteVertexArray(s.vao); gl.deleteBuffer(s.buf); }
    const wf = M.items.filter((i) => i.fx === 'flow').map((i) => [i.rect[0] + i.rect[2] * 0.15, i.rect[1] + i.rect[3] * 0.72, i.rect[2] * 0.7, i.rect[3] * 0.22]);
    const torch = M.torches.map(([x, y, r]) => [x - r * 0.25, y - r * 0.5, r * 0.5, r * 0.3]);
    const R = (list) => list.map((e) => e.rect);
    const E = M.emitters;
    const bl = (M.items.find((i) => i.id === 'katana') || { params: { blade: { A: [0, 0], B: [1, 1] } } }).params.blade;
    // kind: 0 Blüte, 1 Blatt, 2 Glut, 3 Funke, 4 Staub/Glühwürmchen, 5 Fackelglut, 6 Gischt
    this.systems = [
      { id: 'petals_top', kind: 0, effect: 'blossoms', after: 'blossoms_top_right', em: [E.petals[0].rect], n: 70, blend: 'normal' },
      { id: 'leaves', kind: 1, effect: 'blossoms', after: 'leaves_top', em: R(E.leaves), n: 24, blend: 'normal' },
      { id: 'motes_moon', kind: 4, effect: 'particles', after: 'clouds_top', em: [E.motes[0].rect], n: 40, blend: 'add' },
      { id: 'spray', kind: 6, effect: 'waterfalls', after: 'waterfall_left', em: wf, n: 120, blend: 'add' },
      { id: 'torch_embers', kind: 5, effect: 'torches', after: 'windows', em: torch, n: 70, blend: 'add' },
      { id: 'fireflies', kind: 4, effect: 'particles', after: 'windows', em: [E.motes[1].rect], n: 44, blend: 'add', variant: 1 },
      { id: 'petals_bottom', kind: 0, effect: 'blossoms', after: 'blossoms_bottom', em: [E.petals[1].rect, E.petals[2].rect], n: 90, blend: 'normal' },
      { id: 'embers', kind: 2, effect: 'particles', after: null, em: R(E.embers), n: 170, blend: 'add' },
      { id: 'blade_sparks', kind: 7, effect: 'katanaCharge', after: 'katana', em: [[...bl.A, ...bl.B]], n: 90, blend: 'add', frac: () => this.bladeSparkFrac },
      { id: 'horse_vapor', kind: 8, effect: 'horseVapor', timeFrom: 'horseBreath', after: 'horse', em: [[M.horse.nostril[0] - 4, M.horse.nostril[1] - 1, 1, 1]], n: 22, blend: 'add' },
      { id: 'spirit_sparks', kind: 3, effect: 'spiritDischarge', after: 'lightning_rest', em: [[800, 1660, 210, 120]], n: 120, blend: 'add', frac: () => this.spiritSparkFrac || 0 },
      { id: 'sparks', kind: 3, effect: 'sparks', after: null, em: R(E.sparks), n: 110, blend: 'add' },
    ];
    // Phase 5: Drachenglut (nur während des Feueratems) und Rahmenfunken
    const DG = M.dragon;
    if (DG) this.systems.push(
      { id: 'dragon_embers_left', kind: 9, effect: 'dragonFire', after: 'dragon_fire_left', em: [[...DG.left.mouth, 1, 0]], n: 50, blend: 'add', p5: true, frac: () => this.royU ? this.royU.dr.left.fire : 0 },
      { id: 'dragon_embers_right', kind: 9, effect: 'dragonFire', after: 'dragon_fire_right', em: [[...DG.right.mouth, -1, 0]], n: 50, blend: 'add', p5: true, frac: () => this.royU ? this.royU.dr.right.fire : 0 },
      { id: 'frame_sparks', kind: 10, effect: 'frameSparks', after: 'royal_fx', em: [[20, 590, 1040, 40], [20, 1282, 1040, 34], [20, 1812, 1040, 70], [8, 20, 70, 100], [1002, 20, 70, 100]], n: 160, blend: 'add', p5: true,
        frac: () => Math.min(1, 0.22 + 0.78 * Math.max(this.boostOf('frameSparks', performance.now() / 1000), this.royU ? this.royU.burst : 0)) });
    for (const s of this.systems) s.count = Math.max(4, Math.round(s.n * Math.max(q, 1)));
    // Partikellimit: übersteigt die Summe die Obergrenze der Qualitätsstufe, werden nur die Phase-5-Systeme gekürzt (Phasen 2–4 bleiben unverändert)
    const lim = QUALITY[this.quality].maxParticles, total = this.systems.reduce((a, s) => a + s.count, 0);
    if (total > lim) { const p5 = this.systems.filter((s) => s.p5), p5n = p5.reduce((a, s) => a + s.count, 0), k = Math.max(0, (p5n - (total - lim)) / p5n); for (const s of p5) s.count = Math.max(4, Math.floor(s.count * k)); }
    this.particleBudget = { total: this.systems.reduce((a, s) => a + s.count, 0), limit: lim };
    for (const s of this.systems) {
      const seeds = new Float32Array(s.count * 4);
      for (let i = 0; i < s.count; i++) { seeds[i * 4] = Math.random(); seeds[i * 4 + 1] = Math.random(); seeds[i * 4 + 2] = Math.random(); seeds[i * 4 + 3] = (i + 0.5) / s.count; }
      s.vao = gl.createVertexArray(); gl.bindVertexArray(s.vao);
      const b = gl.createBuffer(); s.buf = b; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
      s.emArr = new Float32Array(64); s.em.slice(0, 16).forEach((e, i) => s.emArr.set(e, i * 4)); s.emN = Math.min(16, s.em.length);
    }
    gl.bindVertexArray(null);
    this.after = {}; for (const s of this.systems) if (s.after) (this.after[s.after] ||= []).push(s);
  }
  // ---------- Steuerung
  setState(st) {
    const s = defaultState();
    if (st) { s.quality = st.quality || s.quality; s.rest = !!st.rest; s.adaptive = !!st.adaptive; for (const k of Object.keys(s.effects)) Object.assign(s.effects[k], (st.effects || {})[k] || {}); }
    this.state = s;
  }
  action(effect, name) {
    const now = performance.now() / 1000;
    if (effect === 'ships' && name === 'reset') { for (const s of Object.values(this.ships)) s.dist = 0; this.rt.ships.t = 0; return; }
    if (effect === 'flags' || (effect === 'blossoms' && name === 'storm') || (effect === 'water' && name === 'wind') || name === 'gust') this.gust.push(now);
    const m = this.musa;
    if (m) {
      if (effect === 'musaHead') { m[name === 'nod' ? 'nodAt' : 'lookAt'] = now; if (name === 'look') m.scanAt = now; return; }
      if (effect === 'musaEyes') { m.scanAt = now; return; }
      if (effect === 'musaBlink') { m.blinkAt = now; m.blinkDouble = name === 'double'; return; }
      if (effect === 'katanaCharge') { m.chargeAt = now; return; }
      if (effect === 'katanaLightning') { m.burstAt = now; return; }
    }
    const ry = this.roy;
    if (ry) {
      if (effect === 'royalCharge') { ry.chargeAt = now; ry.fired = false; return; }
      if ((name === 'left' || name === 'right') && ['dragonHead', 'dragonJaw', 'dragonFire'].includes(effect)) { ry.sides[name][{ dragonHead: 'raiseAt', dragonJaw: 'roarAt', dragonFire: 'fireAt' }[effect]] = now; return; }
      if (effect === 'frameLightning') ry.burstUntil = now + 1.0;
    }
    const c = this.cre;
    if (c) {
      const map = { horseHead: 'raiseAt', horseEars: 'earAt', horseTail: 'swishAt', horseLegs: 'hoofAt', spiritHover: 'riseAt', spiritBlink: 'sBlinkAt', spiritGaze: 'sLookAt', spiritMouth: 'openAt', spiritLaugh: 'laughAt', spiritDischarge: 'disAt' };
      if (map[effect]) { c[map[effect]] = now; return; }
      if (effect === 'spiritLightning') { c.burstAt = now; }
    }
    this.rt[effect].boost.push(now);
  }
  boostOf(effect, now) { // Hüllkurve 0..1 über 7 s
    const b = this.rt[effect].boost; let v = 0;
    for (let i = b.length - 1; i >= 0; i--) { const d = now - b[i]; if (d > 7) { b.splice(i, 1); continue; } v = Math.max(v, Math.min(1, d / 0.6) * (1 - Math.max(0, d - 4.5) / 2.5)); }
    return v;
  }
  S(effect) { const e = this.state.effects[effect]; return this.state.rest || !e.on ? 0 : e.strength; }
  // ---------- Zeichnen
  frame(nowMs) {
    const gl = this.gl, now = nowMs / 1000;
    const dt = Math.min(0.1, this.last ? now - this.last : 0); this.last = now;
    for (const [k, e] of Object.entries(this.state.effects)) this.rt[k].t += dt * e.speed * (this.S(k) > 0 ? 1 : 0);
    // Wind: langsame Schwankung + Böen (negativ = nach links)
    let gustV = 0; for (let i = this.gust.length - 1; i >= 0; i--) { const d = now - this.gust[i]; if (d > 6) this.gust.splice(i, 1); else gustV = Math.max(gustV, Math.sin(Math.min(1, d / 6) * Math.PI)); }
    this.windT += dt;
    const wind = -(0.55 + 0.35 * Math.sin(this.windT * 0.13) * Math.sin(this.windT * 0.051 + 1.3)) - gustV * 1.3;
    this.updateMusa(now, dt); this.updateCreatures(now, dt); this.updateRoyal(now, dt);
    // Schiffe
    const shipS = this.S('ships'), shipB = this.boostOf('ships', now);
    for (const [id, s] of Object.entries(this.ships)) {
      const it = this.M.items.find((i) => i.id === id);
      if (shipS > 0) s.dist += dt * this.state.effects.ships.speed * it.params.speed * (1 + shipB * 7);
    }
    this.gpuBegin();
    this.cur = { prog: null, blend: null, tex: [] };
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    const t0 = performance.now();
    for (const it of this.M.items) {
      this.drawItem(it, now, wind, shipS);
      const ps = this.after[it.id]; if (ps) for (const s of ps) this.drawParticles(s, now, wind);
    }
    for (const s of this.systems) if (!s.after) this.drawParticles(s, now, wind);
    this.gpuEnd();
    if (this.perf.load && !this.perf.load.firstFrame) this.perf.load.firstFrame = +(performance.now() - this.perf.load.start).toFixed(1);
    // Leistung
    const p = this.perf; p.frames++; p.cpu.push(performance.now() - t0); if (p.cpu.length > 600) p.cpu.shift();
    if (this.lastFrame) { p.dt.push(nowMs - this.lastFrame); if (p.dt.length > 600) p.dt.shift(); }
    this.lastFrame = nowMs;
    if (!this.errT || now - this.errT > 1) { this.errT = now; const e = gl.getError(); if (e) p.glErrors++; }
  }
  setCommon(pr, it) { // uRes/uGame/Sampler sind konstant und werden beim Erstellen der Programme gesetzt
    if (it) this.gl.uniform4f(pr.u.uRect, it.rect[0], it.rect[1], it.rect[2], it.rect[3]);
  }
  // Phase 7: redundante Zustandswechsel vermeiden (Programm, Mischmodus, Texturen); Cache wird zu Beginn jedes Bildes geleert
  use(pr) { if (this.cur.prog !== pr.p) { this.gl.useProgram(pr.p); this.cur.prog = pr.p; } }
  blend(add) { if (this.cur.blend !== add) { const gl = this.gl; if (add) gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); else gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); this.cur.blend = add; } }
  bindTex(unit, t) { if (this.cur.tex[unit] !== t) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); this.cur.tex[unit] = t; } }
  // Ebenen, die in diesem Bild nichts beitragen, gar nicht erst vorbereiten
  skip(it) {
    switch (it.fx) {
      case 'patch': return !(it.params.gate || ['ships']).some((k) => this.S(k) > 0);
      case 'smoke': return this.S('spiritSmoke') <= 0;
      case 'fire': return this.royU.dr[it.params.side].fire <= 0.001;
      case 'frame': { const R = this.royU; return this.S('frameEnergy') <= 0 && this.S('frameLightning') <= 0 && R.charge <= 0 && R.flash <= 0; }
      case 'royalfx': { const R = this.royU; return R.charge <= 0 && R.flash <= 0 && R.ringA <= 0; }
      case 'spirit': return it.params.part === 4 && this.spiritU.teethA <= 0.001;
      default: return false;
    }
  }
  // ---------- Musa: Skelett, Blick, Blinzeln, Katana-Ereignisse
  updateMusa(now, dt) {
    const R = this.M.rig; if (!R) return;
    const m = this.musa ||= { gaze: [0, 0], target: [0, 0], nextSacc: now + 1.5, nextBlink: now + 2.5, blinkAt: -9, blinkDouble: false, chargeAt: -99, nextCharge: now + 9, strikeAt: -9, strikeDur: 0, burstAt: -9, glintPh: 0, armPh: 0.3, lookAt: -99, nodAt: -99, scanAt: -99 };
    const S = (k) => this.S(k), rt = this.rt, rnd = Math.random, env = (d, a, h, rel) => d < 0 ? 0 : d < a ? Math.sin(d / a * Math.PI / 2) ** 2 : d < a + h ? 1 : d < a + h + rel ? Math.cos((d - a - h) / rel * Math.PI / 2) ** 2 : 0;
    const T = (x, y) => [1, 0, 0, 0, 1, 0, x, y, 1], mul = (a, b) => { const o = new Array(9); for (let c = 0; c < 3; c++) for (let r2 = 0; r2 < 3; r2++) o[c * 3 + r2] = a[r2] * b[c * 3] + a[3 + r2] * b[c * 3 + 1] + a[6 + r2] * b[c * 3 + 2]; return o; };
    const Rot = (a) => [Math.cos(a), Math.sin(a), 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 1], Sc = (sx, sy) => [sx, 0, 0, 0, sy, 0, 0, 0, 1];
    const ap = (M, p) => [M[0] * p[0] + M[3] * p[1] + M[6], M[1] * p[0] + M[4] * p[1] + M[7]];
    const about = (M, c) => mul(T(c[0], c[1]), mul(M, T(-c[0], -c[1])));
    const n1 = (x) => { const i = Math.floor(x), f = x - i, h = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; const u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; };
    // Atmung / Schultern
    const sB = S('musaBreath'), sSh = S('musaShoulders'), sH = S('musaHead'), sHa = S('musaHand'), sK = S('katana');
    const tb = rt.musaBreath.t, deep = this.boostOf('musaBreath', now), lift = this.boostOf('musaShoulders', now);
    const ph = tb * 2 * Math.PI / (4.6 * (1 + deep * 0.6));
    const br = Math.sin(ph) * sB * (1 + 1.6 * deep);
    const chest = mul(T(0, -0.5 * br), about(Sc(1 + 0.0012 * br, 1 + 0.0032 * br), R.chest));
    const liftV = [0, -sSh * (0.7 * Math.sin(ph - 0.6) * Math.max(sB, 0.4) + 5 * lift)];
    // Blick: Sakkaden, Fixation; „schweifen“: links -> rechts -> Mitte
    const sE = S('musaEyes');
    const scanD = now - m.scanAt;
    if (scanD >= 0 && scanD < 3.2) m.target = scanD < 0.9 ? [-1.9, 0.2] : scanD < 1.9 ? [0.7, -0.3] : scanD < 2.6 ? [-0.9, 0.4] : [0, 0];
    else if (now > m.nextSacc) { m.target = rnd() < 0.35 ? [0, 0] : [-1.8 + rnd() * 2.4, -0.5 + rnd() * 1.0]; m.nextSacc = now + 1.2 + rnd() * 3.2; }
    const k = Math.min(1, dt * 28); m.gaze = [m.gaze[0] + (m.target[0] - m.gaze[0]) * k, m.gaze[1] + (m.target[1] - m.gaze[1]) * k];
    // Kopf: Ruhebewegung + folgt dem Blick leicht; Tests „drehen“ / „nicken“
    const th = rt.musaHead.t, look = env(now - m.lookAt, 0.7, 1.6, 0.9), nod = env(now - m.nodAt, 0.35, 0.15, 0.6);
    const roll = sH * ((n1(th * 0.23) - 0.5) * 0.02 + 0.0025 * m.gaze[0] * sE - 0.028 * look + 0.012 * nod);
    const headOff = [sH * (-2.2 * look + 0.6 * nod), sH * (0.7 * Math.sin(th * 0.41) + 2.6 * nod)];
    const nk = ap(chest, R.neck);
    const head = mul(T(nk[0] - R.neck[0] + headOff[0] + liftV[0] * 0.3, nk[1] - R.neck[1] + headOff[1] + liftV[1] * 0.3), about(Rot(roll), R.neck));
    // Arm / Hand / Katana
    const tha = rt.musaHand.t, grip = this.boostOf('musaHand', now), swing = this.boostOf('katana', now), tk = rt.katana.t;
    const angA = sHa * (0.004 * Math.sin(tha * 0.55) + 0.012 * grip * Math.sin(Math.min(1, grip) * Math.PI));
    const sa = ap(chest, R.shoulderArm), sw = Math.exp(-((R.shoulderArm[0] - R.sh2[0]) ** 2 + (R.shoulderArm[1] - R.sh2[1]) ** 2) / R.sh2[2] ** 2);
    const arm = mul(T(sa[0] - R.shoulderArm[0] + liftV[0] * sw, sa[1] - R.shoulderArm[1] + liftV[1] * sw), about(Rot(angA), R.shoulderArm));
    const angK = sK * (0.0028 * Math.sin(tk * 0.47 + 1.3) - 0.03 * swing);
    const gp = ap(arm, R.grip);
    const kat = mul(T(gp[0] - R.grip[0], gp[1] - R.grip[1]), about(Rot(angA + angK), R.grip));
    // Blinzeln (zufällig 2–6 s, gelegentlich doppelt)
    const sBl = S('musaBlink');
    if (sBl > 0 && now > m.nextBlink) { m.blinkAt = now; m.blinkDouble = rnd() < 0.15; m.nextBlink = now + 2 + rnd() * 4; }
    const bAt = (d) => d < 0 ? 0 : d < 0.07 ? d / 0.07 : d < 0.09 ? 1 : d < 0.18 ? 1 - (d - 0.09) / 0.09 : 0;
    const bd = now - m.blinkAt; let blink = bAt(bd); if (m.blinkDouble) blink = Math.max(blink, bAt(bd - 0.3));
    blink = blink * Math.min(1, sBl);
    const dbg = this.debug || {}; if (dbg.blink !== undefined) blink = dbg.blink;   // nur für Prüfstand (Standbild eines Zustands)
    if (dbg.gaze) m.gaze = dbg.gaze.slice();
    // Katana-Ereignisse
    const sR = S('katanaRunes'), sL = S('katanaLightning'), sG = S('katanaGlint'), sC = S('katanaCharge');
    if (sC > 0 && now > m.nextCharge) { m.chargeAt = now; m.nextCharge = now + 25 + rnd() * 20; }
    const cd = now - m.chargeAt;
    const charge = (cd < 0 ? 0 : cd < 2.2 ? (cd / 2.2) ** 1.6 : cd < 2.8 ? 1 : cd < 4.2 ? 1 - (cd - 2.8) / 1.4 : 0) * Math.min(1, sC);
    const flash = cd > 2.8 && cd < 3.1 ? 1 - (cd - 2.8) / 0.3 : 0;
    if (sL > 0 && now - m.strikeAt > m.strikeDur && rnd() < dt * (0.45 + 5 * charge + (now - m.burstAt < 1.2 ? 9 : 0))) { m.strikeAt = now; m.strikeDur = 0.1 + rnd() * 0.28; }
    const strikeOn = now - m.strikeAt < m.strikeDur ? (0.55 + 0.45 * rnd()) : 0;
    const light = sL * Math.max(strikeOn, charge * 0.55 * (0.6 + 0.4 * rnd()), flash);
    m.glintPh += dt * this.state.effects.katanaGlint.speed / 6 * (1 + 3 * this.boostOf('katanaGlint', now)) * (sG > 0 ? 1 : 0);
    m.armPh += dt * this.state.effects.musaArmor.speed / 7 * (1 + 3 * this.boostOf('musaArmor', now)) * (S('musaArmor') > 0 ? 1 : 0);
    if (dbg.charge !== undefined) m.chargeAt = now - dbg.charge;
    this.bladeSparkFrac = Math.min(1, 0.1 * Math.min(1, sC) + charge * 0.9 + flash);
    const id = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.rig = { bones: new Float32Array([...id, ...chest, ...head, ...arm, ...kat]), lift: liftV, gaze: [m.gaze[0] * sE, m.gaze[1] * sE], blink,
      runes: [sR, rt.katanaRunes.t, this.boostOf('katanaRunes', now)], light: [sL, rt.katanaLightning.t, light], glint: [sG, m.glintPh, this.boostOf('katanaGlint', now)], charge: [sC, Math.min(1, charge + flash * 0.5)] };
  }
  // ---------- Pferd & Schwarzgeist
  updateCreatures(now, dt) {
    const H = this.M.horse, SP = this.M.spirit; if (!H || !SP) return;
    const rnd = Math.random, S = (k) => this.S(k), rt = this.rt;
    const c = this.cre ||= { raiseAt: -99, earAt: -99, nextEar: now + 2, swishAt: -99, nextSwish: now + 4, hoofAt: -99, nextHoof: now + 9, riseAt: -99, sBlinkAt: -99, nextSBlink: now + 3, sLookAt: -99, nextSacc: now + 1, gaze: [0, 0], target: [0, 0], openAt: -99, laughAt: -99, nextLaugh: now + 14, disAt: -99, nextDis: now + 20, burstAt: -99, arcs: [0, 1, 2].map(() => ({ t0: -9, dur: 0, ang: 0, len: 0, seed: 0 })), tailPh: 0 };
    const env = (d, a, h, rel) => d < 0 ? 0 : d < a ? Math.sin(d / a * Math.PI / 2) ** 2 : d < a + h ? 1 : d < a + h + rel ? Math.cos((d - a - h) / rel * Math.PI / 2) ** 2 : 0;
    const n1 = (x) => { const i = Math.floor(x), f = x - i, h = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; const u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; };
    // Pferd
    const sHd = S('horseHead'), sE = S('horseEars'), sT = S('horseTail'), sBr = S('horseBreath'), sL = S('horseLegs');
    const snort = this.boostOf('horseBreath', now), pb = rt.horseBreath.t * 2 * Math.PI / 3.6;
    const br = Math.sin(pb) * sBr * (1 + 1.5 * snort);
    const raise = env(now - c.raiseAt, 0.8, 1.6, 1.0);
    const headA = sHd * ((n1(rt.horseHead.t * 0.21) - 0.5) * 0.035 + 0.006 * Math.sin(pb) - 0.075 * raise + 0.02 * snort * Math.sin(now * 9));
    if (sE > 0 && now > c.nextEar) { c.earAt = now; c.nextEar = now + 2.5 + rnd() * 5; }
    const ed = now - c.earAt, earA = sE * (ed >= 0 && ed < 0.45 ? Math.sin(ed / 0.45 * Math.PI * 2) * 0.28 * (1 - ed / 0.45) : 0);
    if (sT > 0 && now > c.nextSwish) { c.swishAt = now; c.nextSwish = now + 4 + rnd() * 6; }
    const sw = env(now - c.swishAt, 0.2, 0.7, 0.5);
    c.tailPh += dt * (1.4 + 4.5 * sw) * this.state.effects.horseTail.speed * (sT > 0 ? 1 : 0);
    const tailA = sT * (0.05 + 0.22 * sw);
    if (sL > 0 && now > c.nextHoof) { c.hoofAt = now; c.nextHoof = now + 10 + rnd() * 9; }
    const hoof = env(now - c.hoofAt, 0.35, 0.5, 0.45);
    const frontA = sL * (-0.03 * hoof + 0.003 * Math.sin(rt.horseLegs.t * 0.4)), frontLift = sL * 3 * hoof, hindA = sL * 0.006 * Math.sin(rt.horseLegs.t * 0.3 + 1);
    this.horseU = { HB: [headA, earA, tailA, c.tailPh], HL: [frontA, frontLift, hindA, br], HP1: [...H.neck, H.ear[0], H.ear[1]], HP2: [...H.tailRoot, ...H.shoulder], HP3: [...H.hip, 0, 0] };
    // Schwarzgeist
    const sHv = S('spiritHover'), sB = S('spiritBlink'), sG = S('spiritGaze'), sM = S('spiritMouth'), sLa = S('spiritLaugh'), sLi = S('spiritLightning'), sD = S('spiritDischarge');
    const th = rt.spiritHover.t, rise = env(now - c.riseAt, 1.0, 1.2, 1.4);
    if (sLa > 0 && now > c.nextLaugh) { c.laughAt = now; c.nextLaugh = now + 25 + rnd() * 20; }
    const ld = now - c.laughAt, laugh = env(ld, 0.25, 2.2, 0.5) * Math.min(1, sLa);
    if (sD > 0 && now > c.nextDis) { c.disAt = now; c.nextDis = now + 30 + rnd() * 20; }
    const dd = now - c.disAt, charge = (dd < 0 ? 0 : dd < 1.8 ? (dd / 1.8) ** 1.5 : dd < 2.1 ? 1 : dd < 3.2 ? 1 - (dd - 2.1) / 1.1 : 0) * Math.min(1, sD);
    const ring = dd > 1.8 && dd < 3.2 ? (dd - 1.8) / 1.4 : -1;
    const shake = charge > 0 && dd < 1.9 ? charge * 0.8 : 0;
    const hy = -sHv * (5 * Math.sin(th * 1.15) + 1.5) - sHv * 16 * rise - 3.2 * laugh * Math.abs(Math.sin(ld * 13)) + (rnd() - 0.5) * shake;
    const hx = sHv * 1.6 * Math.sin(th * 0.53) + (rnd() - 0.5) * shake;
    const tilt = sHv * 0.018 * Math.sin(th * 0.77) + 0.02 * laugh * Math.sin(ld * 6.5);
    const sq = sHv * 0.012 * Math.cos(th * 1.15) + 0.015 * laugh * Math.sin(ld * 13);
    const [bx, by] = SP.bottom, ca = Math.cos(tilt), sa = Math.sin(tilt), sxx = 1 - 0.5 * sq, syy = 1 + sq;
    const hov = [ca * sxx, sa * sxx, 0, -sa * syy, ca * syy, 0, 0, 0, 1];
    hov[6] = bx + hx - (hov[0] * bx + hov[3] * by); hov[7] = by + hy - (hov[1] * bx + hov[4] * by);
    const apH = (p) => [hov[0] * p[0] + hov[3] * p[1] + hov[6], hov[1] * p[0] + hov[4] * p[1] + hov[7]];
    if (sB > 0 && now > c.nextSBlink) { c.sBlinkAt = now; c.nextSBlink = now + 2.5 + rnd() * 4; }
    const bl = now - c.sBlinkAt, blink = (bl < 0 ? 0 : bl < 0.08 ? bl / 0.08 : bl < 0.12 ? 1 : bl < 0.24 ? 1 - (bl - 0.12) / 0.12 : 0) * Math.min(1, sB);
    const lk = now - c.sLookAt;
    if (lk >= 0 && lk < 3) c.target = lk < 0.9 ? [-3.2, 0.5] : lk < 1.9 ? [3.2, -0.5] : [0, 0];
    else if (now > c.nextSacc) { c.target = rnd() < 0.3 ? [0, 0] : [(rnd() - 0.5) * 6, (rnd() - 0.5) * 2.4]; c.nextSacc = now + 1 + rnd() * 3; }
    const kk = Math.min(1, dt * 22); c.gaze = [c.gaze[0] + (c.target[0] - c.gaze[0]) * kk, c.gaze[1] + (c.target[1] - c.gaze[1]) * kk];
    const squint = 0.5 * laugh, eyeSy = Math.max(0.06, 1 - 0.94 * blink - squint);
    const eyeM = (ctr) => { const gx = c.gaze[0] * sG, gy = c.gaze[1] * sG; return [1, 0, 0, 0, eyeSy, 0, gx, ctr[1] * (1 - eyeSy) + gy, 1]; };
    const open = Math.min(1, sM * (0.12 + 0.12 * Math.sin(rt.spiritMouth.t * 0.9)) * (sM > 0 ? 1 : 0) + env(now - c.openAt, 0.3, 1.4, 0.5) * Math.max(sM, 0.0001) / Math.max(sM, 0.0001) * (sM > 0 ? 1 : 0) + laugh * (0.45 + 0.45 * Math.abs(Math.sin(ld * 13))));
    const [m0x, m0y, m1x] = SP.mouth, mcx = (m0x + m1x) / 2, wid = 1 + 0.07 * laugh;
    const mouthM = [wid, 0, 0, 0, 1, 0, mcx * (1 - wid), -1.2 * open, 1], teethM = [wid, 0, 0, 0, 1, 0, mcx * (1 - wid), 4 + open * 9, 1];
    // Blitzbögen
    const burst = now - c.burstAt < 1.2, disBurst = dd > 1.8 && dd < 2.6;
    for (const a of c.arcs) {
      if (sLi > 0 && now - a.t0 > a.dur && rnd() < dt * (0.35 * sLi + (burst ? 6 : 0) + (disBurst ? 12 : 0) + charge * 2)) { a.t0 = now; a.dur = 0.08 + rnd() * 0.25; a.ang = -Math.PI * (0.05 + rnd() * 0.9) + (rnd() < 0.35 ? Math.PI * 0.9 : 0); a.len = 35 + rnd() * 70 + (disBurst ? 60 : 0); a.seed = rnd() * 100; }
    }
    const ctr = apH(SP.center), sym = apH(SP.symbol);
    this.spiritSparkFrac = disBurst ? 1 : charge * 0.15 * (dd < 1.8 ? 1 : 0);
    this.spiritU = { hov, eyeL: eyeM(SP.eyeL), eyeR: eyeM(SP.eyeR), mouth: mouthM, teeth: teethM, teethA: Math.min(1, open * 2.5), glow: 1 + 1.3 * charge,
      center: [ctr[0], ctr[1], SP.radii[0] * sxx, SP.radii[1] * syy],
      arcs: c.arcs.map((a) => [a.ang, a.len, now - a.t0 < a.dur ? Math.min(1.5, sLi * (0.6 + 0.4 * rnd()) * (disBurst ? 1.4 : 1)) : 0, a.seed]),
      dis: [ring >= 0 ? SP.radii[0] * 0.98 + ring * 190 : -100, ring >= 0 ? (1 - ring) * 1.2 * Math.min(1, sD) : 0, Math.min(1.5, charge * 1.3) * Math.min(1, sD)], sym };
  }
  // ---------- Phase 6: dynamischer Streamername (lokal gerendert, ersetzt nur die Schrift-Ebene; Platte darunter ist rekonstruiert)
  // n = { text, upper, font } – leer oder „THE VIPERTV“ = Originalschrift aus Phase 1 (pixelgleich)
  async setStreamerName(n) {
    this.nameArg = n;
    const it = this.M.items.find((i) => i.id === 'name_text'); if (!it || this.gl.isContextLost()) return null; // nicht lostNow: beim Neuaufbau nach Wiederherstellung muss der Name gezeichnet werden
    it.t0 ||= it.t;
    const raw = String((n && n.text) || '').trim().slice(0, 32), up = !n || n.upper !== false;
    const text = up ? raw.toUpperCase() : raw;
    const key = JSON.stringify([text, n && n.font]);
    if (key === this.nameKey) return this.nameInfo; this.nameKey = key;
    if (!text || text === 'THE VIPERTV') { it.t = it.t0; this.nameInfo = { original: true }; return this.nameInfo; }
    const [W, H] = [it.rect[2], it.rect[3]], cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), fam = `"${(n && n.font) || 'Palatino Linotype'}", "Palatino Linotype", "Book Antiqua", Georgia, serif`;
    const maxW = W - 34, maxH = H - 18, cx = W / 2;
    // automatische Schriftanpassung: zuerst bis 80 % schmaler laufen, dann Schriftgröße verkleinern; Höhe begrenzt
    let px = 96, sx = 1, m;
    const measure = () => { g.font = `italic 700 ${px}px ${fam}`; m = g.measureText(text); return m; };
    for (let k = 0; k < 40; k++) { measure(); const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight + px * 0.08, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      sx = Math.min(1, maxW / w); if (h > maxH) { px *= maxH / h; continue; } if (sx >= 0.8) break; px *= Math.max(0.6, sx / 0.8); }
    measure();
    const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent, base = H / 2 + (asc - desc) / 2, top = base - asc, bot = base + desc;
    const off = (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;   // optische Mitte
    g.setTransform(sx, 0, 0, 1, cx, 0); g.textAlign = 'left'; g.lineJoin = 'round';
    const x0 = off;
    // 1) roter Schein + Schlagschatten  2) dunkle Kontur  3) Chrom-Verlauf  4) Lichtkante oben
    g.shadowColor = 'rgba(255,40,20,0.7)'; g.shadowBlur = 20; g.lineWidth = Math.max(6, px * 0.16); g.strokeStyle = '#200404'; g.strokeText(text, x0, base + 1);
    g.shadowColor = 'rgba(0,0,0,0.9)'; g.shadowBlur = 8; g.shadowOffsetY = 4; g.lineWidth = Math.max(5, px * 0.13); g.strokeStyle = '#120304'; g.strokeText(text, x0, base);
    g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
    const gr = g.createLinearGradient(0, top, 0, bot);
    for (const [o, c] of [[0, '#ffffff'], [0.3, '#eef1f5'], [0.47, '#a8afba'], [0.53, '#5c626d'], [0.62, '#c3c9d2'], [0.86, '#f6f8fa'], [1, '#8d939d']]) gr.addColorStop(o, c);
    g.fillStyle = gr; g.fillText(text, x0, base);
    g.lineWidth = Math.max(1.5, px * 0.04); g.strokeStyle = gr; g.strokeText(text, x0, base);   // kräftigere Strichstärke wie die Originalschrift
    g.save(); g.beginPath(); g.rect(-W, top - 2, W * 3, (bot - top) * 0.42); g.clip();
    g.lineWidth = Math.max(1, px * 0.018); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.strokeText(text, x0, base - 1); g.restore();
    g.lineWidth = Math.max(1, px * 0.012); g.strokeStyle = 'rgba(40,6,6,0.7)'; g.strokeText(text, x0, base);
    const bmp = await createImageBitmap(cv, { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
    const gl = this.gl, t = it.t !== it.t0 ? it.t : gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); bmp.close();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    it.t = t;
    this.nameInfo = { original: false, text, fontPx: +px.toFixed(1), scaleX: +sx.toFixed(3), width: +((m.actualBoundingBoxLeft + m.actualBoundingBoxRight) * sx).toFixed(1), height: +(asc + desc).toFixed(1), box: [maxW, maxH] };
    return this.nameInfo;
  }
  // ---------- Phase 5: Drachen, Krone, Rahmen, königliche Aufladung
  updateRoyal(now, dt) {
    const DG = this.M.dragon; if (!DG) return;
    const S = (k) => this.S(k), rnd = Math.random, rt = this.rt;
    const env = (d, a, h, rel) => d < 0 ? 0 : d < a ? Math.sin(d / a * Math.PI / 2) ** 2 : d < a + h ? 1 : d < a + h + rel ? Math.cos((d - a - h) / rel * Math.PI / 2) ** 2 : 0;
    const side0 = (k) => ({ raiseAt: -99, roarAt: -99, fireAt: -99, blinkAt: -9, nextBlink: now + 2 + rnd() * 4, nextRoar: now + 6 + rnd() * 10, nextFire: now + 12 + rnd() * 14, nextRaise: now + 4 + rnd() * 8, ph: k * 2.1 + rnd(), goldPh: k * 0.5 });
    const ry = this.roy ||= { sides: { left: side0(0), right: side0(1) }, chargeAt: -99, nextCharge: now + 40, fired: true, burstUntil: -9, arcs: {} };
    // königliche Aufladung (2,4 s) -> Entladung
    const sC = Math.min(1, S('royalCharge'));
    if (sC > 0 && now > ry.nextCharge) { ry.chargeAt = now; ry.fired = false; ry.nextCharge = now + 50 + rnd() * 30; }
    const cd = now - ry.chargeAt;
    const charge = (cd >= 0 && cd < 2.4 ? (cd / 2.4) ** 1.5 : 0) * sC;
    const flash = (cd >= 2.4 && cd < 3.6 ? Math.exp(-(cd - 2.4) * 4.5) : 0) * sC;
    const rp = (cd - 2.4) / 1.5, ringR = 20 + rp * 520, ringA = cd >= 2.4 && rp < 1 ? (1 - rp) * 1.3 * sC : 0;
    if (!ry.fired && cd >= 2.4) { ry.fired = true; if (sC > 0) { ry.burstUntil = now + 0.9; for (const k of ['left', 'right']) ry.sides[k].fireAt = now; } }
    const burst = now < ry.burstUntil ? 1 : 0;
    // Drachen
    const dr = {};
    for (const k of ['left', 'right']) {
      const sd = ry.sides[k], D = DG[k], m = k === 'left' ? 1 : -1, ph = sd.ph;
      if (S('dragonHead') > 0 && now > sd.nextRaise) { sd.raiseAt = now; sd.nextRaise = now + 9 + rnd() * 12; }
      if (S('dragonJaw') > 0 && now > sd.nextRoar) { sd.roarAt = now; sd.nextRoar = now + 8 + rnd() * 12; }
      if (S('dragonFire') > 0 && now > sd.nextFire) { sd.fireAt = now; sd.nextFire = now + 16 + rnd() * 18; }
      if (S('dragonEyes') > 0 && now > sd.nextBlink) { sd.blinkAt = now; sd.nextBlink = now + 3 + rnd() * 5; }
      const raise = env(now - sd.raiseAt, 0.6, 1.2, 0.9), roar = env(now - sd.roarAt, 0.25, 1.0, 0.6), fdt = now - sd.fireAt;
      const fireE = env(fdt, 0.25, 1.6, 0.7) * Math.min(1, S('dragonFire'));
      const th = rt.dragonHead.t, tj = rt.dragonJaw.t;
      const headA = m * S('dragonHead') * (0.016 * Math.sin(th * 0.45 + ph) + 0.008 * Math.sin(th * 1.13 + ph * 2) + 0.055 * raise + 0.028 * fireE);
      const sJ = Math.min(1.5, S('dragonJaw')), jawA = -m * Math.min(0.14, sJ * (0.012 + 0.012 * Math.sin(tj * 0.8 + ph) + 0.1 * roar) + (sJ > 0 ? 0.085 * fireE : 0)); // max. 8°
      const bl = now - sd.blinkAt, lid = (bl < 0 ? 0 : bl < 0.09 ? bl / 0.09 : bl < 0.14 ? 1 : bl < 0.28 ? 1 - (bl - 0.14) / 0.14 : 0) * Math.min(1, S('dragonEyes'));
      const eyeGlow = S('dragonEyes') * (0.3 + 0.2 * Math.sin(rt.dragonEyes.t * 2.2 + ph)) + 1.2 * this.boostOf('dragonEyes', now) * Math.min(1, S('dragonEyes')) + 1.5 * charge + 0.8 * fireE + 1.2 * flash;
      sd.goldPh += dt * this.state.effects.dragonGold.speed * 0.09 * (1 + 3 * this.boostOf('dragonGold', now)) * (S('dragonGold') > 0 ? 1 : 0);
      // Maul folgt dem Kopf (Drehung um das Halsgelenk)
      const c0 = Math.cos(headA), s0 = Math.sin(headA), vx = D.mouth[0] - D.neck[0], vy = D.mouth[1] - D.neck[1];
      const mouth = [D.neck[0] + c0 * vx - s0 * vy, D.neck[1] + s0 * vx + c0 * vy + 3];
      dr[k] = { headA, jawA, lid, eyeGlow, goldS: S('dragonGold'), goldPos: (sd.goldPh + (k === 'left' ? 0 : 0.45)) % 1, charge, fire: fireE, fireLen: 0.55 + 0.45 * Math.min(1, Math.max(0, fdt) / 0.45), mouth, m };
    }
    // Rahmenblitze (nur auf den drei Leisten)
    const sL = S('frameLightning');
    for (const it of this.M.items) { if (it.fx !== 'frame' || it.id.includes('corner')) continue;
      const A = ry.arcs[it.id] ||= [0, 1, 2].map(() => ({ t0: -9, dur: 0, x0: 0, x1: 0, y: 0 }));
      for (const a of A) if (sL > 0 && now - a.t0 > a.dur && rnd() < dt * (0.12 * sL + burst * 9 + this.boostOf('frameLightning', now) * 2.5 + charge * 1.5)) {
        const len = 80 + rnd() * 220, x = rnd() * (1080 - len); a.t0 = now; a.dur = 0.1 + rnd() * 0.28; a.x0 = x; a.x1 = x + len; a.y = it.rect[1] + it.rect[3] * (0.35 + rnd() * 0.3); }
      it.arcs = new Float32Array(A.flatMap((a) => [a.x0, a.x1, a.y, now - a.t0 < a.dur ? Math.min(1.5, sL * (0.6 + 0.5 * rnd())) : 0])); }
    this.royU = { dr, charge, flash, ringR, ringA, burst };
  }
  setRig(u, it) {
    const gl = this.gl, R = this.M.rig, g = this.rig;
    gl.uniformMatrix3fv(u.uBone, false, g.bones);
    gl.uniform4f(u.uHead, ...R.head); gl.uniform4f(u.uArm, ...R.arm); gl.uniform4f(u.uRig, R.armR, R.armFall, R.headFall, R.rootY);
    gl.uniform4f(u.uSh1, ...R.sh1, 0); gl.uniform4f(u.uSh2, ...R.sh2, 0); gl.uniform2f(u.uLift, ...g.lift); gl.uniform2f(u.uAttach, ...R.ribbonAttach);
    gl.uniform1i(u.uForce, it.params.force); gl.uniform1i(u.uWindL, it.params.wind);
  }
  drawItem(it, now, wind, shipS) {
    const gl = this.gl;
    if (this.skip(it)) return;
    const pr = this.progs[it.kind === 'plate' || it.fx === 'patch' ? 'plate' : it.fx]; this.use(pr); const u = pr.u;
    this.setCommon(pr, it);
    const eff = it.effect, S = eff ? this.S(eff) : 0, B = eff ? this.boostOf(eff, now) : 0;
    gl.uniform1f(u.uT, eff ? this.rt[eff].t : 0); gl.uniform1f(u.uS, S); gl.uniform1f(u.uB, B); gl.uniform1f(u.uWind, S > 0 ? wind : 0);
    if (it.fx === 'patch' && !(it.params.gate || ['ships']).some((k) => this.S(k) > 0)) return;
    gl.uniform1f(u.uAlpha, 1);
    gl.uniform4f(u.uP, 0, 0, 0, 0); gl.uniform2f(u.uOff, 0, 0); gl.uniform2f(u.uPivot, 0, 0); gl.uniform1f(u.uRot, 0);
    if (it.fx === 'windows') { const S2 = this.S('torches'); gl.uniform1f(u.uS2, S2); gl.uniform1f(u.uB2, this.boostOf('torches', now)); gl.uniform1f(u.uT2, this.rt.torches.t); }
    if (it.fx === 'cloud' || it.fx === 'mist') gl.uniform4f(u.uP, it.params.depth, it.fx === 'mist' ? -0.12 : 0.05, 0, 0);
    if (it.fx === 'halo') gl.uniform4f(u.uP, it.params.center[0], it.params.center[1], it.params.radius, 0);
    if (it.fx === 'sun') gl.uniform4f(u.uP, it.params.center[0], it.params.center[1], 0, 0);
    if (it.fx === 'cloth') gl.uniform4f(u.uP, it.params.top, it.params.bottom, it.rect[0] * 0.013, 0);
    if (it.fx === 'sway') gl.uniform4f(u.uP, it.params.amp, 0, 0, 0);
    if (it.fx === 'horse') { const h = this.horseU, Sm = this.S('horseMane');
      gl.uniform4f(u.uHB, ...h.HB); gl.uniform4f(u.uHL, ...h.HL); gl.uniform4f(u.uHP1, ...h.HP1); gl.uniform4f(u.uHP2, ...h.HP2); gl.uniform4f(u.uHP3, ...h.HP3);
      gl.uniform1f(u.uS, Sm); gl.uniform1f(u.uT, this.rt.horseMane.t); gl.uniform1f(u.uB, this.boostOf('horseMane', now)); gl.uniform1f(u.uWind, Sm > 0 ? wind : 0); }
    if (it.fx === 'spirit') { const s = this.spiritU, prt = it.params.part;
      gl.uniformMatrix3fv(u.uHov, false, s.hov);
      gl.uniformMatrix3fv(u.uPartM, false, prt === 1 ? s.eyeL : prt === 2 ? s.eyeR : prt === 3 ? s.mouth : prt === 4 ? s.teeth : [1, 0, 0, 0, 1, 0, 0, 0, 1]);
      gl.uniform4f(u.uP, prt === 1 || prt === 2 ? s.glow : 1, 0, 0, 0);
      if (prt === 4) { if (s.teethA <= 0.001) return; gl.uniform1f(u.uAlpha, s.teethA); } }
    if (it.fx === 'smoke' || it.fx === 'spfx') { const s = this.spiritU; gl.uniform4f(u.uQ, ...s.center); gl.uniform4f(u.uP, it.params.front || 0, 0, 0, 0);
      if (it.fx === 'smoke' && this.S('spiritSmoke') <= 0) return;
      if (it.fx === 'spfx') { gl.uniform4fv(u.uArc, new Float32Array(s.arcs.flat())); gl.uniform4f(u.uKB, ...s.dis, 0); gl.uniform4f(u.uK, ...s.sym, 0, 0); } }
    if (it.fx === 'dragon') { const d = this.royU.dr[it.params.side];
      gl.uniform4f(u.uHB, d.headA, d.jawA, 0, 0); gl.uniform4f(u.uHP1, ...it.params.neck, ...it.params.hinge);
      gl.uniform4f(u.uQ, it.params.eye[0] - it.rect[0], it.params.eye[1] - it.rect[1], it.params.eyeR, d.lid); gl.uniform4f(u.uK, d.eyeGlow, d.goldS, d.goldPos, d.charge); gl.uniform1f(u.uT, this.rt.dragonGold.t); }
    if (it.fx === 'fire') { const d = this.royU.dr[it.params.side]; if (d.fire <= 0.001) return;
      gl.uniform4f(u.uQ, ...d.mouth, d.m, d.fire); gl.uniform4f(u.uK, this.rt.dragonFire.t + (d.m > 0 ? 0 : 17.3), d.fireLen, 0, 0); }
    if (it.fx === 'royal') { const R = this.royU;
      gl.uniform4f(u.uP, it.params.kind, ...it.params.star); gl.uniform4f(u.uQ, 0, 0, 0, it.params.seed || 0); gl.uniform4f(u.uK, R.charge, R.flash, 0, 0); }
    if (it.fx === 'frame') { const R = this.royU, sE = this.S('frameEnergy'), sL = this.S('frameLightning');
      if (sE <= 0 && sL <= 0 && R.charge <= 0 && R.flash <= 0) return;
      gl.uniform4f(u.uP, it.params.dir, sE, sL, 0); gl.uniform4f(u.uQ, this.rt.frameEnergy.t, this.boostOf('frameEnergy', now), R.charge, R.flash);
      gl.uniform4fv(u.uArc, it.arcs || new Float32Array(12)); }
    if (it.fx === 'royalfx') { const R = this.royU; if (R.charge <= 0 && R.flash <= 0 && R.ringA <= 0) return;
      gl.uniform4f(u.uQ, ...it.params.gem, R.charge, R.flash); gl.uniform4f(u.uK, R.ringR, R.ringA, this.rt.royalCharge.t, 0); }
    if (it.fx === 'musa' || it.fx === 'eye' || it.fx === 'katana') {
      this.setRig(u, it); const g = this.rig;
      const wk = it.params.wind === 1 ? 'musaHair' : it.params.wind === 2 ? 'musaRibbons' : null;
      const Sw = wk ? this.S(wk) : 0;
      gl.uniform1f(u.uS, Sw); gl.uniform1f(u.uT, wk ? this.rt[wk].t : 0); gl.uniform1f(u.uB, wk ? this.boostOf(wk, now) : 0); gl.uniform1f(u.uWind, Sw > 0 ? wind : 0);
      if (it.fx === 'musa') { gl.uniform4f(u.uP, it.params.glint, 0, 0, 0); gl.uniform1f(u.uS2, this.S('musaArmor')); gl.uniform1f(u.uT2, this.musa.armPh); gl.uniform1f(u.uB2, this.boostOf('musaArmor', now)); }
      if (it.fx === 'eye') { gl.uniform4f(u.uP, g.gaze[0], g.gaze[1], g.blink, 0); gl.uniform4f(u.uQ, ...this.M.rig.eye); }
      if (it.fx === 'katana') { const b = it.params.blade;
        gl.uniform4f(u.uQ, b.A[0], b.A[1], b.B[0], b.B[1]); gl.uniform4f(u.uP, b.hw, 0, 0, 0);
        gl.uniform4f(u.uK, g.runes[0], g.light[0], g.glint[0], g.charge[0]); gl.uniform4f(u.uKt, g.runes[1], g.light[1], g.glint[1], g.charge[1]);
        gl.uniform4f(u.uKB, g.runes[2], g.light[2], g.glint[2], 0); }
    }
    if (it.fx === 'ship') {
      const s = this.ships[it.id], t = this.rt.ships.t;
      let off = 0, alpha = 1;
      if (shipS > 0) {
        const m = (s.dist + s.s0) % s.span;            // 0 = Einfahrt rechts (hinter dem Schwarzgeist) … span = Ausfahrt links (hinter dem Hafen)
        off = s.s0 - m;
        const sm = (x) => x * x * (3 - 2 * x);
        const fadeIn = sm(Math.min(1, m / 45)), fadeOut = sm(Math.min(1, (s.span - m) / 80));
        alpha = Math.min(fadeIn, fadeOut);
      }
      const k = Math.min(1, shipS) * it.params.front;
      const bob = Math.sin(t * 1.15 + s.phase) * 0.8 * k, rot = Math.sin(t * 0.9 + s.phase * 1.7) * 0.011 * k;
      gl.uniform2f(u.uOff, off, bob); gl.uniform2f(u.uPivot, ...it.params.pivot); gl.uniform1f(u.uRot, rot);
      gl.uniform4f(u.uP, s.phase, 0, 0, 0); gl.uniform1f(u.uAlpha, alpha);
    }
    this.bindTex(0, it.t); this.bindTex(1, it.ta || this.white); this.bindTex(2, it.tf || this.white); this.bindTex(3, it.tl || this.white);
    this.blend(it.blend === 'add');
    gl.bindVertexArray(it.vao); gl.drawElements(gl.TRIANGLES, it.n, gl.UNSIGNED_INT, 0);
  }
  // Phase 7 · Messwerkzeug: GPU-Zeit je Ebene/Partikelsystem über n Bilder (nur mit ?gpu=1, wird im Betrieb nie aufgerufen)
  async profileItems(n = 60) {
    const gl = this.gl, tq = this.tq; if (!tq) return null;
    const acc = new Map(), origI = this.drawItem, origP = this.drawParticles, pend = [];
    const wrap = (key, fn) => { const q = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, q); fn(); gl.endQuery(tq.TIME_ELAPSED_EXT); pend.push([key, q]); };
    this.drawItem = function (it, ...a) { wrap(it.id + ' [' + (it.fx || it.kind || 'plate') + ']', () => origI.call(this, it, ...a)); };
    this.drawParticles = function (s, ...a) { wrap('P:' + s.id, () => origP.call(this, s, ...a)); };
    const savedTq = this.tq; this.tq = null; // Gesamtmessung pausieren (Abfragen dürfen sich nicht überlappen)
    for (let i = 0; i < n; i++) { this.frame(performance.now()); await new Promise((r) => requestAnimationFrame(r)); }
    this.drawItem = origI; this.drawParticles = origP; this.tq = savedTq;
    await new Promise((r) => setTimeout(r, 300));
    for (const [k, q] of pend) { if (gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) acc.set(k, (acc.get(k) || 0) + gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(q); }
    return [...acc].map(([k, v]) => [k, +(v / n).toFixed(3)]).sort((a, b) => b[1] - a[1]);
  }
  drawParticles(s, now, wind) {
    const S = this.S(s.effect); if (S <= 0) return;
    const gl = this.gl, pr = this.pprog, u = pr.u;
    const B = this.boostOf(s.effect, now);
    // sichtbarer Anteil: Grundanteil 55 % (ULTRA mehr), Testschub bis 100 %
    const q = QUALITY[this.quality].particles;      // LOW: weniger, ULTRA: mehr Partikel (Puffergröße skaliert mit)
    const frac = s.frac ? s.frac() : Math.min(1, 0.55 * Math.min(q, 1) * Math.min(1.5, S) + B * 0.6);
    // nur der sichtbare Anteil: Partikel i ist sichtbar, wenn (i+0.5)/count <= frac (aSeed.w steigt mit i) -> Rest nicht zeichnen
    const n = Math.min(s.count, Math.ceil(frac * s.count + 0.5)); if (n <= 0 || frac <= 0) return;
    this.use(pr);  // erst Programm aktivieren, dann Uniforms setzen
    gl.uniform1f(u.uT, this.rt[s.timeFrom || s.effect].t); gl.uniform1f(u.uS, Math.min(1.5, S)); gl.uniform1f(u.uB, B); gl.uniform1f(u.uWind, wind);
    gl.uniform1f(u.uFrac, frac); gl.uniform1i(u.uKind, s.kind); gl.uniform1f(u.uVar, s.variant || 0); gl.uniform1i(u.uEmN, s.emN); gl.uniform4fv(u.uEm, s.emArr);
    this.blend(s.blend === 'add');
    gl.bindVertexArray(s.vao); gl.drawArrays(gl.POINTS, 0, n);
  }
  stats() {
    const p = this.perf, dt = [...p.dt].sort((a, b) => a - b), cpu = [...p.cpu].sort((a, b) => a - b), q = (a, f) => a.length ? +a[Math.min(a.length - 1, Math.floor(a.length * f))].toFixed(2) : 0;
    const mean = dt.length ? dt.reduce((a, b) => a + b, 0) / dt.length : 0;
    return { quality: this.quality, renderer: p.renderer, frames: p.frames, fps: mean ? +(1000 / mean).toFixed(1) : 0, dtP50: q(dt, 0.5), dtP95: q(dt, 0.95), dtP99: q(dt, 0.99), dtMax: q(dt, 1), cpuP50: q(cpu, 0.5), cpuP99: q(cpu, 0.99), glErrors: p.glErrors, contextLost: p.lost, particles: this.particleBudget,
      ...(p.gpu ? (() => { const g = [...p.gpu].sort((a, b) => a - b); return { gpuP50: q(g, 0.5), gpuP95: q(g, 0.95), gpuMax: q(g, 1), gpuN: g.length }; })() : {}), load: p.load };
  }
}
window.BDO_GL = { Engine, EFFECTS, QUALITY, defaultState };
})();
