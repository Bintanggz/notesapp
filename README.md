# Notes App - Dicoding Assignment

Proyek Notes App yang dibuat dengan Vanilla JavaScript menggunakan Web Components, Fetch API, dan Webpack.

## 📋 Fitur

✅ **Fitur Wajib:**

- GET /notes - Menampilkan daftar catatan aktif
- POST /notes - Menambah catatan baru
- DELETE /notes/{id} - Menghapus catatan

✅ **Fitur Arsip:**

- GET /notes/archived - Menampilkan daftar catatan yang diarsipkan
- POST /notes/{id}/archive - Mengarsipkan catatan
- POST /notes/{id}/unarchive - Membuka arsipan catatan

✅ **Fitur Tambahan:**

- Loading indicator saat request API berjalan
- Error handling dengan try/catch dan alert
- Web Components untuk UI yang reusable
- Responsive design untuk desktop dan mobile
- Character counter untuk input form
- Formatted date display
- Tab navigation untuk active dan archived notes
- Custom CSS styling dengan gradient dan animations

## 📁 Struktur Folder

```
notesapp/
├── src/
│   ├── components/
│   │   ├── app-shell.js          # Main shell component
│   │   ├── note-form.js          # Form untuk tambah catatan
│   │   ├── note-list.js          # Container untuk list catatan
│   │   ├── note-item.js          # Individual note card component
│   │   └── loading-spinner.js    # Loading indicator component
│   ├── api/
│   │   ├── notes-api.js          # API service untuk fetch data
│   │   └── utils.js              # Utility functions
│   ├── styles/
│   │   └── style.css             # Global styling
│   ├── index.html                # Template HTML
│   └── index.js                  # Entry point
├── dist/                         # Production build output
├── package.json                  # Project dependencies & scripts
├── webpack.config.js             # Webpack configuration
├── .prettierrc                    # Prettier configuration
├── .gitignore                    # Git ignore rules
└── README.md                     # Documentation
```

## 🚀 Cara Menggunakan

### 1. Install Dependencies

```bash
npm install
```

### 2. Development Server

```bash
npm run start-dev
```

- Server akan berjalan di `http://localhost:8080`
- Auto-reload saat ada perubahan file

### 3. Production Build

```bash
npm run build
```

- Output akan disimpan di folder `dist/`
- File akan di-minify dan di-optimize

## 📝 Deskripsi File

### Components

**app-shell.js**

- Main container component
- Mengelola state aplikasi (active/archived tabs)
- Handle event dari child components
- Loading dan alert management

**note-form.js**

- Web Component untuk form input catatan
- Validasi input (title dan body)
- Character counter
- Submit handler dengan error handling

**note-list.js**

- Container untuk menampilkan daftar catatan
- Menerima array notes dan render note-item
- Empty state jika tidak ada catatan

**note-item.js**

- Individual note card component
- Menampilkan: judul, isi, tanggal, aksi buttons
- Handle delete dan archive/unarchive actions
- Formatted date display

**loading-spinner.js**

- Loading indicator component
- CSS animation spinner

### API

**notes-api.js**

- Service untuk semua API calls
- Methods: getAllNotes, getArchivedNotes, createNote, deleteNote, archiveNote, unarchiveNote
- Error handling dengan try/catch
- Async/await syntax

**utils.js**

- Utility functions: formatDate, generateId
- Format tanggal ke format lokal (Indonesia)

### Styling

**style.css**

- Global styling lengkap
- CSS variables untuk theme colors
- Responsive grid layout
- Smooth animations dan transitions
- Mobile-first responsive design
- Gradient backgrounds
- Box shadows dan hover effects

## 🔌 API Endpoints

Base URL: `https://notes-api.dicoding.dev/v2`

| Method | Endpoint                | Deskripsi                 |
| ------ | ----------------------- | ------------------------- |
| GET    | `/notes`                | Ambil semua catatan aktif |
| GET    | `/notes/archived`       | Ambil semua catatan arsip |
| POST   | `/notes`                | Buat catatan baru         |
| DELETE | `/notes/{id}`           | Hapus catatan             |
| POST   | `/notes/{id}/archive`   | Arsipkan catatan          |
| POST   | `/notes/{id}/unarchive` | Buka arsipan catatan      |

## 🛠 Development Tools

- **Webpack**: Module bundler
- **Babel**: JavaScript transpiler
- **HTML Webpack Plugin**: Auto-generate HTML file
- **Style Loader/CSS Loader**: CSS management
- **Prettier**: Code formatting

## 📱 Responsive Design

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (480px - 767px)
- ✅ Small Mobile (<480px)

## ✨ Web Component Features

- Shadow DOM untuk style encapsulation
- Custom HTML elements
- Lifecycle hooks (connectedCallback)
- Event-driven communication
- Reusable components

## 🎨 Tema Warna

- Primary: #6c63ff (Purple)
- Secondary: #f72585 (Pink)
- Background: #f8f9fa (Light Gray)
- Text: #323232 (Dark Gray)

## 🔒 Error Handling

- Try/catch blocks di semua API calls
- User-friendly error messages
- Console logging untuk debugging
- Alert dialogs untuk error notifications

## 📦 Build Optimization

Production build includes:

- Code minification
- Tree shaking untuk unused code
- Asset optimization
- Source map generation (development)

## 📄 License

MIT License

---

**Dikerjakan untuk:** Dicoding Academy JavaScript Assignment
**Teknologi:** Vanilla JavaScript, Web Components, Webpack, ES Modules
