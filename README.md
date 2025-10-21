# Aisyah Tour - Website Marketing Umrah & Haji

Website marketing single-page untuk perusahaan travel Haji & Umrah dengan desain elegan dan nuansa Islami.

## 🚀 Fitur Utama

- **Single Page Application** - Tanpa routing, navigasi anchor smooth
- **Desain Responsif** - Mobile-first design dengan Tailwind CSS
- **Animasi Elegant** - Framer Motion untuk transisi yang halus
- **SEO Optimized** - Meta tags, structured data, sitemap
- **Performance** - Lazy loading, optimasi gambar, caching
- **Nuansa Islami** - Warna gold, pattern geometris halus
- **Bahasa Indonesia** - Semua konten dalam Bahasa Indonesia

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS 4 + Custom animations
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **SEO**: React Helmet Async
- **Hosting**: DirectAdmin Shared Hosting

## 📁 Struktur Proyek

```
idetourtravel/
├── public/
│   ├── .htaccess          # Konfigurasi Apache
│   ├── robots.txt         # SEO robots
│   ├── sitemap.xml        # SEO sitemap
│   └── vite.svg           # Favicon
├── src/
│   ├── components/        # Komponen React
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustBadges.tsx
│   │   ├── Counters.tsx
│   │   ├── Steps.tsx
│   │   ├── Schedule.tsx
│   │   ├── Packages.tsx
│   │   ├── Facilities.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Gallery.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTASection.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloatButton.tsx
│   ├── config/
│   │   └── site.ts        # Konfigurasi website
│   ├── data/
│   │   └── index.ts       # Data dummy
│   ├── App.tsx            # Komponen utama
│   ├── index.css          # Styles global
│   └── main.tsx           # Entry point
├── tailwind.config.js     # Konfigurasi Tailwind
├── package.json           # Dependencies
└── README.md              # Dokumentasi
```

## 🎨 Desain & Branding

### Warna

