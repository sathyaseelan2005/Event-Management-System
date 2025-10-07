export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const isUpcoming = (dateString: string): boolean => {
  return new Date(dateString) > new Date();
};

export const isPast = (dateString: string): boolean => {
  return new Date(dateString) < new Date();
};

export const isValidUrl = (url: string): boolean => {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
};

export const getFileTypeFromUrl = (url: string): string => {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname.toLowerCase();
    
    if (pathname.includes('google.com/forms') || pathname.includes('forms.gle')) {
      return 'Google Form';
    } else if (pathname.endsWith('.pdf')) {
      return 'PDF Document';
    } else if (pathname.endsWith('.xlsx') || pathname.endsWith('.xls')) {
      return 'Excel Spreadsheet';
    } else if (pathname.endsWith('.docx') || pathname.endsWith('.doc')) {
      return 'Word Document';
    } else if (pathname.endsWith('.pptx') || pathname.endsWith('.ppt')) {
      return 'PowerPoint Presentation';
    } else {
      return 'File Link';
    }
  } catch {
    return 'File Link';
  }
};