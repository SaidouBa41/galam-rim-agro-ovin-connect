/* Compression des photos avant envoi : une photo de téléphone (3-8 Mo) devient ~150-300 Ko,
   sans perte visible. Les pages se chargent beaucoup plus vite, surtout en 3G/4G. */
window.RIMPhoto=(function(){
 const MAX=1600,Q=0.82;
 async function compress(file){
  try{
   if(!file||!/^image\/(jpeg|png|webp)$/.test(file.type))return file;
   let bmp;
   try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){bmp=await createImageBitmap(file)}
   const k=Math.min(1,MAX/Math.max(bmp.width,bmp.height));
   const w=Math.round(bmp.width*k),h=Math.round(bmp.height*k);
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(bmp,0,0,w,h);
   if(bmp.close)bmp.close();
   const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',Q));
   if(!blob||blob.size>=file.size&&k===1)return file;
   const name=(file.name||'photo').replace(/\.[^.]+$/,'')+'.jpg';
   return new File([blob],name,{type:'image/jpeg',lastModified:Date.now()});
  }catch(e){return file}
 }
 return{compress};
})();