- **Primary**: Gold (#D4AF37) - Aksen utama
- **Background**: Putih bersih (#FFFFFF)
- **Text**: Hitam (#1A1A1A)
- **Accent**: Islamic Green (#0F5132)

### Tipografi

- **Font Utama**: Inter (sans-serif)
- **Font Arabic**: Noto Naskh Arabic (dekoratif)

### Pattern

- Geometric Islamic patterns halus
- Opacity rendah untuk tidak mengganggu
- Responsif dan scalable

## 🚀 Instalasi & Development

### Prerequisites

- Node.js 18+
- npm atau yarn

### Setup Development

```bash
# Clone repository
git clone <repository-url>
cd idetourtravel

# Install dependencies
npm install

# Start development server
npm run dev

# Build untuk production
npm run build

# Preview build
npm run preview
```

### Environment Variables

Buat file `.env.local` untuk konfigurasi:

```env
VITE_SITE_NAME="Aisyah Tour"
VITE_WHATSAPP_NUMBER="62812XXXXXXX"
VITE_EMAIL="info@idetourtravel.com"
```

## 📱 Komponen Website

### 1. Navbar

- Logo dan brand
- Menu navigasi anchor
- Tombol WhatsApp CTA
- Sticky dengan backdrop blur

### 2. Hero Section

- Headline kuat dengan aksen Arabic
- Trust badges
- CTA buttons
- Hero image placeholder

### 3. Trust Badges

- 6 keunggulan utama
- Izin PPIU & PIHK
- Badge dengan hover effects

### 4. Counters

- Statistik dengan animasi count-up
- 10+ tahun pengalaman
- 5.000+ jamaah puas
- 98% kepuasan

### 5. Steps

- 5 langkah pendaftaran
- Timeline visual
- Ikon dan deskripsi

### 6. Schedule

- Countdown keberangkatan
- Tabel jadwal
- Status tersedia/penuh

### 7. Packages

- 3 paket: Reguler, Plus, VIP
- Fitur comparison
- CTA buttons

### 8. Facilities

- Checklist fasilitas
- Termasuk vs tidak termasuk
- Highlight keunggulan

### 9. Testimonials

- Slider testimoni jamaah
- Rating bintang
- Navigation controls

### 10. Gallery

- Grid foto placeholder
- Modal lightbox
- Lazy loading

### 11. FAQ

- Accordion questions
- 10 pertanyaan umum
- Kategori pertanyaan

### 12. CTA Section

- Call-to-action utama
- Benefits highlights
- Trust indicators

### 13. Contact

- Informasi kontak lengkap
- Jam operasional
- Map placeholder
- Quick links

### 14. Footer

- Company info
- Quick links
- Social media
- WhatsApp CTA

### 15. WhatsApp Float Button

- Button mengambang kanan bawah
- Expandable options
- Quick WhatsApp button kiri

## 🚀 Deployment ke DirectAdmin

### 1. Build Project

```bash
npm run build
```

### 2. Upload ke Hosting

- Zip folder `dist/`
- Upload ke DirectAdmin File Manager
- Extract di `/domains/idetourtravel.com/public_html/`

### 3. File yang Harus Ada

```
public_html/
├── index.html
├── .htaccess
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    ├── js/
    └── images/
```

### 4. Verifikasi

- Pastikan semua file ter-upload
- Test navigasi anchor
- Test WhatsApp buttons
- Check mobile responsiveness

## 🔧 Konfigurasi

### Update Informasi Website

Edit `src/config/site.ts`:

```typescript
export const site = {
  siteName: "Aisyah Tour",
  whatsAppNumber: "62812XXXXXXX",
  email: "info@idetourtravel.com",
  alamat: "Jl. Contoh No. 123, Kota, Indonesia",
  // ... lainnya
};
```

### Update Data Dummy

Edit `src/data/index.ts` untuk:

- Paket dan harga
- Jadwal keberangkatan
- Testimoni jamaah
- FAQ

### Update Meta Tags

Edit `index.html` untuk:

- Title dan description
- Open Graph tags
- Twitter Card
- Structured data

## 📊 Performance & SEO

### Optimasi

- Lazy loading komponen
- Image optimization
- CSS/JS minification
- Gzip compression
- Browser caching

### SEO Features

- Meta tags lengkap
- Structured data JSON-LD
- Sitemap XML
- Robots.txt
- Canonical URLs
- Open Graph tags

### Accessibility

- ARIA labels
- Keyboard navigation
- Focus management
- Color contrast AA
- Screen reader friendly

## 🎯 Target Audience

- Jamaah Umrah & Haji Indonesia
- Keluarga muslim
- Usia 25-65 tahun
- Budget menengah ke atas
- Mencari layanan premium

## 📈 Analytics & Tracking

### Google Analytics

Tambahkan GA4 tracking code di `index.html`

### WhatsApp Tracking

Semua link WhatsApp sudah include UTM parameters

### Conversion Tracking

Track CTA button clicks dan form submissions

## 🔒 Security

### Headers

- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

### File Protection

- Block access ke file sensitif
- Prevent hotlinking
- Secure .htaccess

## 📱 Mobile Optimization

- Responsive design
- Touch-friendly buttons
- Optimized images
- Fast loading
- PWA ready

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## 📝 Maintenance

### Regular Updates

- Update dependencies
- Refresh content
- Monitor performance
- Check broken links

### Content Updates

- Jadwal keberangkatan
- Harga paket
- Testimoni baru
- FAQ updates

## 🤝 Support

Untuk bantuan teknis atau pertanyaan:

- Email: support@idetourtravel.com
- WhatsApp: +62 812-XXXX-XXX
- Documentation: Lihat komentar kode

## 📄 License

Proyek ini dibuat untuk Aisyah Tour. Semua hak dilindungi.

---

**Dibuat dengan ❤️ untuk jamaah Indonesia**
