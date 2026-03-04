import NotesAPI from '../api/notes-api.js';

class AppShell extends HTMLElement {
  constructor() {
    super();
    this.activeTab = 'active';
    this.isLoading = false;
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
    this.loadNotes();
  }

  render() {
    this.innerHTML = `
      <header>
        <h1>📝 My Notes App</h1>
        <p>Dicoding JavaScript Assignment</p>
      </header>

      <div class="app-container">
        <div class="tabs-container">
          <button class="tab-button active" data-tab="active">
            Active Notes
          </button>
          <button class="tab-button" data-tab="archived">
            Archived Notes
          </button>
        </div>

        <div id="alerts"></div>

        <div id="loading"></div>

        <note-form></note-form>

        <div id="active-notes">
          <note-list id="active-list"></note-list>
        </div>

        <div id="archived-notes" style="display: none;">
          <note-list id="archived-list"></note-list>
        </div>
      </div>
    `;
  }

  setupEventListeners() {
    // Tab switching
    const tabButtons = this.querySelectorAll('.tab-button');
    tabButtons.forEach((button) => {
      button.addEventListener('click', (e) => this.switchTab(e));
    });

    // Form submission
    const noteForm = this.querySelector('note-form');
    if (noteForm) {
      noteForm.addEventListener('note-added', () => this.loadNotes());
    }

    // Note deletion
    document.addEventListener('note-deleted', () => this.loadNotes());
    document.addEventListener('note-archived', () => this.loadNotes());
    document.addEventListener('note-unarchived', () => this.loadNotes());
  }

  switchTab(e) {
    const tab = e.target.dataset.tab;
    this.activeTab = tab;

    // Update buttons
    const buttons = this.querySelectorAll('.tab-button');
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    // Show/hide content
    const activeNotes = this.querySelector('#active-notes');
    const archivedNotes = this.querySelector('#archived-notes');

    if (tab === 'active') {
      activeNotes.style.display = 'block';
      archivedNotes.style.display = 'none';
    } else {
      activeNotes.style.display = 'none';
      archivedNotes.style.display = 'block';
    }
  }

  showLoading() {
    const loadingContainer = this.querySelector('#loading');
    loadingContainer.innerHTML = '<loading-spinner></loading-spinner>';
  }

  hideLoading() {
    const loadingContainer = this.querySelector('#loading');
    loadingContainer.innerHTML = '';
  }

  showAlert(message, type = 'success') {
    const alertsContainer = this.querySelector('#alerts');
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;

    alertsContainer.innerHTML = '';
    alertsContainer.appendChild(alertDiv);

    setTimeout(() => {
      alertDiv.remove();
    }, 3000);
  }

  async loadNotes() {
    try {
      this.showLoading();
      const activeNotes = await NotesAPI.getAllNotes();
      const archivedNotes = await NotesAPI.getArchivedNotes();

      const activeList = this.querySelector('#active-list');
      const archivedList = this.querySelector('#archived-list');

      activeList.setNotes(activeNotes);
      archivedList.setNotes(archivedNotes);

      this.hideLoading();
    } catch (error) {
      this.hideLoading();
      this.showAlert('Gagal memuat catatan', 'error');
      console.error('Error loading notes:', error);
    }
  }
}

customElements.define('app-shell', AppShell);
