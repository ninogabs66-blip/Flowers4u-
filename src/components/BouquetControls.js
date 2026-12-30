import { bouquetNames } from "../themes/palettes.js";
export function mountBouquetControls({bouquet,message,signature,canvas,draw,status,download}) {
  bouquet.addEventListener("change",()=>draw(2400));message.addEventListener("input",()=>draw(2400));signature.addEventListener("input",()=>draw(2400));
  document.getElementById("play").addEventListener("click",()=>{draw(0);status.textContent="Enjoy your little flower surprise!";});
  document.getElementById("random").addEventListener("click",()=>{bouquet.value=bouquetNames[Math.floor(Math.random()*bouquetNames.length)];const notes=["you make life bloom ♡","a little sunshine for you","thinking of you","you are loved"];message.value=notes[Math.floor(Math.random()*notes.length)];draw(2400);});
  download.addEventListener("click",()=>{import("../utils/gifExporter.js").then(({downloadBouquetGif})=>downloadBouquetGif(canvas,draw,s=>status.textContent=s,download));});
}