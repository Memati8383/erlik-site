# Güvenlik politikası

ERLİK tanıtım sitesi ve masaüstü paneli için güvenlik açığı bildirim kanalı.

## Desteklenen sürümler

| Sürüm | Durum |
|---|---|
| `1.0.x` | Destekleniyor |
| `1.0.0` öncesi | Desteklenmiyor |

## Bildirim

Güvenlik açığını herkese açık issue, tartışma veya yorum olarak **açmayın**.

- Instagram DM: [@ferit22901](https://www.instagram.com/ferit22901/)
- `security.txt`: <https://erlik-panel.erlik-menu.workers.dev/.well-known/security.txt>

Mesajda şunlar olsun:

- etkilenen sürüm veya sayfa,
- Windows sürümü (panel) ya da tarayıcı (site),
- adım adım yeniden üretim,
- etki ve varsa kanıt (ekran görüntüsü, konsol çıktısı).

Anahtar, parola veya kişisel veri göndermeyin; zorunluysa önce maskeleyin.

## Yanıt süresi

- 72 saat içinde "alındı" bildirimi
- 7 gün içinde ilk değerlendirme
- Düzeltme yayımlandığında, tercihinize göre adınız anılır ya da anonim kalırsınız

## Kapsam

Kapsam içi:

- **site** — CSP, XSS, açık yönlendirme, önbellek karışması, bağımlılık zinciri
- **panel** — TLS doğrulama, lisans saklama (DPAPI), oturum/CSRF, komut doğrulama, tünel
- **ajan** — mTLS, izin modeli, güncelleme bütünlüğü

Kapsam dışı:

- yalnızca sosyal mühendislik veya fiziksel erişim gerektiren senaryolar
- hizmet dışı bırakma (DoS) ve trafik bombardımanı
- üçüncü taraf bileşenlerin (Dear ImGui, cloudflared, işletim sistemi) kendi açıkları —
  bunları ilgili projeye bildirin
- sahibi olmadığınız cihazlarda yapılan testler

## Sınırlar

- Yalnızca kendi cihazlarınızda veya açık izinle kurulmuş bir laboratuvarda test edin.
- Açık yamalanana kadar ayrıntıları paylaşmayın.
- Ödül programı yoktur; emeğiniz teşekkür listesinde anılır.
