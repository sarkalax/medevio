/**
 * Zmenší fotku z mobilu před nahráním (limit Medevio je 5 MB, fotoaparáty dávají víc).
 * Běží v prohlížeči. Orientaci z EXIF respektuje prohlížeč sám.
 */
export async function compressImage(
    file: File,
    maxSide = 2048,
    quality = 0.85,
): Promise<Blob> {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Canvas není k dispozici.")
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    return new Promise((resolve, reject) =>
        canvas.toBlob(
            (blob) =>
                blob ? resolve(blob) : reject(new Error("Snímek se nepodařilo zmenšit.")),
            "image/jpeg",
            quality,
        ),
    )
}
