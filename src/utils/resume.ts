import { PROFILE } from '../data/portfolio';

export type ResumeDownloadResult = 'started' | 'missing';

export async function downloadResume(): Promise<ResumeDownloadResult> {
  try {
    const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    // Vite dev/preview SPA fallback returns index.html with 200 OK for missing files
    if (!response.ok || contentType.includes('text/html')) {
      return 'missing';
    }

    const link = document.createElement('a');
    link.href = PROFILE.resumePath;
    link.download = PROFILE.resumeFilename;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return 'started';
  } catch {
    return 'missing';
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
