const IMAGE_SIZE_PX = 360;
const IMAGE_TYPE = "image/jpeg";
const IMAGE_QUALITY = 0.82;

export const readSquareImage = async (file: File) => {
  const bitmap = await createImageBitmap(file);

  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) throw new Error("Canvas is not available");

    const cropSize = Math.min(bitmap.width, bitmap.height);
    canvas.width = IMAGE_SIZE_PX;
    canvas.height = IMAGE_SIZE_PX;
    context.fillStyle = "white";
    context.fillRect(0, 0, IMAGE_SIZE_PX, IMAGE_SIZE_PX);
    context.imageSmoothingQuality = "high";
    context.drawImage(
      bitmap,
      (bitmap.width - cropSize) / 2,
      (bitmap.height - cropSize) / 2,
      cropSize,
      cropSize,
      0,
      0,
      IMAGE_SIZE_PX,
      IMAGE_SIZE_PX,
    );

    return canvas.toDataURL(IMAGE_TYPE, IMAGE_QUALITY);
  } finally {
    bitmap.close();
  }
};
