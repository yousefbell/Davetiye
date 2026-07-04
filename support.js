<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Jost:wght@300;400;500&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>
  *{ margin:0; padding:0; box-sizing:border-box; }
  html,body{ background:#111; -webkit-font-smoothing:antialiased; overflow:hidden; }
  @keyframes floatCue{ 0%,100%{ transform:translateY(0); opacity:.5 } 50%{ transform:translateY(7px); opacity:1 } }
  @keyframes riseIn{ from{ opacity:0; transform:translateY(26px) } to{ opacity:1; transform:translateY(0) } }
</style>
</helmet>

<div style="position:fixed; inset:0; background:#111; font-family:'Jost',sans-serif; color:#fff; overflow:hidden;">

  <!-- Shared, unmodified photo background on EVERY screen -->
  <div style="position:absolute; inset:0; background-image:url('hero.jpg'); background-size:cover; background-position:center; z-index:0;"></div>

  <!-- ================= SCREEN 1 — HERO ================= -->
  <div data-screen="0" style="position:absolute; inset:0; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:56px 30px; opacity:{{ op0 }}; pointer-events:{{ pe0 }}; transition:opacity .9s ease;">
    <div style="position:absolute; inset:0; background:radial-gradient(115% 70% at 50% 47%,rgba(20,16,10,.52) 0%,rgba(20,16,10,.34) 42%,rgba(20,16,10,.5) 100%);"></div>
    <div key="{{ k0 }}" style="position:relative; display:flex; flex-direction:column; align-items:center; gap:22px; animation:riseIn 1s ease both; text-shadow:0 2px 20px rgba(0,0,0,.55);">
      <div style="width:52px; height:1px; background:linear-gradient(90deg,transparent,rgba(233,212,168,.95),transparent);"></div>
      <div style="font-family:'Great Vibes',cursive; font-size:clamp(58px,18vw,92px); line-height:.95; color:#fff; text-shadow:0 3px 26px rgba(0,0,0,.45);">Nizar &amp; İlham</div>
      <div style="font-family:'Cormorant Garamond',serif; font-weight:500; font-size:clamp(19px,5.5vw,26px); letter-spacing:.44em; text-transform:uppercase; color:#f3ead6; padding-left:.44em; text-shadow:0 2px 14px rgba(0,0,0,.5);">Nişan Daveti</div>
      <div style="display:flex; align-items:center; gap:12px; padding:9px 20px; border-radius:40px; background:rgba(20,16,10,.34); border:1px solid rgba(233,212,168,.4); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); text-shadow:0 2px 14px rgba(0,0,0,.7);">
        <span style="width:20px; height:1px; background:rgba(233,212,168,.9);"></span>
        <span style="font-family:'Cormorant Garamond',serif; font-size:clamp(16px,4.6vw,20px); letter-spacing:.18em; color:#fff;">11 Temmuz 2026</span>
        <span style="width:20px; height:1px; background:rgba(233,212,168,.9);"></span>
      </div>
    </div>
    <button onClick="{{ next }}" style="position:relative; margin-top:44px; cursor:pointer; font-family:'Jost',sans-serif; font-size:14px; letter-spacing:.24em; text-transform:uppercase; color:#fff; padding:17px 40px; border-radius:44px; border:1px solid rgba(233,212,168,.7); background:rgba(255,255,255,.14); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); box-shadow:0 12px 38px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.35); transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .5s;" style-hover="transform:translateY(-3px); background:rgba(255,255,255,.24)" style-active="transform:scale(.94)">Davetiyeyi Aç</button>
    <div style="position:absolute; bottom:26px; left:50%; transform:translateX(-50%); color:rgba(255,255,255,.7); font-size:22px; animation:floatCue 2.2s ease-in-out infinite;">︾</div>
  </div>

  <!-- ================= SCREEN 2 — VERSE ================= -->
  <div data-screen="1" style="position:absolute; inset:0; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:60px 30px 118px; opacity:{{ op1 }}; pointer-events:{{ pe1 }}; transition:opacity .9s ease;">
    <div style="position:absolute; inset:0; background:linear-gradient(180deg,rgba(18,14,9,.62),rgba(18,14,9,.5) 40%,rgba(18,14,9,.66));"></div>
    <div key="{{ k1 }}" style="position:relative; display:flex; flex-direction:column; align-items:center; gap:26px; max-width:600px; animation:riseIn 1s ease both;">
      <div style="font-family:'Cormorant Garamond',serif; font-style:italic; font-size:clamp(16px,4.4vw,19px); letter-spacing:.06em; color:#f3ead6;">Rahmân ve Rahîm olan Allah'ın adıyla</div>
      <div dir="rtl" lang="ar" style="font-family:'Amiri',serif; font-size:clamp(24px,7vw,32px); color:#fff; text-shadow:0 2px 16px rgba(0,0,0,.4);">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <div style="display:flex; align-items:center; gap:16px; width:150px;">
        <span style="flex:1; height:1px; background:linear-gradient(90deg,transparent,rgba(233,212,168,.7));"></span>
        <span style="color:#E9D4A8; font-size:10px;">◆</span>
        <span style="flex:1; height:1px; background:linear-gradient(90deg,rgba(233,212,168,.7),transparent);"></span>
      </div>
      <p dir="rtl" lang="ar" style="font-family:'Amiri',serif; font-size:clamp(21px,5.8vw,27px); line-height:2.1; color:#fff; text-shadow:0 2px 16px rgba(0,0,0,.4);">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
      <p style="font-family:'Cormorant Garamond',serif; font-style:italic; font-size:clamp(17px,4.8vw,21px); line-height:1.75; color:#f0ead9; max-width:520px;">"Kaynaşmanız için size kendi cinsinizden eşler yaratıp aranızda sevgi ve merhamet var etmesi de O'nun varlığının delillerindendir."</p>
      <div style="font-family:'Cormorant Garamond',serif; font-size:15px; letter-spacing:.2em; text-transform:uppercase; color:#E9D4A8;">Rûm Sûresi · 21. Âyet</div>
    </div>
    <button onClick="{{ next }}" style="position:absolute; bottom:44px; cursor:pointer; font-family:'Jost',sans-serif; font-size:14px; letter-spacing:.24em; text-transform:uppercase; color:#fff; padding:15px 40px; border-radius:44px; border:1px solid rgba(233,212,168,.7); background:rgba(255,255,255,.14); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); box-shadow:0 12px 38px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.35); transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .5s;" style-hover="transform:translateY(-3px); background:rgba(255,255,255,.24)" style-active="transform:scale(.94)">Devam Et</button>
  </div>

  <!-- ================= SCREEN 3 — FAMILIES ================= -->
  <div data-screen="2" style="position:absolute; inset:0; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:60px 30px 118px; opacity:{{ op2 }}; pointer-events:{{ pe2 }}; transition:opacity .9s ease;">
    <div style="position:absolute; inset:0; background:linear-gradient(180deg,rgba(18,14,9,.6),rgba(18,14,9,.46) 40%,rgba(18,14,9,.64));"></div>
    <div key="{{ k2 }}" style="position:relative; display:flex; flex-direction:column; align-items:center; gap:24px; animation:riseIn 1s ease both;">
      <div style="font-family:'Cormorant Garamond',serif; font-size:clamp(23px,6.2vw,30px); letter-spacing:.05em; color:#fff; text-shadow:0 2px 14px rgba(0,0,0,.4);">Ailelerimizin Katılımıyla</div>
      <div style="width:44px; height:1px; background:linear-gradient(90deg,transparent,rgba(233,212,168,.85),transparent);"></div>
      <div style="display:flex; flex-direction:column; align-items:center; gap:12px; margin-top:4px;">
        <div style="font-family:'Cormorant Garamond',serif; font-size:21px; letter-spacing:.05em; color:#f0ead9;">Recep</div>
        <div style="color:#E9D4A8; font-size:14px; opacity:.8;">↓</div>
        <div style="font-family:'Great Vibes',cursive; font-size:46px; color:#fff; line-height:.9; text-shadow:0 2px 16px rgba(0,0,0,.45);">Nizar</div>
        <div style="color:#E9D4A8; font-size:22px; margin:4px 0;">♡</div>
        <div style="font-family:'Great Vibes',cursive; font-size:46px; color:#fff; line-height:.9; text-shadow:0 2px 16px rgba(0,0,0,.45);">İlham</div>
        <div style="color:#E9D4A8; font-size:14px; opacity:.8;">↑</div>
        <div style="font-family:'Cormorant Garamond',serif; font-size:21px; letter-spacing:.05em; color:#f0ead9;">Mustafa</div>
      </div>
      <div style="font-family:'Cormorant Garamond',serif; font-style:italic; letter-spacing:.16em; text-transform:uppercase; font-size:14px; color:#E9D4A8; margin-top:6px;">Nişanlanıyor</div>
      <p style="font-family:'Cormorant Garamond',serif; font-style:italic; font-size:clamp(17px,4.8vw,20px); line-height:1.7; color:#f0ead9; max-width:440px; margin-top:2px;">"Bu özel günümüzde sizleri de aramızda görmekten mutluluk duyarız."</p>
    </div>
    <button onClick="{{ next }}" style="position:absolute; bottom:44px; cursor:pointer; font-family:'Jost',sans-serif; font-size:14px; letter-spacing:.24em; text-transform:uppercase; color:#fff; padding:15px 40px; border-radius:44px; border:1px solid rgba(233,212,168,.7); background:rgba(255,255,255,.14); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); box-shadow:0 12px 38px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.35); transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .5s;" style-hover="transform:translateY(-3px); background:rgba(255,255,255,.24)" style-active="transform:scale(.94)">İlerle</button>
  </div>

  <!-- ================= SCREEN 4 — DETAILS ================= -->
  <div data-screen="3" style="position:absolute; inset:0; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:56px 30px 118px; opacity:{{ op3 }}; pointer-events:{{ pe3 }}; transition:opacity .9s ease;">
    <div style="position:absolute; inset:0; background:linear-gradient(180deg,rgba(18,14,9,.64),rgba(18,14,9,.52) 40%,rgba(18,14,9,.68));"></div>
    <div key="{{ k3 }}" style="position:relative; display:flex; flex-direction:column; align-items:center; gap:18px; width:100%; max-width:420px; animation:riseIn 1s ease both;">
      <div style="font-family:'Cormorant Garamond',serif; font-size:clamp(24px,6.4vw,32px); letter-spacing:.05em; color:#fff; text-shadow:0 2px 14px rgba(0,0,0,.4);">Merasim Detayları</div>
      <div style="display:flex; align-items:center; gap:16px;">
        <span style="width:40px; height:1px; background:linear-gradient(90deg,transparent,rgba(233,212,168,.8));"></span>
        <span style="font-family:'Great Vibes',cursive; font-size:34px; color:#E9D4A8; line-height:1;">İ &amp; N</span>
        <span style="width:40px; height:1px; background:linear-gradient(90deg,rgba(233,212,168,.8),transparent);"></span>
      </div>
      <div style="width:100%; display:flex; flex-direction:column; gap:12px; margin-top:4px;">
        <div style="display:flex; align-items:center; gap:16px; text-align:left; padding:15px 20px; border-radius:18px; background:rgba(255,255,255,.13); border:1px solid rgba(233,212,168,.35); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);">
          <span style="font-size:19px;">📅</span>
          <div><div style="font-family:'Jost',sans-serif; font-size:10px; letter-spacing:.24em; text-transform:uppercase; color:#E9D4A8; margin-bottom:2px;">Tarih</div><div style="font-family:'Cormorant Garamond',serif; font-size:18px; color:#fff;">11 Temmuz 2026 · Cumartesi</div></div>
        </div>
        <div style="display:flex; align-items:center; gap:16px; text-align:left; padding:15px 20px; border-radius:18px; background:rgba(255,255,255,.13); border:1px solid rgba(233,212,168,.35); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);">
          <span style="font-size:19px;">🕒</span>
          <div><div style="font-family:'Jost',sans-serif; font-size:10px; letter-spacing:.24em; text-transform:uppercase; color:#E9D4A8; margin-bottom:2px;">Saat</div><div style="font-family:'Cormorant Garamond',serif; font-size:18px; color:#fff;">18.00 Akşam</div></div>
        </div>
        <div style="display:flex; align-items:center; gap:16px; text-align:left; padding:15px 20px; border-radius:18px; background:rgba(255,255,255,.13); border:1px solid rgba(233,212,168,.35); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);">
          <span style="font-size:19px;">📍</span>
          <div><div style="font-family:'Jost',sans-serif; font-size:10px; letter-spacing:.24em; text-transform:uppercase; color:#E9D4A8; margin-bottom:2px;">Mekân</div><div style="font-family:'Cormorant Garamond',serif; font-size:18px; color:#fff;">Serkan Düğün Salonu</div></div>
        </div>
        <div style="display:flex; align-items:flex-start; gap:16px; text-align:left; padding:15px 20px; border-radius:18px; background:rgba(255,255,255,.13); border:1px solid rgba(233,212,168,.35); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);">
          <span style="font-size:19px;">📌</span>
          <div style="flex:1;"><div style="font-family:'Jost',sans-serif; font-size:10px; letter-spacing:.24em; text-transform:uppercase; color:#E9D4A8; margin-bottom:2px;">Adres</div><div style="font-family:'Cormorant Garamond',serif; font-size:17px; line-height:1.45; color:#fff;">Zeybek Mah. · Selimiye Cd.<br>35190 Konak / İzmir</div>
          <a href="{{ mapsUrl }}" target="_blank" rel="noopener" style="display:inline-block; margin-top:8px; text-decoration:none; font-family:'Jost',sans-serif; font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:#E9D4A8; border-bottom:1px solid rgba(233,212,168,.5); padding-bottom:2px;">Konuma Git →</a></div>
        </div>
      </div>
    </div>
    <button onClick="{{ next }}" style="position:absolute; bottom:44px; cursor:pointer; font-family:'Jost',sans-serif; font-size:14px; letter-spacing:.24em; text-transform:uppercase; color:#fff; padding:15px 40px; border-radius:44px; border:1px solid rgba(233,212,168,.7); background:rgba(255,255,255,.14); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); box-shadow:0 12px 38px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.35); transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .5s;" style-hover="transform:translateY(-3px); background:rgba(255,255,255,.24)" style-active="transform:scale(.94)">Devam Et</button>
  </div>

  <!-- ================= SCREEN 5 — CLOSING ================= -->
  <div data-screen="4" style="position:absolute; inset:0; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:60px 30px 118px; opacity:{{ op4 }}; pointer-events:{{ pe4 }}; transition:opacity .9s ease;">
    <div style="position:absolute; inset:0; background:radial-gradient(120% 80% at 50% 46%,rgba(18,14,9,.5) 0%,rgba(18,14,9,.34) 45%,rgba(18,14,9,.6) 100%);"></div>
    <div key="{{ k4 }}" style="position:relative; display:flex; flex-direction:column; align-items:center; gap:26px; max-width:520px; animation:riseIn 1s ease both;">
      <div style="width:52px; height:1px; background:linear-gradient(90deg,transparent,rgba(233,212,168,.95),transparent);"></div>
      <div style="font-family:'Cormorant Garamond',serif; font-size:clamp(30px,8vw,42px); letter-spacing:.04em; color:#fff; text-shadow:0 2px 18px rgba(0,0,0,.45);">Dualarınızla</div>
      <p style="font-family:'Cormorant Garamond',serif; font-size:clamp(18px,5vw,22px); line-height:1.75; color:#f3ead6;">"Bu mutlu günümüzde bizleri yalnız bırakmayın."</p>
      <p style="font-family:'Cormorant Garamond',serif; font-style:italic; font-size:clamp(17px,4.6vw,20px); line-height:1.75; color:#e6dcc6;">"Rabbim birlikteliklerini hayırlı ve mübarek eylesin."</p>
      <div style="font-family:'Great Vibes',cursive; font-size:clamp(46px,13vw,64px); color:#fff; line-height:1; margin-top:6px; text-shadow:0 2px 18px rgba(0,0,0,.45);">İ &amp; N</div>
      <div style="font-family:'Cormorant Garamond',serif; font-size:15px; letter-spacing:.28em; color:#E9D4A8;">11.07.2026</div>
    </div>
    <button onClick="{{ restart }}" style="position:absolute; bottom:44px; cursor:pointer; font-family:'Jost',sans-serif; font-size:14px; letter-spacing:.24em; text-transform:uppercase; color:#fff; padding:15px 40px; border-radius:44px; border:1px solid rgba(233,212,168,.7); background:rgba(255,255,255,.14); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); box-shadow:0 12px 38px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.35); transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .5s;" style-hover="transform:translateY(-3px); background:rgba(255,255,255,.24)" style-active="transform:scale(.94)">Baştan İzle</button>
  </div>

  <!-- progress dots -->
  <div style="position:absolute; top:20px; left:50%; transform:translateX(-50%); z-index:20; display:flex; gap:9px;">
    <sc-for list="{{ dots }}" as="d" hint-placeholder-count="5">
      <span style="width:{{ d.w }}; height:6px; border-radius:6px; background:{{ d.bg }}; transition:all .5s ease;"></span>
    </sc-for>
  </div>

</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props="{&quot;$preview&quot;:{&quot;width&quot;:390,&quot;height&quot;:844}}">
class Component extends DCLogic {
  state = { i: 0, k: 0, anim: false };
  go(n) {
    if (this.state.anim) return;
    const total = 5;
    const target = (n + total) % total;
    this.setState({ anim: true });
    setTimeout(() => {
      this.setState({ i: target, k: this.state.k + 1, anim: false });
    }, 900);
  }
  renderVals() {
    const i = this.state.i;
    const anim = this.state.anim;
    const vals = {
      next: () => this.go(i + 1),
      restart: () => this.go(0),
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Serkan Düğün Salonu Zeybek Mahallesi Selimiye Caddesi Konak İzmir"),
      dots: [0,1,2,3,4].map((n) => ({
        w: n === i ? '20px' : '6px',
        bg: n === i ? 'rgba(233,212,168,.95)' : 'rgba(255,255,255,.4)'
      }))
    };
    for (let n = 0; n < 5; n++) {
      vals['op' + n] = n === i ? (anim ? 0 : 1) : 0;
      vals['pe' + n] = n === i ? 'auto' : 'none';
      vals['k' + n] = n === i ? ('s' + this.state.k) : ('h' + n);
    }
    return vals;
  }
}
</script>
</body>
</html>
