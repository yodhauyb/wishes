// Keep user photos browser-local while preparing a draft. Resize without cropping,
// preserve alpha using WebP/PNG, and never silently fall back to a large original.
export const MAX_PHOTO_BYTES = 180 * 1024;
export const MAX_PHOTO_EDGE = 1440;
const MIN_EDGE = 420;
const MAX_INPUT_BYTES = 25 * 1024 * 1024;

export function fitImage(width: number, height: number, maxEdge: number) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || maxEdge <= 0) throw new Error('Invalid image dimensions');
  const scale = Math.min(1, maxEdge / Math.max(width,height));
  return {width: Math.max(1,Math.round(width*scale)), height: Math.max(1,Math.round(height*scale))};
}

export type EncodedPhoto = {blob:Blob; width:number; height:number};
type Encoder = (width:number,height:number,quality:number)=>Promise<Blob|null>;

// The same bounded plan is usable with a canvas encoder and a test encoder.
export async function encodeWithinBudget(width:number,height:number,encode:Encoder):Promise<EncodedPhoto> {
  let edge = Math.min(MAX_PHOTO_EDGE,Math.max(width,height));
  for(let attempt=0;attempt<8;attempt++){
    const fitted=fitImage(width,height,edge);
    for(const quality of [.84,.74,.64,.54]){
      const blob=await encode(fitted.width,fitted.height,quality);
      if(blob && blob.size>0 && blob.size<=MAX_PHOTO_BYTES)return {blob,...fitted};
    }
    if(edge<=MIN_EDGE)break;
    edge=Math.max(Math.min(edge-1,MIN_EDGE),Math.floor(edge*.77));
  }
  throw new Error('This photo is too large to prepare. Try a smaller or less detailed image.');
}

function readDataURL(blob:Blob):Promise<string>{
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Could not read image'));
    reader.onerror=reader.onabort=()=>reject(new Error('Could not read image'));
    reader.readAsDataURL(blob);
  });
}

async function loadImage(file:Blob):Promise<{image:CanvasImageSource;width:number;height:number;close:()=>void}>{
  if(typeof createImageBitmap==='function'){
    try{
      const bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
      return {image:bitmap,width:bitmap.width,height:bitmap.height,close:()=>bitmap.close()};
    }catch{/* Some browser/format combinations only decode in an image element. */}
  }
  const url=URL.createObjectURL(file);
  try{
    const image=new Image();
    image.src=url;
    await image.decode();
    if(!image.naturalWidth||!image.naturalHeight)throw new Error('Empty image');
    return {image,width:image.naturalWidth,height:image.naturalHeight,close:()=>URL.revokeObjectURL(url)};
  }catch{URL.revokeObjectURL(url);throw new Error('Unsupported or damaged photo. Try JPEG, PNG or WebP.');}
}

export async function compressUploadedPhoto(file:File):Promise<{url:string;originalBytes:number;optimizedBytes:number}>{
  if(!file.type.startsWith('image/')||file.size===0||file.size>MAX_INPUT_BYTES)throw new Error('Choose an image under 25 MB.');
  // GIF animations are a distinct media type: preserve small ones, reject larger ones instead of flattening them.
  if(file.type==='image/gif'){
    if(file.size>MAX_PHOTO_BYTES)throw new Error('Please choose a still photo, or a GIF under 180 KB.');
    return {url:await readDataURL(file), originalBytes:file.size, optimizedBytes:file.size};
  }
  if(file.type==='image/svg+xml')throw new Error('Choose a JPEG, PNG, WebP or similar photo instead of SVG.');
  const source=await loadImage(file);
  const canvas=document.createElement('canvas');
  try{
    // A browser decode is performed one at a time in the uploader to avoid mobile memory spikes.
    // Read back only the scaled canvas, not the unbounded original.
    const encoded=await encodeWithinBudget(source.width,source.height,async(width,height,quality)=>{
      canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d',{alpha:true});
      if(!ctx)throw new Error('Photo optimization unavailable');
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      ctx.drawImage(source.image,0,0,width,height);
      // Safari/older engines may return PNG when WebP output is unavailable.
      // PNG preserves transparency; large JPEG inputs can instead use JPEG if opaque.
      const preferred=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/webp',quality));
      if(preferred?.type==='image/webp' || (preferred && preferred.size<=MAX_PHOTO_BYTES))return preferred;
      if(file.type==='image/jpeg'||file.type==='image/jpg'){
        return new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
      }
      return preferred;
    });
    // Re-encode rather than retaining the original metadata.
    const optimized=encoded.blob;
    return {url:await readDataURL(optimized),originalBytes:file.size,optimizedBytes:optimized.size};
  }finally{
    source.close();canvas.width=1;canvas.height=1;
  }
}

// Data URLs are stored inline today. Enforce a generous, but bounded total per newly
// published gift; external URLs are not counted here and previously saved gifts stay untouched.
export const MAX_INLINE_MEDIA_BYTES = 4 * 1024 * 1024;
export function inlineMediaBytes(value:unknown):number{
  if(typeof value!=='string'||!value.startsWith('data:'))return 0;
  // Actual JSON/database string bytes (base64 is ASCII, roughly 4/3 raw file bytes).
  return new TextEncoder().encode(value).byteLength;
}
