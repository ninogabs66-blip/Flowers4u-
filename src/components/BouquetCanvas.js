import { palettes } from "../themes/palettes.js";
export class BouquetCanvas {
  constructor(canvas, getSettings) { this.canvas=canvas; this.ctx=canvas.getContext("2d"); this.getSettings=getSettings; }
  pixel(x,y,w,h,color){this.ctx.fillStyle=color;this.ctx.fillRect(Math.round(x),Math.round(y),w,h);}
  flower(x,y,r,color,center,kind){
    const c=this.ctx;c.save();c.translate(x,y);const count=kind==="tulips"?6:8;
    for(let k=0;k<count;k++){const a=k*Math.PI*2/count,px=Math.cos(a)*r*.65,py=Math.sin(a)*r*.65;
      if(kind==="tulips"){c.fillStyle=color;c.fillRect(px-5,py-9,10,17);c.fillRect(px-3,py-12,6,5);}
      else{c.fillStyle=color;c.beginPath();c.ellipse(px,py,r*.31,r*.48,a,0,Math.PI*2);c.fill();}
    }
    c.fillStyle=center;c.beginPath();c.arc(0,0,r*.28,0,Math.PI*2);c.fill();c.restore();
  }
  draw(elapsed=0){
    const c=this.ctx,{bouquet,message,signature}=this.getSettings(),p=palettes[bouquet]||palettes.sunny,kind=bouquet;
    c.clearRect(0,0,560,390);const bg=c.createLinearGradient(0,0,0,390);bg.addColorStop(0,"#fff0f1");bg.addColorStop(1,"#f5e2d9");c.fillStyle=bg;c.fillRect(0,0,560,390);
    this.pixel(42,70,7,7,"#ffffff99");this.pixel(492,92,6,6,"#ffffffaa");
    c.fillStyle="#d9a5a1";c.beginPath();c.moveTo(174,215);c.lineTo(386,215);c.lineTo(335,360);c.lineTo(225,360);c.closePath();c.fill();
    c.fillStyle="#f3d2c7";c.beginPath();c.moveTo(195,224);c.lineTo(365,224);c.lineTo(323,350);c.lineTo(237,350);c.closePath();c.fill();
    const flowers=[[218,142,35],[270,102,39],[324,137,34],[246,180,31],[301,181,31],[184,184,26],[355,185,27]];
    c.strokeStyle=p.stems;c.lineWidth=5;c.lineCap="round";
    flowers.forEach(([x,y],i)=>{c.beginPath();c.moveTo(x,y+8);c.quadraticCurveTo(270+(i-3)*8,260,280+(i-3)*4,315);c.stroke();this.pixel(x-22,245+i%3*12,13,6,p.stems);this.pixel(x+10,265+i%2*10,13,6,p.stems);});
    flowers.forEach(([x,y,r],i)=>this.flower(x,y+Math.sin(elapsed/500+i)*2,r,p.petals[i%p.petals.length],p.centers[i%p.centers.length],kind));
    this.pixel(255,290,50,10,"#b9657d");this.pixel(270,300,20,25,"#b9657d");this.pixel(242,300,22,16,"#d9879d");this.pixel(292,300,22,16,"#d9879d");
    const progress=Math.max(0,Math.min(1,(elapsed-500)/1700)),eased=1-Math.pow(1-progress,3);
    if(elapsed>250){c.save();c.translate(280,250-eased*22);const scale=.45+eased*.75;c.scale(scale,scale);c.rotate(-.08*(1-eased));c.fillStyle="#fffaf0";c.strokeStyle="#cda6a0";c.lineWidth=2;c.beginPath();c.roundRect(-72,-31,144,62,8);c.fill();c.stroke();this.pixel(-59,-18,6,6,"#df9aa8");this.pixel(53,17,6,6,"#df9aa8");c.fillStyle="#a45c72";c.textAlign="center";c.font="bold 12px Georgia";let msg=(message.trim()||"just for you ♡");if(msg.length>22)msg=msg.slice(0,21)+"…";c.fillText(msg,0,-1);c.font="10px Georgia";c.fillStyle="#987783";c.fillText(signature.trim()||"with love",0,17);c.restore();}
  }
}