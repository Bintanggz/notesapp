import NotesAPI from '../api/notes-api.js';

class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.isSubmitting = false;
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  render() {
    this.innerHTML = `
      <div class="form-card">
        <h2>Tambah Catatan Baru</h2>
        <form id="noteForm">
          <div class="form-group">
            <label for="noteTitle">Judul <span style="color: red;">*</span></label>
            <input 
              type="text" 
              id="noteTitle" 
              placeholder="Masukkan judul catatan..."
              maxlength="50"
              required
            />
            <div class="char-count">
              <span id="titleCount">0</span>/50
            </div>
          </div>

          <div class="form-group">
            <label for="noteBody">Isi Catatan <span style="color: red;">*</span></label>
            <textarea 
              id="noteBody" 
              placeholder="Masukkan isi catatan..."
              required
            ></textarea>
            <div class="char-count">
              <span id="bodyCount">0</span> karakter
            </div>
          </div>

          <button 
            type="submit" 
            class="form-button" 
            id="submitBtn"
          >
            Simpan Catatan
          </button>
        </form>
      </div>
    `;
  }

  setupEventListeners() {
    const form = this.querySelector('#noteForm');
    const titleInput = this.querySelector('#noteTitle');
    const bodyTextarea = this.querySelector('#noteBody');
    const titleCount = this.querySelector('#titleCount');
    const bodyCount = this.querySelector('#bodyCount');

    if (titleInput && bodyTextarea) {
      titleInput.addEventListener('input', (e) => {
        titleCount.textContent = e.target.value.length;
      });

      bodyTextarea.addEventListener('input', (e) => {
        bodyCount.textContent = e.target.value.length;
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    if (this.isSubmitting) return;

    const titleInput = this.querySelector('#noteTitle');
    const bodyTextarea = this.querySelector('#noteBody');
    const submitBtn = this.querySelector('#submitBtn');

    const title = titleInput.value.trim();
    const body = bodyTextarea.value.trim();

    if (!title || !body) {
      alert('Judul dan isi catatan tidak boleh kosong!');
      return;
    }

    this.isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyimpan...';

    try {
      await NotesAPI.createNote(title, body);

      // Reset form
      titleInput.value = '';
      bodyTextarea.value = '';
      this.querySelector('#titleCount').textContent = '0';
      this.querySelector('#bodyCount').textContent = '0';

      // Dispatch custom event
      this.dispatchEvent(
        new CustomEvent('note-added', { bubbles: true, composed: true })
      );

      // Show success message (via app-shell)
      const appShell = document.querySelector('app-shell');
      if (appShell && appShell.showAlert) {
        appShell.showAlert('Catatan berhasil ditambahkan!', 'success');
      }
    } catch (error) {
      console.error('Error creating note:', error);
      alert('Gagal menambahkan catatan. Silahkan coba lagi.');
    } finally {
      this.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Simpan Catatan';
    }
  }
}

customElements.define('note-form', NoteForm);
