/** Membentuk path gambar dari nama file. Kosong = placeholder. */
function buildPath(folder: string, file: string) {
  if (!file) return ''
  return file.startsWith('/') ? file : `${folder}/${file}`
}

export const projectImage = (file: string) => buildPath('/images/projects', file)

export const galleryImage = (file: string) => buildPath('/images/gallery', file)

export const heroImage = (file: string) => buildPath('/images', file)
