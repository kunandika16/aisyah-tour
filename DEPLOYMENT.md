# 🚀 Panduan Deployment ke DirectAdmin Hosting

## 📋 Persiapan Sebelum Deployment

### 1. Update Konfigurasi Website

Edit file `src/config/site.ts` dengan informasi yang benar:

```typescript
export const site = {
  siteName: "Aisyah Tour",
  tagline: "Layanan Haji & Umrah Nyaman, Amanah, Sesuai Syariah",
  izinPPIU: "PPIU-XXXXX (ganti dengan nomor izin asli)",
  izinPIHK: "PIHK-XXXXX (ganti dengan nomor izin asli)",
  whatsAppNumber: "62812XXXXXXX (ganti dengan nomor WA asli)",
  email: "info@idetourtravel.com",
  alamat: "Jl. Contoh No. 123, Kota, Indonesia (ganti dengan alamat asli)",
  // ... lainnya
};
```

### 2. Update Data Dummy

Edit file `src/data/index.ts`:

- Harga paket yang sebenarnya
- Jadwal keberangkatan yang valid
- Testimoni jamaah yang asli
- FAQ yang relevan

### 3. Update Meta Tags

Edit file `index.html`:

- Title dan description yang sesuai
- URL website yang benar
- Social media links yang valid

## 🔨 Build Project

### 1. Install Dependencies

```bash
npm install
```

### 2. Build untuk Production

```bash
npm run build
```

### 3. Verifikasi Build

Pastikan folder `dist/` berisi:

```
dist/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
└── vite.svg
```

## 📤 Upload ke DirectAdmin

### 1. Login ke DirectAdmin

- Buka panel DirectAdmin
- Login dengan username dan password

### 2. Buka File Manager

- Klik "File Manager"
- Navigasi ke `/domains/idetourtravel.com/public_html/`

### 3. Backup Website Lama (jika ada)

- Rename folder lama menjadi `public_html_old`
- Buat folder baru `public_html`

### 4. Upload File

- Zip folder `dist/` dari komputer
- Upload ZIP ke DirectAdmin
- Extract ZIP di `public_html`

### 5. Upload File Tambahan

Upload file-file berikut ke root `public_html`:

- `.htaccess`
- `robots.txt`
- `sitemap.xml`

## ⚙️ Konfigurasi Server

### 1. Verifikasi .htaccess

Pastikan file `.htaccess` berisi:

```apache
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]
RewriteRule . /index.html [L]
```

### 2. Test Rewrite Rules

- Buka website
- Test navigasi anchor (#layanan, #paket, dll)
- Pastikan semua section bisa diakses

### 3. Check File Permissions

- `index.html`: 644
- `.htaccess`: 644
- Folder `assets/`: 755
- File dalam `assets/`: 644

## 🧪 Testing & Verifikasi

### 1. Test Website

- Buka website di browser
- Test semua section
- Test navigasi mobile
- Test WhatsApp buttons

### 2. Test Performance

- Gunakan Google PageSpeed Insights
- Test di mobile dan desktop
- Verifikasi caching berfungsi

### 3. Test SEO

- Verifikasi meta tags
- Check structured data
- Test sitemap.xml
- Test robots.txt

## 🔧 Troubleshooting

### Masalah Umum

#### 1. Website Blank/Error

- Check error log di DirectAdmin
- Verifikasi file `index.html` ada
- Check permission file

#### 2. CSS/JS Tidak Load

- Verifikasi folder `assets/` ada
- Check permission folder
- Clear browser cache

#### 3. Navigasi Anchor Tidak Bekerja

- Verifikasi `.htaccess` ter-upload
- Check RewriteEngine On
- Test di browser berbeda

#### 4. WhatsApp Button Error

- Verifikasi nomor WA di config
- Check format URL WhatsApp
- Test di mobile device

### Log Files

- Error log: `/var/log/httpd/error_log`
- Access log: `/var/log/httpd/access_log`
- DirectAdmin log: `/var/log/directadmin/`

## 📱 Post-Deployment

### 1. Update Search Engines

- Submit sitemap ke Google Search Console
- Submit sitemap ke Bing Webmaster Tools
- Request indexing halaman utama

### 2. Setup Analytics

- Install Google Analytics 4
- Setup conversion tracking
- Monitor performance

### 3. Setup Monitoring

- Setup uptime monitoring
- Monitor error rates
- Setup backup otomatis

## 🔒 Security Checklist

- [ ] File `.env` tidak ter-upload
- [ ] Folder `node_modules/` tidak ter-upload
- [ ] File `.git/` tidak ter-upload
- [ ] `.htaccess` memblokir file sensitif
- [ ] Security headers aktif
- [ ] Hotlinking protection aktif

## 📞 Support

Jika ada masalah teknis:

1. Check error log terlebih dahulu
2. Verifikasi semua file ter-upload
3. Test di browser berbeda
4. Clear cache browser
5. Hubungi support hosting jika diperlukan

## 🎯 Checklist Deployment

- [ ] Build project berhasil
- [ ] Semua file ter-upload
- [ ] .htaccess ter-upload
- [ ] Website bisa diakses
- [ ] Navigasi anchor berfungsi
- [ ] WhatsApp buttons berfungsi
- [ ] Mobile responsive
- [ ] Performance optimal
- [ ] SEO tags lengkap
- [ ] Security headers aktif

---

**Selamat! Website Aisyah Tour sudah live dan siap digunakan.**
