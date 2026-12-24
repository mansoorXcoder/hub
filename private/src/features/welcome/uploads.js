const databaseName = 'hub_welcome_images';
const storeName = 'images';
const supportedTypes = /^(image\/(png|jpeg|webp|avif|gif))$/;

async function accessImage(mode, action) {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const request = action(transaction.objectStore(storeName));
      transaction.oncomplete = () => resolve(request?.result);
      transaction.onabort = () => reject(transaction.error);
      transaction.onerror = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

export const loadImage = kind => accessImage('readonly', store => store.get(kind));
export function saveImages(entries) {
  return accessImage('readwrite', store => {
    for (const [kind, image] of entries) store.put(image, kind);
  });
}

export async function prepareImage(file, kind) {
  if (!supportedTypes.test(file.type) || file.size > 18 * 1024 * 1024) {
    throw new Error('Choose a PNG, JPEG, WebP, AVIF or GIF image up to 18 MB.');
  }

  const bitmap = await createImageBitmap(file).catch(() => { throw new Error('This image could not be opened.'); });
  try {
    const scale = Math.min(1, (kind === 'wallpaper' ? 2048 : 1400) / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const result = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.87));
    if (!result) throw new Error('This image could not be prepared.');
    return result;
  } finally {
    bitmap.close();
  }
}

export async function prepareVideo(file) {
  if (!['video/mp4', 'video/webm'].includes(file.type)) {
    throw new Error('Choose an MP4 or WebM video.');
  }
  const video = document.createElement('video');
  const url = URL.createObjectURL(file);
  try {
    await new Promise((resolve, reject) => {
      video.muted = true;
      video.preload = 'metadata';
      video.onloadedmetadata = () => video.videoWidth ? resolve() : reject();
      video.onerror = () => reject();
      video.src = url;
    });
    // Detach the stored Blob from the original file so moving it won't break playback.
    return await new Response(file.stream(), { headers: { 'Content-Type': file.type } }).blob();
  } catch {
    throw new Error('This browser could not open the video. Try another MP4 or WebM.');
  } finally {
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(url);
  }
}
