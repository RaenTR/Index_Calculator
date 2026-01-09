# 🏥 Gelişmiş BMI Hesaplayıcı

Modern, özellik açısından zengin ve kullanıcı dostu BMI hesaplayıcı web uygulaması. Glassmorphism tasarım, tema desteği, veri kaydetme ve trend analizi ile kapsamlı sağlık takibi sunar.

## ✨ Mevcut Özellikler

### 🎨 **Kullanıcı Arayüzü**
- **Glassmorphism Tasarım**: Modern cam efektli arayüz
- **Dark/Light Mode**: Otomatik tema geçişi ve kaydetme
- **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu
- **Smooth Animasyonlar**: Akıcı geçişler ve micro-interactions
- **CSS Custom Properties**: Sistematik renk yönetimi

### ⚖️ **Birim Sistemi**
- **Metrik/Imperial Dönüştürücü**: Kg/cm ↔ lbs/feet-inches
- **Otomatik Dönüştürme**: Gerçek zamanlı birim çevirisi
- **Kullanıcı Tercihi Kaydetme**: LocalStorage ile tercih saklama

### � **Veri Yönetimi**
- **BMI Geçmişi Kaydetme**: Sınırsız hesaplama kaydı (son 50 kayıt)
- **CSV Export**: Verileri dışa aktarma
- **Geçmiş Görüntüleme**: Detaylı kayıt listesi ve karşılaştırma
- **Veri Temizleme**: Güvenli silme işlemleri

### 📊 **Grafik ve Analiz**
- **İnteraktif Grafikler**: Chart.js ile çizgi/çubuk grafik
- **Trend Analizi**: Son 7 kayıt, 30 gün, tüm veriler
- **İstatistiksel Özet**: Ortalama BMI, kilo değişimi, kayıt sayısı
- **Tema Uyumlu Renkler**: Dark/Light mode grafik desteği
- **Responsive Charts**: Mobil uyumlu grafik görüntüleme

### 🎯 **BMI Hesaplama**
- **Gelişmiş Algoritma**: Standart WHO BMI formülü
- **Görsel BMI Göstergesi**: Renkli ölçek ve pozisyon gösterimi
- **Kategori Analizi**: 5 farklı BMI kategorisi
- **İdeal Kilo Aralığı**: Otomatik hesaplama

### 👥 **Kişiselleştirme**
- **Yaş ve Cinsiyet Bazlı Öneriler**: Demografik bilgilere göre tavsiyeler
- **Sağlık Tavsiyeleri**: Her kategori için özelleştirilmiş rehberlik
- **Kullanıcı Profili**: Yaş, cinsiyet ve birim tercihi kaydetme

## � Hızlı Başlangıç

