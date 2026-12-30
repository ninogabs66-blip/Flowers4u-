export function downloadBouquetGif(canvas, drawFrame, onStatus, button) {
  if (typeof GIF === "undefined") { onStatus("GIF encoder could not load. Check your internet connection."); return; }
  button.disabled=true;onStatus("Making your animated GIF…");
  const gif=new GIF({workers:2,quality:10,width:560,height:390,workerScript:"https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js",repeat:0});
  for(let ms=0;ms<=3200;ms+=100){drawFrame(ms);gif.addFrame(canvas.getContext("2d"),{copy:true,delay:100});}
  gif.on("finished",blob=>{const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="flowers4u-bouquet.gif";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);button.disabled=false;onStatus("Your GIF is ready — enjoy sharing your bouquet!");});
  gif.on("abort",()=>{button.disabled=false;onStatus("GIF export was cancelled.");});gif.render();
}