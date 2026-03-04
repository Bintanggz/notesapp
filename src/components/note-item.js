import NotesAPI from '../api/notes-api.js';
import { formatDate } from '../api/utils.js';

class NoteItem extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  get noteId() {
    return this.dataset.id;
  }

  get noteTitle() {
    return this.dataset.title;
  }

  get noteBody() {
    return this.dataset.body;
  }

  get noteDate() {
    return this.dataset.date;
  }

  get isArchived() {
    return this.dataset.archived === 'true';
  }

  render() {
    const formattedDate = formatDate(this.noteDate);
    const archivedClass = this.isArchived ? 'archived' : '';
    const archiveButtonText = this.isArchived ? 'Buka Arsip' : 'Arsipkan';
    const archiveButtonClass = this.isArchived
      ? 'btn-unarchive'
      : 'btn-archive';

    this.innerHTML = `
      <div class="note-card ${archivedClass}">
        <h3 class="note-title">${this.noteTitle}</h3>
        <p class="note-body">${this.noteBody}</p>
        <div class="note-date">${formattedDate}</div>
        <div class="note-actions">
          <button class="btn-small btn-delete" id="deleteBtn">
            Hapus
          </button>
          <button class="btn-small ${archiveButtonClass}" id="archiveBtn">
            ${archiveButtonText}
          </button>
        </div>
      </div>
    `;
  }

  setupEventListeners() {
    const deleteBtn = this.querySelector('#deleteBtn');
    const archiveBtn = this.querySelector('#archiveBtn');

    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => this.handleDelete());
    }
    if (archiveBtn) {
      archiveBtn.addEventListener('click', () => this.handleArchive());
    }
  }

  async handleDelete() {
    if (!confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      return;
    }

    try {
      await NotesAPI.deleteNote(this.noteId);
      document.dispatchEvent(
        new CustomEvent('note-deleted', { bubbles: true })
      );
    } catch (error) {
      console.error('Error deleting note:', error);
      alert('Gagal menghapus catatan. Silahkan coba lagi.');
    }
  }

  async handleArchive() {
    try {
      if (this.isArchived) {
        await NotesAPI.unarchiveNote(this.noteId);
        document.dispatchEvent(
          new CustomEvent('note-unarchived', { bubbles: true })
        );
      } else {
        await NotesAPI.archiveNote(this.noteId);
        document.dispatchEvent(
          new CustomEvent('note-archived', { bubbles: true })
        );
      }
    } catch (error) {
      console.error('Error archiving note:', error);
      alert('Gagal mengubah status arsip. Silahkan coba lagi.');
    }
  }
}

customElements.define('note-item', NoteItem);
