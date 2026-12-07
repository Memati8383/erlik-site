<p align="center">
  <img src="assets/erlik-mark.png" width="104" alt="ERLİK logosu">
</p>

<h1 align="center">ERLİK · tanıtım dosyası</h1>

<p align="center">
  <strong>Kâğıt-mürekkep bir operatör dosyası gibi davranan tanıtım sitesi.</strong><br>
  Android filo komuta panelinin tanıtımı, kurulumu, bağlantı rehberi ve sorun giderme tablosu.
</p>

<p align="center">
  <img alt="Cloudflare Workers" src="https://img.shields.io/badge/Cloudflare%20Workers-haz%C4%B1r-F38020?style=for-the-badge&logo=cloudflare&logoColor=white">
  <img alt="Bağımlılık" src="https://img.shields.io/badge/Ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-yok-2ea44f?style=for-the-badge">
  <img alt="Derleme adımı" src="https://img.shields.io/badge/Derleme-yok-6E7681?style=for-the-badge">
  <img alt="Yazı tipleri" src="https://img.shields.io/badge/Yaz%C4%B1%20tipleri-yerel%20woff2-8957E5?style=for-the-badge">
</p>

<p align="center">
  <a href="https://erlik-panel.erlik-menu.workers.dev/"><strong>Canlı site →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Memati8383/erlik">Panel deposu</a>
</p>

<p align="center">
  <a href="assets/media/erlik-tanitim.mp4" title="Tanıtım filmini oynat (MP4, 5,0 MB)">
    <img src="assets/media/erlik-tanitim-poster.jpg" width="100%" alt="ERLİK tanıtım filmi — komuta panosu, cihaz dağılımı ve canlı olay akışı">
  </a>
  <br>
  <sub><b>Tanıtım filmi posteri</b> · tamamı <a href="assets/media/erlik-tanitim.mp4">01:04 · 5,0 MB</a> ·
  sitede gömülü oynatıcı: <a href="https://erlik-panel.erlik-menu.workers.dev/#tanitim">#tanitim</a></sub>
</p>

---

## Ne bu depo

