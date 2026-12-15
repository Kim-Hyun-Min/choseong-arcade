function coast(){
 const c=$('sea'),g=c.getContext('2d'),w=c.width=180,h=c.height=180
 let seed=724,r=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 function box(x,y,a,b,color){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),a,b)}
 function disk(x,y,a,b,col){for(let i=-b;i<=b;i++){let j=Math.round(a*Math.sqrt(1-i*i/b/b));box(x-j,y+i,2*j+1,1,col)}}
 ;['#a7bafa','#b2c6ff','#bdd2ff','#c8ddff','#d9e4ff','#f5e3fa','#ffe6df'].forEach((col,i)=>box(0,i*13,w,14,col))
 disk(133,54,13,13,'#fff6ce')
 for(let [x,y,n] of [[4,38,48],[35,57,29],[110,35,36],[143,64,40],[76,47,18],[-12,16,42]]){
 for(let i=0;i<n;i++){let a=Math.floor((Math.sin(i*.28)+2)*Math.sin(i/n*Math.PI)*n/10);box(x+i,y-a,1,a+1,'#fff8f3');box(x+i,y,1,2,'#e8dbfc')}
 box(x+n+3,y,5,1,'#fffafa')}
 for(let x=0;x<w;x++){let a=Math.round(10+6*Math.sin(x*.09)+3*Math.sin(x*.16));box(x,86-a,1,a,'#b2a9df');box(x,86-Math.floor(a*.62),1,a,'#908ec7')}
 box(0,85,w,45,'#75bbdf');box(0,96,w,36,'#70d0d7');box(0,110,w,20,'#96e4d9')
 for(let i=0;i<200;i++)box(r(180),85+r(40),1+r(9),1,['#fff8e8','#adeaf1','#82cbec'][r(3)])
 for(let x=0;x<70;x++){let y=77+Math.floor(x*.24+2*Math.sin(x*.23));box(x,y,1,95-y,'#847f9c');box(x,y,1,3,'#82b79a');box(x,y+3,1,2,'#659a89')}
 const edge='#66597f'
 for(let i=0;i<34;i++){let a=5+Math.floor(i/10);box(28-a,48+i,a*2+1,1,edge);box(29-a,48+i,a*2-1,1,i%16<7?'#ef8991':'#fff3df');box(28+a-3,48+i,3,1,i%16<7?'#ca687c':'#d7c7da')}
 box(21,39,15,10,edge);box(23,40,11,7,'#fff1ac');box(27,40,2,7,edge);box(19,47,19,2,edge);box(28,28,1,8,edge)
 for(let i=0;i<7;i++){box(28-i,32+i,i*2+1,1,edge);if(i>1)box(30-i,32+i,i*2-3,1,'#df768d')}
 box(26,72,4,8,edge)
 for(let [x,y] of [[68,62],[81,56],[103,66],[150,24]])for(let i=-4;i<=4;i++)box(x+i,y+Math.floor(2*Math.cos(i*.55)),1,1,edge)
 for(let x=0;x<w;x++){let y=119+Math.floor(Math.sin(x*.06)*3);box(x,y,1,70,'#f9dda9');box(x,y,1,3,'#fff7df');box(x,y+3,1,2,'#edd0a8')}
 for(let i=0;i<130;i++)box(r(180),127+r(54),1+r(4),1,r(2)?'#e9bd92':'#fff1c2')
 disk(90,155,25,4,'#e4b68c')
 for(let side of [0,1])for(let i=0;i<60;i++){let x=r(48),y=115+Math.floor(x*.9)+r(46);if(side)x=179-x;disk(x,y,9,7,'#51877f');disk(x,y-2,8,6,'#73b591');disk(x-1,y-4,6,3,'#a4d68e')}
 for(let i=0;i<55;i++){let x=r(49),y=120+Math.floor(x*.9)+r(38);if(i%2)x=179-x;let p=['#fff9e0','#ffb6ca','#dcc6ff'][i%3];box(x-2,y-1,5,3,p);box(x-1,y-2,3,5,p);box(x,y,1,1,'#ee985d')}
}
