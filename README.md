# 📊 Edge Takip: Ekip Görev ve İlerleme Paneli

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#)
[![Node.js](https://img.shields.io/badge/Node.js-opsiyonel-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Firebase](https://img.shields.io/badge/Firebase_RTDB-opsiyonel-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Canlı panel](https://img.shields.io/badge/Canlı_panel-ozdizlekli.github.io-222222?style=flat-square&logo=github&logoColor=white)](https://ozdizlekli.github.io/edge-takip/)
![Durum](https://img.shields.io/badge/Durum-aktif%20geliştirme-2ea44f?style=flat-square)

**TÜBİTAK 2209-A** araştırma projemiz için geliştirdiğim, 3 kişilik ekibin işini tek ekranda toplayan görev ve ilerleme paneli. Projenin konusu *Kesintili Dağıtık Edge Sistemlerinde Bağlantı, Kaynak ve Girdi Erişilebilirliği Farkındalıklı Görev Atama ve Veri Senkronizasyonu*.

> 🟢 **Proje devam ediyor.** Panel, ekibin gerçek iş planıyla her gün kullanılıyor. Ekran görüntüleri 26 Aralık 2026 tarihli canlı durumdur.

Panel; 7 iş paketine (İP) bağlı **62 görevi**, bağımlılıklarını, 7 aylık takvimi ve ekip üyelerinin yükünü gösterir. **Derleme adımı, framework ve bağımlılık yoktur**: saf HTML, CSS ve JavaScript.

---

## ✨ Özellikler

| | Özellik | Açıklama |
|---|---|---|
| 📈 | **Ağırlıklı ilerleme** | Tamamlanan görevler, her iş paketinin başarı ağırlığına (%10, %15, %20…) göre toplam ilerlemeye yansır. |
| ⏳ | **Takvim ve kalan süre** | 7 aylık proje takvimi, kalan gün ve geciken görevlerin “X gün gecikti” rozeti. |
| 🗂️ | **Görev panosu** | Yapılacak / Yapılıyor / İncelemede / Tamamlandı sütunları. “Bu sprint”, “Benim görevlerim”, “Tüm görevler” kapsamı, arama ve kişi / İP / tip filtreleri. |
| 🕸️ | **Bağımlılık ağı (DAG)** | Bir göreve tıklayınca önkoşulları, açtığı görevler ve aynı anda yürütülebilecek paralel görevler görünür. |
| 🗓️ | **7 aylık çizelge** | Her iş paketinin ağırlığı, ölçüt, risk B-planı ve gün bazlı alt görevleri. |
| 🙋 | **“Benim bugünüm”** | Aktif kullanıcıyı seçince, hemen başlayabileceği görevler ve gelen talepler öne çıkar. |
| 🏃 | **Sprint takibi** | 28 haftalık plan 14 sprinte bölünür. Her sprintte kişi başına ~5 puan kapasite, plan ve gerçekleşen efor kalibre edilir. |
| ✅ | **Efor ve “bitti” ölçütü (DoD)** | Her görevde gerçekleşen süre, sprint puanı, kabul kriteri, test kanıtı ve çapraz inceleme kaydı tutulur. |
| 🔁 | **Devir ve görev isteme** | Başkasına görev atama ya da görev isteme talepleri onay/ret akışıyla ilerler, tüm hareketler kalıcı geçmişte tutulur. |
| 🔔 | **Bekleme bildirimi (nudge)** | Bir göreve bağlı olarak bekleyen kişi, ilgilisine hatırlatma gönderir. |
| 📄 | **PDF görev raporu** | Rapor, harici kütüphane olmadan tarayıcıda üretilip indirilir. |
| 📱 | **Mobil uyumlu** | Telefonda da kullanılabilir. Klavye ve ekran okuyucu için “ana içeriğe geç” bağlantısı ve ARIA etiketleri vardır. |

## 🖥️ Ekranlar

Aşağıdakiler, canlı panelin gerçek proje verisiyle alınmış görüntüleridir.

### Özet ve “Benim bugünüm”

Ağırlıklı ilerleme, kalan süre, hipotez hazırlığı ve bekleyen talepler üstte durur. Aktif kullanıcı seçilince “Merhaba … — Sprint N, bugün” paneli, o kişinin sprinttek görevlerini, onu bekleyenleri ve hemen başlayabileceklerini toplar.

<p align="center">
  <img src="docs/01-ozet-ve-bugun.png" width="100%" alt="Özet kartları ve Benim bugünüm paneli"/>
</p>

### Görev panosu

Dört sütunlu pano. Her kartta iş paketi, sprint, sorumlu, paralel/sıralı etiketi, gecikme ve beklenen önkoşul görünür.

<p align="center">
  <img src="docs/02-gorev-panosu.png" width="100%" alt="Görev panosu"/>
</p>

### Bağımlılık ağı

Görevler iş paketlerine göre sütunlara dizilir. Bir göreve tıklayınca önkoşulları, onu bekleyenler ve paralel yürütülebilenler vurgulanır.

<p align="center">
  <img src="docs/03-bagimlilik.png" width="85%" alt="Bağımlılık ağı"/>
</p>

### 7 aylık çizelge ve sprint planı

İş paketlerinin ağırlığı ve ilerlemesi, risk B-planları, 14 sprintlik yerleşim ve kişi başı efor.

<p align="center">
  <img src="docs/04-zaman-cizelgesi.png" width="100%" alt="Zaman çizelgesi ve sprint planı"/>
</p>

### Görev detayı

Durum taşıma, gerçek efor ve DoD kaydı, bağımlılıklar, başkasına atama ya da görev isteme tek pencerede.

<p align="center">
  <img src="docs/05-gorev-detayi.png" width="45%" alt="Görev detayı penceresi"/>
</p>

---

## ⚙️ Nasıl Çalışır?

Tüm durum (görevler, talepler, hareket geçmişi) tek bir JSON nesnesinde tutulur. `store.js`, bu nesneyi uygun olan en kalıcı yere yazar:

| Mod | Ne zaman | Nerede saklanır |
|---|---|---|
| `cloud+local` | Bir Firebase adresi tanımlıysa | Firebase Realtime Database + tarayıcı. Ekip üyeleri aynı veriyi görür, panel her 4 saniyede bir kontrol eder. |
| `disk+local` | `node server.js` ile açıldıysa | Sunucudaki `data/project-state.json` + tarayıcı |
| `local` | Statik olarak (ör. GitHub Pages) açıldıysa | Yalnızca tarayıcı (`localStorage`) |

Üst köşedeki rozet geçerli modu gösterir (ör. “Kayıt: Disk + Tarayıcı (Kalıcı)”).

---

## 🚀 Çalıştırma

**Gereksinim:** Yalnızca isteğe bağlı olarak Node.js 18 veya üzeri.

### 1. Node ile (diske kayıt)

```bash
git clone https://github.com/ozdizlekli/edge-takip.git
cd edge-takip
npm start
```

Tarayıcıda `http://127.0.0.1:4173` adresini açın. Port ve adres `PORT` ve `HOST` ortam değişkenleriyle değiştirilir. macOS'ta `Baslat.command` dosyasına çift tıklayarak da başlatabilirsiniz.

### 2. Node olmadan

`public/index.html` dosyasını tarayıcıda açın ya da `public/` klasörünü herhangi bir statik sunucuyla yayınlayın. Veriler yalnızca o tarayıcıda saklanır.

### 3. Ekiple ortak canlı veri (Firebase)

1. [Firebase konsolunda](https://console.firebase.google.com) bir Realtime Database oluşturun.
2. Veritabanı adresini `public/js/sync-config.js` içindeki `cloudSyncUrl` alanına yazın. Ya da panele `?sync=<veritabani-adresi>` ekleyerek bir paylaşım bağlantısı üretin. Adres tarayıcıda saklanır.

> 🔒 **Güvenlik:** Bu panelde kimlik doğrulama yoktur. Veritabanı adresini bilen herkes okuyup yazabilir. Firebase “test modu” kuralları da herkese açıktır ve süreli çalışır. Panele gizli bilgi, parola ya da kişisel veri koymayın, adresi yalnızca ekiple paylaşın ve gerekirse Firebase kurallarını kısıtlayın.

### 4. 🌐 Yayınlama (GitHub Pages)

`main` dalına her push'ta `.github/workflows/deploy-pages.yml` iş akışı `public/` klasörünü yayınlar. Bir kez **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçin.

### E-posta bildirimleri (isteğe bağlı)

Yeni talep ve hatırlatmalar, `sync-config.js` içindeki `notifyWebhookUrl` adresine (ör. bir Google Apps Script web uygulaması) gönderilir. Adres boşsa bildirim gönderilmez. Kendi betiğinizi kullanın, başkasının adresini yazmayın.

---

## 📁 Proje Yapısı

```
edge-takip/
├── public/
│   ├── index.html            # Sayfa iskeleti ve sekmeler
│   ├── styles.css, mobile.css
│   └── js/
│       ├── seed-data.js      # Ekip, iş paketleri ve 62 görevin varsayılan planı
│       ├── store.js          # Durum yönetimi, kalıcılık (bulut / disk / tarayıcı)
│       ├── dates.js          # Takvim ve gecikme hesapları
│       ├── pdf-export.js     # Kütüphanesiz PDF raporu
│       ├── sync-config.js    # Bulut ve bildirim ayarları
│       └── app.js            # Arayüz ve etkileşimler
├── server.js                 # İsteğe bağlı Node sunucusu (/api/state, /api/health)
├── Baslat.command            # macOS için tek tıkla başlatma
└── .github/workflows/        # GitHub Pages yayını
```

## 🧱 Sınırlamalar

- **Kimlik doğrulama yok.** Kullanıcı seçimi bir kolaylıktır, güvenlik sınırı değildir.
- **Eşzamanlı düzenleme basittir.** Aynı anda yazan iki kişiden son kaydeden kazanır, birleştirme (merge) yoktur.
- **Otomatik test yok.**
