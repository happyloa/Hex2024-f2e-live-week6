import widths from "~/data/image-widths.json";

/** public/images 底下的圖片，不含寬度與副檔名，例如 desktop/home/banner */
export type ImageName = keyof typeof widths;

const url = (name: ImageName, width: number) => `/images/${name}-${width}.webp`;

/**
 * 每張圖有 1 倍、2 倍等寬度的檔案，寬度記在 data/image-widths.json。
 * 瀏覽器依 sizes（圖片在畫面上的寬度）和螢幕密度挑合適的檔案。
 */
export const imageSrcset = (name: ImageName) =>
  widths[name].map((width) => `${url(name, width)} ${width}w`).join(", ");

export const imageSource = (name: ImageName, sizes: string) => ({
  sizes,
  srcset: imageSrcset(name),
  src: url(name, widths[name][0]!),
});

export type ImageSource = ReturnType<typeof imageSource>;
