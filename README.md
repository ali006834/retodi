# Kenzo Clone Theme - IKAS E-Commerce

Kenzo.com'un resmi tasarımını temel alan, IKAS platformu için geliştirilmiş profesyonel e-ticaret teması.

```bash
     ▓░          ▓▓   ▓▓
   ▓▓▓░               ▓▓
  ░▓▓▓░          ▓▓   ▓▓   ▓▓    ▓▓▓▓▓▓▓▓  ▓▓▓▓▓▓
▒▓▓▓▓▓▓▓▓▓▓░▒    ▓▓   ▓▓  ▓▓    ▓▓     ▓▓  ▓▓▓
      ░▓▓▓       ▓▓   ▓▓▓▓▓▓▓   ▓▓     ▓▓      ▓▓▓
      ░▓▓        ▓▓   ▓▓▓   ▓▓   ▓▓▓▓▓▓▓▓  ▓▓▓▓▓▓
```

## 📋 İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Gereksinimler](#gereksinimler)
- [Kurulum](#kurulum)
- [Çalıştırma](#çalıştırma)
- [Proje Yapısı](#proje-yapısı)
- [Komponentler](#komponentler)
- [Geliştirme](#geliştirme)
- [Deploy](#deploy)

## 🎯 Proje Hakkında

Bu proje, Kenzo.com'un premium tasarımını IKAS e-ticaret platformuna uyarlayan, tam özellikli bir Next.js temasıdır.

### Özellikler

✅ **Tam ekran hero banner** (çift resimli)
✅ **Mega menu navigasyon** (3 seviyeli alt menü)
✅ **Video banner** (YouTube/Vimeo desteği)
✅ **Ürün slider** (horizontal scroll)
✅ **Kategori bannerları** (3 sütunlu responsive)
✅ **Kapsamlı footer** (newsletter, sosyal medya, linkler)
✅ **Ürün listeleme** (grid layout, filtreler)
✅ **Responsive tasarım** (mobile-first approach)

## 🔧 Gereksinimler

Projeyi çalıştırmadan önce sisteminizde bunların kurulu olması gerekir:

- **Node.js**: v14.x veya üzeri ([İndir](https://nodejs.org/))
- **npm** veya **yarn**: Paket yöneticisi
- **Git**: Versiyon kontrol sistemi ([İndir](https://git-scm.com/))
- **IKAS Hesabı**: Theme'i test etmek için ([Kayıt Ol](https://ikas.com/))

## 📦 Kurulum

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/ali006834/retodi.git
cd retodi
```

### 2. Bağımlılıkları Yükleyin

npm kullanarak:
```bash
npm install
```

veya yarn kullanarak:
```bash
yarn install
```

### 3. IKAS Konfigürasyonu

`config.json` dosyasına IKAS bilgilerinizi ekleyin:

```json
{
  "themeId": "THEME_ID",
  "themeSecret": "THEME_SECRET",
  "storefrontId": "STOREFRONT_ID",
  "apiKey": "API_KEY"
}
```

### 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

veya

```bash
yarn dev
```

Tarayıcınızda `http://localhost:3333` adresini açın.

## 🚀 Çalıştırma

### Development Modu

```bash
npm run dev
```

- Hot reload aktif
- Console loglar görünür
- Hata mesajları detaylı

### Production Build

```bash
npm run build
npm start
```

### IKAS'a Deploy

```bash
npm run deploy
```

## 📁 Proje Yapısı

```
retodi/
├── src/
│   ├── components/          # React komponentleri
│   │   ├── __generated__/   # IKAS tarafından otomatik oluşturulan tipler
│   │   ├── header/          # Header komponenti (mega menu)
│   │   ├── hero-banner/     # Ana sayfa hero banner
│   │   ├── product-slider/  # Ürün slider
│   │   ├── category-banners/# Kategori banner grid
│   │   ├── video-banner/    # Video banner (YouTube/Vimeo)
│   │   ├── footer/          # Footer komponenti
│   │   └── product-listing/ # Ürün listeleme sayfası
│   ├── pages/               # Next.js sayfaları
│   ├── styles/              # Global stil dosyaları
│   └── store/               # MobX state management
├── public/                  # Statik dosyalar
├── config.json              # IKAS konfigürasyonu
├── package.json             # Proje bağımlılıkları
├── tailwind.config.js       # Tailwind CSS ayarları
└── tsconfig.json            # TypeScript ayarları
```

## 🧩 Komponentler

### Header
- Mega menu (3 seviyeli navigasyon)
- Logo ve site kimliği
- Arama, sepet, hesap ikonları
- Sticky header desteği
- Mobile hamburger menu

**Dosya:** `src/components/header/index.tsx` (683 satır)

### Hero Banner
- Çift resimli tam ekran tasarım
- Overlay ve opacity kontrolü
- Başlık ve link desteği
- Responsive positioning

**Dosya:** `src/components/hero-banner/index.tsx`

### Product Slider
- Horizontal scroll
- 4+ ürün görünümü
- Ok tuşları ile navigasyon
- Otomatik oynatma

**Dosya:** `src/components/product-slider/index.tsx`

### Category Banners
- 3 sütunlu grid layout
- Her sütunda 2 link
- Gradient overlay
- 80vh yükseklik

**Dosya:** `src/components/category-banners/index.tsx`

### Video Banner
- YouTube, Vimeo, direct video desteği
- Tam ekran oynatma
- Mute/unmute kontrolleri
- Play/pause butonları

**Dosya:** `src/components/video-banner/index.tsx`

### Footer
- 4 sütunlu üst bölüm (Newsletter, Müşteri Hizmetleri, Sipariş Takibi, Yardım)
- 3 sütunlu alt bölüm (Hakkımızda, Sosyal Medya, Mağazalar)
- 6 sosyal medya platformu
- Copyright metni

**Dosya:** `src/components/footer/index.tsx`

### Product Listing
- Grid layout (2-6 sütun arası ayarlanabilir)
- Filtre sistemi
- Renk varyantları
- Sepete ekle butonu
- Responsive tasarım

**Dosya:** `src/components/product-listing/index.tsx`

## 💻 Geliştirme

### Tech Stack

- **Framework:** Next.js 12.x
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3.4.x
- **State Management:** MobX
- **Platform:** IKAS Storefront

### Kod Yazım Kuralları

1. **Component yapısı:**
   - Functional components kullanın
   - `observer` HOC ile sarmalayın
   - Props için type-safe tipler kullanın

2. **Styling:**
   - Tailwind utility classes kullanın
   - Custom CSS minimumda tutun
   - Responsive breakpoints: `sm`, `md`, `lg`, `xl`

3. **Naming Convention:**
   - Components: PascalCase (`HeroBanner`)
   - Files: kebab-case (`hero-banner/index.tsx`)
   - Props: camelCase (`backgroundColor`)

### Debug

Console loglar her komponentin props'larını gösterir:

```typescript
console.log("=== COMPONENT PROPS ===", toJS(props));
```

### Type Generation

IKAS otomatik olarak `__generated__/types.ts` dosyasını oluşturur. **Bu dosyayı manuel olarak düzenlemeyin!**

## 🌐 Deploy

### IKAS'a Yükleme

1. IKAS Admin paneline giriş yapın
2. **Tema → Özelleştir** bölümüne gidin
3. Theme dosyalarını yükleyin:

```bash
npm run upload
```

4. Yayınlamak için:

```bash
npm run deploy
```

### Kategori URL Yapısı

```
Türkçe: /kategori/[slug]
İngilizce: /category/[slug]
```

Slug'ları IKAS Admin → Katalog → Kategoriler bölümünden alın.

## 🔄 Git Workflow

### Değişiklik Yapmak

```bash
# Kodunuzu yazın
git add .
git commit -m "feat: yeni özellik eklendi"
git push origin main
```

### Başka Bilgisayardan Devam Etmek

```bash
# Son değişiklikleri çek
git pull origin main

# Bağımlılıkları güncelle
npm install

# Çalıştır
npm run dev
```

## 📝 Notlar

- `node_modules/` klasörü `.gitignore`'da - her kurulumda `npm install` gerekli
- IKAS test ürünleri kullanıyorsanız, gerçek kategorileri CSV dosyanızdan kontrol edin
- Mega menu linkleri için doğru kategori slug'larını kullanın

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Commit edin (`git commit -m 'feat: yeni özellik'`)
4. Push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

## 📚 Kaynaklar

- [IKAS Dokümantasyonu](https://ikas.dev/docs/theme/getting-started/introduction)
- [IKAS Discord](https://discord.gg/cpFgQtVSc4)
- [GitHub Repository](https://github.com/ali006834/retodi)

## 📄 Lisans

Bu proje IKAS platformu için geliştirilmiştir.

---

**Geliştirici:** Ali Naci
**Platform:** IKAS Storefront
**Tasarım Referansı:** Kenzo.com
**Versiyon:** 1.0.0

Powered by [ikas⚡️](https://ikas.com)