`erlik-site`, [ERLİK](https://github.com/Memati8383/erlik) masaüstü panelinin tanıtım
sitesidir. Tek HTML tanıtım sayfası ve iki hukuki belge; sıfır çatı: React, Tailwind,
paket yöneticisi ya da derleme adımı yok. Dosyalar olduğu gibi servis edilir.

| # | Bölüm | Ne anlatır |
|---:|---|---|
| 01 | Tanıtım filmi | 64 saniyelik film, sahne şeridi ve kendi oynatıcısı |
| 02 | Nedir | Panelin ne olduğu, neyin üzerine kurulduğu, neyi çözmediği |
| 03 | Özellikler | 14 modülün tek satırlık iş tanımı, numaralı dizin |
| 04 | Kurulum | `build.bat`, MSVC gereksinimleri, beklenen çıktı |
| 05 | Bağlantı | Sunucu adresi, LAN modu, parola ve oturum akışı |
| 06 | Kullanım | İlk açılış, cihaz seçimi, günlük akış |
| 07 | Komutlar | Komut tipleri ve argüman şablonları |
| 08 | Sorun giderme | Belirti → neden → çözüm tablosu |
| 09 | SSS | Açılır kapanır sorular |
| 10 | Lisans ve iletişim | Kullanım sınırı, geliştirici, imza |

Metin, panelin kendi README'siyle aynı kaynaktan beslenir; sürüm, port ve bayrak
bilgileri oradan gelir. Lisans bölümü ayrıca <a href="gizlilik.html">gizlilik ve KVKK</a>
ile <a href="kullanim-kosullari.html">kullanım koşulları</a> sayfalarına bağlanır;
bu iki belge de aynı kâğıt-mürekkep düzenini kullanır.

Tanıtım filmi sayfanın üstünde gömülüdür: `01:04 · 1280 × 720 · 30 fps · H.264 + AAC · 5,0 MB`.
Video `preload="none"` ile durur, ilk oynatmada indirilir; sahne şeridi sekiz kesime
doğrudan atlar. Dosya ayrıca `assets/media/erlik-tanitim.mp4` altından indirilebilir.
Türkçe sahne açıklamaları `erlik-tanitim.tr.vtt` dosyasındadır; oynatıcıdaki **CC**
düğmesi altyazıyı açar. Kapağın kendisi de aynı filmden alınan 8 saniyelik sessiz bir
döngüdür (`erlik-hero.mp4`, 272 KB); hareket azaltma tercihinde durur ve sağ alttaki
düğmeyle duraklatılabilir. README'nin üstündeki görsel, filmin kendi posteri ve tam
MP4'e bağlantı verir.

---

## Tasarım dili

Site bir *broşür* gibi değil, **masaya bırakılmış bir operatör dosyası** gibi okunur:
kâğıt zemin, mürekkep tipografi, hairline çizgiler ve tek bir mühür rengi.

| Belirteç | Değer | Kullanım |
|---|---|---|
| `--paper` | `#e9ebe5` | Kâğıt zemini (`dark` temasında `#0a0f17`) |
| `--ink` | `#161a17` | Gövde ve başlık mürekkebi |
| `--ink-2` / `--ink-3` | `#47514a` / `#5a645c` | İkincil metin, mono dipnotlar |
| `--rule` / `--rule-2` | `#c3c9bf` / `#a9b2a6` | Hairline çizgiler, tablo kenarları |
| `--stamp` | `#1d3fae` | Tek vurgu: mühür mavisi (etiket, bağlantı, odak) |
| Köşe yarıçapı | `2px` | Her kutu, düğme ve plaka |
| Ölçü | `--maxw: 1220px` | İçerik sütunu |
| Tipografi | IBM Plex Sans · IBM Plex Mono | Yerel `woff2`, `latin` + `latin-ext` |

Gradyan yok, cam efekti yok, parıltı yok. Renkli tek şey mühür ve ekran
görüntülerinin kendisi.

### Yüzeyler

| Öğe | Davranış |
|---|---|
| **Noktalı kâğıt** | Açık temada arka planda canvas; imleç noktaları iter, altındaki nokta büyür, tıklamada halka bırakır. |
| **Gece gökyüzü** | Koyu temada nokta ızgarası kapanır; yerini seyrek yıldızlar ve soluk bağlantı çizgileri alır. İmleç yakın yıldızları kendine çeker; boşta 15–30 kare, `reduce` tercihinde tek kare çizilir. |
| **Halftone imza** | Alt bölümdeki `ERLİK` harfleri mürekkep noktalarından basılır; `İ`'nin noktası mühür mavisidir. |
| **Modül dizini** | Özellikler 3 sütunlu ızgarada; hover'da imleci izleyen lamba, mühür kenarı ve 2 px kalkma. |
| **Terminal plakaları** | `build.bat`, derleme çıktısı ve `erlikd` komutları pencere görünümünde: üç nokta, mono başlık, **Kopyala** düğmesi, sonda yanıp sönen blok imleç. |
| **Dither 404** | 404 sayfasındaki rakam Bayer (sıralı) dithering ile piksellenir; imleç yaklaşınca noktalar kül gibi dağılır, çekilince rakam yeniden basılır. |
| **Lens** | Ekran görüntülerine tıklayınca büyüteç katmanı açılır. |
| **SSS akordeonu** | Açılırken yükseklik animasyonu; `prefers-reduced-motion` açıksa anında açılır. |

---

## Dosya haritası

```text
erlik-site/
├─ index.html          tek sayfa: tüm bölümler, JSON-LD, OG etiketleri
├─ gizlilik.html       gizlilik politikası + KVKK aydınlatma metni
├─ kullanim-kosullari.html  lisans, etik kullanım, sorumluluk sınırları
├─ 404.html            "Bu sayfa dosyada yok" fişi + dither rakam
├─ style.css           tasarım sistemi: tokenlar, bölümler, baskı
├─ main.js             arama, tema paleti, TOC, lens, SSS, canvas
├─ search.js           sayfa içi arama (klavye kısayolu, başlık indeksi)
├─ film.js             tanıtım filmi oynatıcısı, altyazı, sahne şeridi
├─ theme.js            açık/koyu tema uygulama, localStorage, anahtar
├─ dither404.js        404 rakamı: Bayer dithering + imleç etkisi
├─ SECURITY.md         güvenlik açığı bildirim kanalı ve kapsamı
├─ robots.txt · sitemap.xml · .nojekyll
├─ .well-known/security.txt  güvenlik iletişim bilgisi
└─ assets/
   ├─ erlik-mark.png · og-cover.jpg
   ├─ fonts.css        @font-face tanımları
   ├─ fonts/           6 IBM Plex woff2 (Sans var, Mono 400/500)
   ├─ diagrams/        6 şema × açık/koyu = 12 önceden basılmış SVG
   ├─ media/           tanıtım filmi (MP4 + poster + VTT) ve 8 sahne küçük resmi
   └─ shots/           20 WebP ekran görüntüsü
```

Dış istek yoktur: yazı tipleri, şemalar ve görseller aynı depodan gelir.
`index.html` içinde ayrıca `<meta http-equiv="Content-Security-Policy">` bulunur,
yani özel HTTP başlığı desteklemeyen statik sunucularda da politika geçerlidir.

---

## Yerelde aç

Derleme adımı olmadığı için herhangi bir statik sunucu yeter:

```bash
cd erlik-site
python -m http.server 8412
# http://127.0.0.1:8412/
```

`file://` ile açmak da çoğu şeyi gösterir; ancak `fetch` ve font `unicode-range`
davranışı için HTTP üzerinden bakmak daha doğru.

Değişiklikten sonra varlık bağlantılarındaki `?v=` sayısını artırın — aksi halde
tarayıcı eski dosyayı önbellekten verir. Tek tek uğraşmak yerine bütün HTML
dosyalarındaki sayıları bir artıran betik:

```powershell
Get-ChildItem *.html | ForEach-Object {
  $p = $_.FullName
  $s = [IO.File]::ReadAllText($p)
  $s = [regex]::Replace($s, '\?v=(\d+)', { param($m) '?v=' + ([int]$m.Groups[1].Value + 1) })
  [IO.File]::WriteAllText($p, $s, (New-Object Text.UTF8Encoding($false)))
}
```

Değişmeyen dosyaların sürümü de artar; bu zararsızdır, yalnızca bir kez daha indirilir.

---

## Yayın

Kanonik adres Cloudflare Workers'tır; bütün `canonical`, `og:url`, JSON-LD,
`sitemap.xml` ve `robots.txt` kayıtları oraya işaret eder. GitHub Pages aynası
aynı içeriği yedek olarak sunar; HTTP güvenlik başlıkları yalnızca Cloudflare
dağıtımında uygulanır.

| Hedef | Kaynak | Not |
|---|---|---|
| **Cloudflare Workers** (kanonik) | [`erlik`](https://github.com/Memati8383/erlik) deposundaki `site/` klasörü | `wrangler.jsonc` → `assets.directory: "site"`, `not_found_handling: "404-page"`. Tam CSP, HSTS, `frame-ancestors 'none'` ve diğer başlıklar `_headers` ile uygulanır. |
| **GitHub Pages** (ayna) | Bu depo, `main` dalı kökü | Her push'ta otomatik yayımlanır. Pages özel başlık gönderemediği için CSP yalnızca meta etiketiyle sınırlıdır. |

Bu depo, panel deposundaki `site/` klasörünün aynasıdır. Güncelleme akışı:

```bash
# panel deposunda site/ değiştiyse
rsync -a --delete \
  --exclude '.git' \
  --exclude 'README.md' \
  --exclude 'SECURITY.md' \
  --exclude '_headers' \
  erlik/site/ erlik-site/
```

`_headers` yalnızca Cloudflare dağıtımında bulunur ve bu aynaya kopyalanmaz;
GitHub Pages onu yok sayar. Aynı politika `index.html` içindeki meta etiketiyle
de verilir, ancak `frame-ancestors` yalnızca HTTP başlığıyla uygulanabilir.
`SECURITY.md` de yalnızca bu depoda yaşar; `--delete` onu silmesin diye dışlanır.

---

## Erişilebilirlik ve dayanıklılık

- **Tema:** `theme.js` `data-theme` özniteliğini yönetir, seçim `erlik-theme`
  anahtarında saklanır; sistem tercihi ilk açılışta okunur.
- **Hareket:** tüm animasyonlar `prefers-reduced-motion: reduce` ile susar;
  dither külü ve noktalı kâğıt etkileşimi de bu kurala uyar.
- **Baskı:** renkli yüzeyler ve canvas katmanları basılmaz; 404 rakamı baskıda
  konturlu metne döner, terminal plakalarında kopyalama düğmesi gizlenir.
- **JS yoksa:** içerik olduğu gibi okunur; 404 rakamı konturlu `404` olarak kalır.
- **Klavye:** odak halkaları mühür renginde, `skip-link` ilk sekmede görünür.
- **Altyazı:** tanıtım filmi Türkçe sahne açıklamaları taşır; oynatıcıdaki **CC**
  düğmesi ve `C` kısayolu açar. Hareket azaltma tercihinde kapak döngüsü durur.
- **Pano:** Kopyala düğmesi `navigator.clipboard` yoksa `execCommand` yedeğine düşer.

---

## Lisans ve iletişim

Site metinleri, ekran görüntüleri ve ERLİK markası projeye aittir; panelin
kendisi özel/kapalı kaynaktır ve yalnızca sahibi olunan ya da yönetim yetkisi
verilen cihazlarda kullanılmak üzere geliştirilmiştir.

- Geliştirici: **ferit22901**
- Instagram: [@ferit22901](https://www.instagram.com/ferit22901/)
- Panel deposu: [Memati8383/erlik](https://github.com/Memati8383/erlik)
- Güvenlik bildirimi: [`SECURITY.md`](SECURITY.md) · [`.well-known/security.txt`](.well-known/security.txt)

<p align="center"><sub>ERLİK · tanıtım dosyası · Win32 + D3D11 + Dear ImGui 1.91.9b</sub></p>