### Gereksinimler
- Modern web tarayıcısı (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
- JavaScript etkin
- LocalStorage desteği (veri kaydetme için)

### Kurulum
1. Projeyi klonlayın veya indirin
2. `index.html` dosyasını web tarayıcısında açın
3. Hemen kullanmaya başlayın!

```bash
# Git ile klonlama
git clone [repository-url]
cd bmi-calculator

# Basit HTTP sunucusu ile çalıştırma (opsiyonel)
python -m http.server 8000
# veya
npx serve .
```

## 📱 Kullanım Kılavuzu

### Temel Hesaplama
1. **Birim Seçimi**: Metrik (kg/cm) veya Imperial (lbs/ft-in) seçin
2. **Bilgi Girişi**: Yaş, cinsiyet, boy ve kilo bilgilerini girin
3. **Hesaplama**: "Hesapla" butonuna tıklayın
4. **Sonuç İnceleme**: BMI değeri, kategori ve önerileri görüntüleyin

### Gelişmiş Özellikler
- **💾 Kaydetme**: Sonuçları kaydetmek için "Kaydet" butonunu kullanın
- **📊 Geçmiş**: Tüm kayıtlarınızı görüntülemek için "Geçmiş" butonunu tıklayın
- **📈 Grafik**: Trend analizini görmek için "Grafik" butonunu kullanın
- **🌙 Tema**: Sağ üst köşedeki tema butonuyla dark/light mode geçişi yapın

## 📊 BMI Kategorileri ve Sağlık Rehberi

| Kategori | BMI Aralığı | Durum | Öneriler |
|----------|-------------|-------|----------|
| 🔵 **Zayıf** | < 18.5 | Yetersiz beslenme riski | Protein açısından zengin beslenme, doktor kontrolü |
| 🟢 **Normal** | 18.5 - 24.9 | İdeal kilo aralığı | Mevcut yaşam tarzını sürdürün, düzenli egzersiz |
| 🟡 **Fazla Kilolu** | 25 - 29.9 | Hafif risk | Porsiyon kontrolü, günde 10.000 adım |
| 🟠 **Obez** | 30 - 34.9 | Orta risk | Uzman desteği, düşük etkili egzersizler |
| 🔴 **İleri Obez** | ≥ 35 | Yüksek risk | Acil tıbbi değerlendirme, multidisipliner yaklaşım |

## 🛠️ Teknik Detaylar

### Teknoloji Stack'i
```javascript
// Frontend
- HTML5 (Semantic markup)
- CSS3 (Custom properties, Flexbox, Grid)
- TailwindCSS 3.x (Utility-first CSS)
- Vanilla JavaScript ES6+ (Modern syntax)

// Kütüphaneler
- Chart.js 4.x (Grafik görselleştirme)
- Google Fonts (Inter typography)

// Veri Saklama
- LocalStorage API (Client-side persistence)
- JSON (Veri formatı)
```

### Performans Özellikleri
- **Lazy Loading**: Chart.js sadece gerektiğinde yüklenir
- **Debounced Input**: Form validasyonu optimize edilmiş
- **Memory Management**: Chart instance'ları düzgün temizlenir
- **Responsive Images**: Optimized icon ve grafik kullanımı

### Güvenlik
- **Input Validation**: XSS koruması ve veri doğrulama
- **CSP Ready**: Content Security Policy uyumlu
- **No External Dependencies**: Güvenli CDN kullanımı

## 📁 Proje Yapısı

```
bmi-calculator/
├── index.html          # Ana HTML dosyası (UI structure)
├── script.js           # JavaScript mantığı (750+ satır)
├── README.md           # Dokümantasyon
└── assets/             # (Opsiyonel - gelecek için)
    ├── icons/          # Custom iconlar
    └── screenshots/    # Uygulama görüntüleri
```

### Kod Organizasyonu
```javascript
// script.js yapısı
├── Theme Management (50 satır)
├── Unit System (80 satır)
├── BMI Calculation (150 satır)
├── History Management (200 satır)
├── Chart System (270 satır)
└── Event Listeners (100 satır)
```

## 🔧 Geliştirici Notları

### Özelleştirme
```css
/* CSS Custom Properties ile tema özelleştirme */
:root {
  --bg-primary: your-gradient;
  --text-primary: your-color;
  /* ... diğer değişkenler */
}
```

### API Genişletme
```javascript
// Yeni BMI kategorisi ekleme
const customCategory = {
    name: 'Özel Kategori',
    range: [35, 40],
    color: 'bg-custom-500',
    advice: 'Özel tavsiye metni',
    getTips: (age, gender) => ['Özel ipucu']
};
```

## 🚀 Gelecek Geliştirmeler

### Kısa Vadeli (1-2 ay)
- [ ] **Çoklu Dil Desteği**: İngilizce, Almanca, Fransızca
- [ ] **Kalori Hesaplayıcı**: Günlük kalori ihtiyacı
- [ ] **Beslenme Önerileri**: Kişiselleştirilmiş diyet planları

### Orta Vadeli (3-6 ay)
- [ ] **Sağlık Raporları**: PDF export ve doktor paylaşımı
- [ ] **Hatırlatma Sistemi**: Düzenli ölçüm hatırlatmaları
- [ ] **Sosyal Özellikler**: İlerleme paylaşımı

### Uzun Vadeli (6+ ay)
- [ ] **Mobil Uygulama**: React Native ile iOS/Android
- [ ] **Backend Entegrasyonu**: Kullanıcı hesapları ve senkronizasyon
- [ ] **AI Önerileri**: Makine öğrenmesi ile kişiselleştirilmiş tavsiyeler

## 📈 Sürüm Geçmişi

### v2.0.0 (Mevcut) - Gelişmiş Özellikler
- ✅ Dark/Light mode desteği
- ✅ Metrik/Imperial dönüştürücü
- ✅ BMI geçmişi kaydetme ve CSV export
- ✅ İnteraktif grafik ve trend analizi
- ✅ Yaş/cinsiyet bazlı öneriler
- ✅ Responsive tasarım iyileştirmeleri

### v1.0.0 - Temel Özellikler
- ✅ Temel BMI hesaplama
- ✅ Glassmorphism tasarım
- ✅ Form validasyonu
- ✅ Kategori gösterimi

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

### Geliştirme Rehberi
- ES6+ JavaScript kullanın
- Semantic HTML yazın
- CSS Custom Properties tercih edin
- Accessibility standartlarına uyun
- Mobile-first yaklaşım benimseyin

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## ⚠️ Yasal Uyarı

Bu uygulama sadece bilgilendirme amaçlıdır. Kesin sağlık değerlendirmesi için mutlaka bir sağlık uzmanına danışın. Uygulama geliştiricileri, hesaplama sonuçlarından kaynaklanan herhangi bir sağlık kararından sorumlu değildir.

## 📞 İletişim ve Destek

- **Issues**: GitHub Issues üzerinden hata bildirimi
- **Feature Requests**: Yeni özellik önerileri için GitHub Discussions
- **Documentation**: Bu README dosyası düzenli olarak güncellenir

---

**🎯 Proje Durumu**: Aktif geliştirme aşamasında | **📊 Kod Kalitesi**: Production-ready | **🔧 Bakım**: Düzenli güncellemeler

*Son güncelleme: Ocak 2025 - v2.0.0 ile kapsamlı özellik seti tamamlandı*
