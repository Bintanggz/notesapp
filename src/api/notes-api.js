const BASE_URL = 'https://notes-api.dicoding.dev/v2';

class NotesAPI {
  static async getAllNotes() {
    try {
      const response = await fetch(`${BASE_URL}/notes`);
      if (!response.ok) {
        throw new Error('Failed to fetch notes');
      }
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw error;
    }
  }

  static async getArchivedNotes() {
    try {
      const response = await fetch(`${BASE_URL}/notes/archived`);
      if (!response.ok) {
        throw new Error('Failed to fetch archived notes');
      }
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching archived notes:', error);
      throw error;
    }
  }

  static async createNote(title, body) {
    try {
      const response = await fetch(`${BASE_URL}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          body,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create note');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  }

  static async deleteNote(id) {
    try {
      const response = await fetch(`${BASE_URL}/notes/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete note');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }

  static async archiveNote(id) {
    try {
      const response = await fetch(`${BASE_URL}/notes/${id}/archive`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to archive note');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error archiving note:', error);
      throw error;
    }
  }

  static async unarchiveNote(id) {
    try {
      const response = await fetch(`${BASE_URL}/notes/${id}/unarchive`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to unarchive note');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error unarchiving note:', error);
      throw error;
    }
  }
}

export default NotesAPI;
