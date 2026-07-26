document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('mensurationCanvas');
  const ctx = canvas.getContext('2d');
  const shapeSelect = document.getElementById('shapeSelect');
  const markBtn = document.getElementById('markMensurationBtn');
  const resultP = document.getElementById('result');

  let shape = shapeSelect.value;
  let angle = 0; // rotation angle for perspective

  shapeSelect.addEventListener('change', () => {
    shape = shapeSelect.value;
  });

  function drawCube(size) {
    ctx.fillStyle = "rgba(245,124,0,0.7)";
    ctx.strokeStyle = "#0288d1";
    ctx.lineWidth = 2;
    const cx=300, cy=150;
    const s=size;
    const offset = s/2 * Math.cos(angle * Math.PI/180);

    // top face
    ctx.beginPath();
    ctx.moveTo(cx-s/2, cy-s/2);
    ctx.lineTo(cx+s/2, cy-s/2);
    ctx.lineTo(cx+s/2+offset, cy-s/2-offset);
    ctx.lineTo(cx-s/2+offset, cy-s/2-offset);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // side face
    ctx.beginPath();
    ctx.moveTo(cx-s/2, cy-s/2);
    ctx.lineTo(cx-s/2, cy+s/2);
    ctx.lineTo(cx-s/2+offset, cy+s/2-offset);
    ctx.lineTo(cx-s/2+offset, cy-s/2-offset);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    return { sa:6*s*s, vol:s*s*s };
  }

  function drawCuboid(w,h,d){
    ctx.fillStyle="rgba(33,150,243,0.7)";
    ctx.strokeStyle="#0288d1";
    ctx.lineWidth=2;
    const cx=300, cy=150;
    const offset=d/2*Math.cos(angle*Math.PI/180);

    // front rectangle
    ctx.beginPath();
    ctx.rect(cx-w/2, cy-h/2, w, h);
    ctx.fill(); ctx.stroke();

    // top face
    ctx.beginPath();
    ctx.moveTo(cx-w/2, cy-h/2);
    ctx.lineTo(cx-w/2+offset, cy-h/2-offset);
    ctx.lineTo(cx+w/2+offset, cy-h/2-offset);
    ctx.lineTo(cx+w/2, cy-h/2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    return { sa:2*(w*h+h*d+d*w), vol:w*h*d };
  }

  function drawCylinder(r,h){
    ctx.fillStyle="rgba(156,39,176,0.7)";
    ctx.strokeStyle="#0288d1";
    ctx.lineWidth=2;
    const cx=300, cy=150;
    const offset=r/2*Math.cos(angle*Math.PI/180);

    // top ellipse
    ctx.beginPath();
    ctx.ellipse(cx, cy-h/2, r, offset, 0, 0, 2*Math.PI);
    ctx.fill(); ctx.stroke();

    // side faces as trapezoid
    ctx.beginPath();
    ctx.moveTo(cx-r, cy-h/2);
    ctx.lineTo(cx-r, cy+h/2);
    ctx.lineTo(cx+r, cy+h/2);
    ctx.lineTo(cx+r, cy-h/2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // bottom ellipse
    ctx.beginPath();
    ctx.ellipse(cx, cy+h/2, r, offset, 0, 0, 2*Math.PI);
    ctx.fill(); ctx.stroke();

    return { sa:2*Math.PI*r*(r+h), vol:Math.PI*r*r*h };
  }

  function drawShape(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let sa=0, vol=0;
    if(shape==="cube") savol = drawCube(80);
    else if(shape==="cuboid") savol = drawCuboid(100,60,50);
    else if(shape==="cylinder") savol = drawCylinder(40,100);
    sa = savol.sa; vol = savol.vol;
    resultP.innerHTML=`Surface Area = ${sa.toFixed(2)} units² , Volume = ${vol.toFixed(2)} units³`;
    markBtn.disabled=false;
  }

  function animate(){
    angle+=1;
    drawShape();
    requestAnimationFrame(animate);
  }

  animate();

  markBtn.addEventListener('click',()=>{
    markBtn.disabled=true;
    alert("✅ Experiment marked as completed");
    fetch("/update_progress",{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({class:10,subject:"math",experiment:"mensuration",status:"completed"})
    });
  });
});
