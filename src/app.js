import { BouquetCanvas } from "./components/BouquetCanvas.js";
import { mountBouquetControls } from "./components/BouquetControls.js";
const canvas=document.querySelector("#art"),bouquet=document.querySelector("#bouquet"),message=document.querySelector("#recipient"),signature=document.querySelector("#signature"),status=document.querySelector("#status"),download=document.querySelector("#download");
const settings=()=>({bouquet:bouquet.value,message:message.value,signature:signature.value});
const renderer=new BouquetCanvas(canvas,settings);
const draw=elapsed=>renderer.draw(elapsed);
mountBouquetControls({bouquet,message,signature,canvas,draw,status,download});
let started=performance.now();
function animate(now){draw(now-started);requestAnimationFrame(animate);}
requestAnimationFrame(animate);