class NoteList extends HTMLElement {
  constructor() {
    super();
    this.notes = [];
  }

  connectedCallback() {
    this.render();
  }

  setNotes(notes) {
    this.notes = notes;
    this.render();
  }

  render() {
    if (this.notes.length === 0) {
      this.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <h2>Tidak ada catatan</h2>
          <p>Mulai buat catatan baru untuk melihat catatan Anda di sini.</p>
        </div>
      `;
    } else {
      const notesHTML = `
        <div class="notes-grid">
          ${this.notes
            .map(
              (note) => `
            <note-item
              data-id="${note.id}"
              data-title="${this.escapeHtml(note.title)}"
              data-body="${this.escapeHtml(note.body)}"
              data-date="${note.createdAt}"
              data-archived="${note.archived || false}"
            ></note-item>
          `
            )
            .join('')}
        </div>
      `;
      this.innerHTML = notesHTML;
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('note-list', NoteList);
