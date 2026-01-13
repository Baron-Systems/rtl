// Config loader for static JSON file
// Loads config from public/config.json only (no localStorage, no API)

const CONFIG_FILE_PATH = '/config.json';

export async function fetchConfig(): Promise<any | null> {
  try {
    const response = await fetch(CONFIG_FILE_PATH, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn('Failed to fetch config file, using defaults');
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching config from file:', error);
    return null;
  }
}

/**
 * Export config as JSON file for download
 * User can then manually update public/config.json and redeploy
 */
export function exportConfigAsJSON(config: any): void {
  if (typeof window === 'undefined') return;

  try {
    const jsonString = JSON.stringify(config, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error exporting config:', error);
    throw error;
  }
}

/**
 * Copy config JSON to clipboard
 */
export async function copyConfigToClipboard(config: any): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  try {
    const jsonString = JSON.stringify(config, null, 2);
    await navigator.clipboard.writeText(jsonString);
    return true;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    // Fallback for older browsers
    try {
      const textArea = document.createElement('textarea');
      textArea.value = JSON.stringify(config, null, 2);
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (fallbackError) {
      console.error('Fallback copy failed:', fallbackError);
      return false;
    }
  }
}

