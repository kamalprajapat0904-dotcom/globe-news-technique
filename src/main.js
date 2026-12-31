import * as THREE from 'three';
// Sample: globe + flag-shape placeholder + arc source->target + tiny objects
// + countdown + captions + report box + number count-up. Placeholder data
// only; replace with licensed texture/shapes/flags and examples/story JSON.
const stage=document.getElementById('stage'),canvas=document.getElementById('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
const scene=new THREE.Scene();scene.background=new THREE.Color(0x000000);
const camera=new THREE.PerspectiveCamera(42,9/16,0.1,100);camera.position.z=3.4;
scene.add(new THREE.AmbientLight(0xffffff,0.85));
const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(3,1.5,2);scene.add(sun);
// stars
{const g=new THREE.BufferGeometry(),p=[];for(let i=0;i<900;i++){const r=18,v=new THREE.Vector3().randomDirection().multiplyScalar(r);p.push(v.x,v.y,v.z);}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.035})));}
// globe (procedural placeholder texture; swap licensed Earth texture)
function earthTexture(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#123a6b';x.fillRect(0,0,1024,512);x.fillStyle='#2e6b3e';for(let i=0;i<90;i++){x.beginPath();x.ellipse(Math.random()*1024,90+Math.random()*330,30+Math.random()*110,16+Math.random()*55,Math.random()*3,0,7);x.fill();}const t=new THREE.CanvasTexture(c);return t;}
const globe=new THREE.Group();scene.add(globe);
globe.add(new THREE.Mesh(new THREE.SphereGeometry(1,64,64),new THREE.MeshStandardMaterial({map:earthTexture(),roughness:0.9})));
// atmosphere rim
globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.025,64,64),new THREE.MeshBasicMaterial({color:0x3a7bd5,transparent:true,opacity:0.16,side:THREE.BackSide})));
const ll=(lat,lon,r=1.012)=>{const phi=(90-lat)*Math.PI/180,th=(lon+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(th),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(th));};
// flag-in-shape placeholder: coloured patch mesh on sphere (replace with
// triangulated Natural Earth shape + flag texture clipped inside)
function flagPatch(lat,lon,color,w=0.34,h=0.22){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,12,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.92,side:THREE.DoubleSide}));const p=ll(lat,lon);m.position.copy(p);m.lookAt(p.clone().multiplyScalar(2));globe.add(m);return m;}
flagPatch(55,60,0xd52b1e);flagPatch(49,32,0x005bbb);flagPatch(24,45,0x006c35);
// arc source->target with animated head (verify direction before drawing!)
function arc(a,b,color=0xffffff){const va=ll(...a,1.015),vb=ll(...b,1.015),mid=va.clone().add(vb).normalize().multiplyScalar(1.38);const curve=new THREE.QuadraticBezierCurve3(va,mid,vb);const pts=curve.getPoints(90);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color,transparent:true,opacity:0.9}));globe.add(line);const head=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,12),new THREE.MeshBasicMaterial({color:0xff2a2a}));globe.add(head);return{curve,head};}
const arcs=[arc([55.75,37.61],[50.45,30.52]),arc([15.55,47.55],[24.71,46.67],0xff5555)];
// tiny objects 2-6% width: missile (cone+body), drone swarm (instanced), ship
const missile=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.07,10),new THREE.MeshStandardMaterial({color:0xffffff}));const tip=new THREE.Mesh(new THREE.ConeGeometry(0.01,0.025,10),new THREE.MeshStandardMaterial({color:0xff2a2a}));tip.position.y=0.047;missile.add(body,tip);globe.add(missile);
const drones=new THREE.InstancedMesh(new THREE.ConeGeometry(0.008,0.02,4),new THREE.MeshStandardMaterial({color:0xbbbbbb}),36);globe.add(drones);
const ship=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.018,0.028),new THREE.MeshStandardMaterial({color:0x8899aa}));{const p=ll(26,56);ship.position.copy(p);ship.lookAt(p.clone().multiplyScalar(2));globe.add(ship);}
// HTML overlay timeline (demo loop)
const titleWords=['LAST','24','HOURS'],caps=[['A','truce','begins'],['350','exchanged','tonight'],['A','missile','intercepted']];
const $=id=>document.getElementById(id);$('repLoc').textContent='KYIV · 31 DEC';$('repSrc').textContent='Reuters';$('numLabel').textContent='prisoners exchanged';
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}addEventListener('resize',resize);resize();
const dummy=new THREE.Object3D(),clock=new THREE.Clock();
function frame(){requestAnimationFrame(frame);const t=clock.getElapsedTime(),loop=t%12;
globe.rotation.y=-0.6+Math.sin(loop/12*Math.PI*2)*0.55; // rotate/dive placeholder
camera.position.z=3.4-Math.sin(Math.min(loop/3,1)*Math.PI)*0.85; // dive zoom
$('title').textContent=titleWords.slice(0,1+Math.floor(Math.min(loop,1.5)/0.5)).join(' ');
const cd=Math.max(0,24*60-Math.floor(loop*90));$('countdown').textContent=String(Math.floor(cd/60)).padStart(2,'0')+':'+String(cd%60).padStart(2,'0');
const cap=caps[Math.floor(loop/4)%3];$('caption').innerHTML=cap.map((w,i)=>i===1?`<b>${w}</b>`:w).join(' ');
$('num').textContent=Math.min(350,Math.floor(loop*90)).toLocaleString();
arcs.forEach((a,i)=>{const u=(loop/6+i*0.5)%1;a.head.position.copy(a.curve.getPoint(u));});
const mp=arcs[1].curve.getPoint((loop/6)%1);missile.position.copy(mp);missile.lookAt(mp.clone().multiplyScalar(2));
for(let i=0;i<36;i++){const p=ll(50.4+Math.sin(i*7+t)*0.9,30.5+Math.cos(i*5+t*0.7)*1.3,1.03+0.012*Math.sin(t*2+i));dummy.position.copy(p);dummy.lookAt(p.clone().multiplyScalar(2));dummy.updateMatrix();drones.setMatrixAt(i,dummy.matrix);}drones.instanceMatrix.needsUpdate=true;
renderer.render(scene,camera);}frame();
