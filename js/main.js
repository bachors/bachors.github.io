let bas_CELL_SIZE=11,bas_CELL_GAP=0,bas_CELL_STEP=bas_CELL_SIZE+bas_CELL_GAP,bas_BORDER_COLOR="#dde1e6",bas_GRID_COLOR="#ffffff00",bas_CHAR_COLOR="#c3c7ce";

function updateThemeIcon() {
	document.getElementById("theme-icon").className = document.documentElement.classList.contains("dark") ? "fa fa-moon" : "fa fa-sun"
}

function updateBg() {
	const dark = document.documentElement.classList.contains("dark");
	document.getElementById("bg").classList.toggle("bg-gelap", dark);
	document.getElementById("bg").classList.toggle("bg-terang", !dark);
	if(dark){
		bas_BORDER_COLOR = "#20252a";
		bas_GRID_COLOR = "#ffffff00";
		bas_CHAR_COLOR = "rgb(67, 78, 91)";
	}else{
		bas_BORDER_COLOR = "#dde1e6";
		bas_GRID_COLOR = "#ffffff00";
		bas_CHAR_COLOR = "#c3c7ce";
	}
}

function toggleTheme() {
	let t = document.documentElement.classList.toggle("dark");
	localStorage.theme = t ? "dark" : "light", updateThemeIcon(), updateBg()
}

updateThemeIcon(),updateBg();

const star_canvas = document.getElementById('stars-canvas');
const star_ctx = star_canvas.getContext('2d');
let star_stars = [];
const star_numStars = 150;
const star_color = ['oklch(50.8% 0.118 165.612)', 'oklch(68.1% 0.162 75.834)', 'oklch(52.5% 0.223 3.958)', 'oklch(51.8% 0.253 323.949)', 'oklch(49.1% 0.27 292.581)', 'oklch(48.8% 0.243 264.376)', 'oklch(52% 0.105 223.128)', 'oklch(53.2% 0.157 131.589)', 'oklch(55.5% 0.163 48.998)', 'oklch(50.5% 0.213 27.518)'];

function star_resizeCanvas() {
	star_canvas.width = window.innerWidth;
	star_canvas.height = window.innerHeight
}

window.addEventListener('resize', star_resizeCanvas);
star_resizeCanvas();

for (let i = 0; i < star_numStars; i++) {
	star_stars.push({
		x: Math.random() * star_canvas.width,
		y: Math.random() * star_canvas.height,
		size: Math.random() * 1.5 + 0.5,
		speed: Math.random() * 0.05 + 0.01,
		twinkleSpeed: Math.random() * 0.02 + 0.005,
		opacity: Math.random(),
		color: star_color[Math.floor(Math.random() * star_color.length)]
	})
}

function star_animateStars() {
	star_ctx.clearRect(0, 0, star_canvas.width, star_canvas.height);
	star_stars.forEach(star => {
		star_ctx.fillStyle = star.color;
		star_ctx.globalAlpha = star.opacity;
		star_ctx.beginPath();
		star_ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
		star_ctx.fill();
		star.opacity += star.twinkleSpeed;
		if (star.opacity > 1 || star.opacity < 0.1) {
			star.twinkleSpeed = -star.twinkleSpeed
		}
		star.y -= star.speed;
		if (star.y < 0) {
			star.y = star_canvas.height;
			star.x = Math.random() * star_canvas.width
		}
	});
	requestAnimationFrame(star_animateStars)
}

star_animateStars();

const kalender = new Date;
document.getElementById("tahun").textContent = String(kalender.getFullYear());

const bas_ASCII_CHARS=".:+*#%@0123456789$",bas_THRESHOLD=.5,bas_PUSH_RADIUS=5,bas_PUSH_FORCE=30,bas_SPRING=.025,bas_DAMPING=.5,bas_canvas=document.getElementById("bas_grid"),bas_ctx=bas_canvas.getContext("2d",{alpha:!0}),bas_dpr=window.devicePixelRatio||1,bas_logoImg=document.getElementById("bas_source");let bas_cols,bas_rows,bas_cells=[];function bas_setupCanvas(){bas_CELL_SIZE=window.innerWidth<768?4:11,bas_CELL_STEP=bas_CELL_SIZE+bas_CELL_GAP,bas_cols=Math.floor(window.innerWidth/bas_CELL_STEP),bas_rows=Math.floor(window.innerHeight/bas_CELL_STEP),bas_canvas.width=window.innerWidth*bas_dpr,bas_canvas.height=window.innerHeight*bas_dpr,bas_ctx.setTransform(bas_dpr,0,0,bas_dpr,0,0)}function bas_drawGrid(){bas_ctx.clearRect(0,0,window.innerWidth,window.innerHeight),bas_ctx.fillStyle=bas_GRID_COLOR;bas_ctx.strokeStyle=bas_BORDER_COLOR;bas_ctx.lineWidth=0.2;for(let s=0;s<bas_rows;s++)for(let a=0;a<bas_cols;a++)bas_ctx.fillRect(a*bas_CELL_STEP,s*bas_CELL_STEP,bas_CELL_SIZE,bas_CELL_SIZE),bas_ctx.strokeRect(a*bas_CELL_STEP,s*bas_CELL_STEP,bas_CELL_SIZE,bas_CELL_SIZE)}function bas_sampleLogoIntoCells(){const s=bas_logoImg.getBoundingClientRect(),a=Math.ceil(s.width/bas_CELL_STEP),e=Math.ceil(s.height/bas_CELL_STEP),t=Math.floor(s.left/bas_CELL_STEP),o=Math.floor(s.top/bas_CELL_STEP),_=document.createElement("canvas");_.width=a,_.height=e;const n=_.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,a,e),n.drawImage(bas_logoImg,0,0,a,e);const{data:i}=n.getImageData(0,0,a,e);bas_cells=[];for(let s=0;s<bas_rows;s++)for(let _=0;_<bas_cols;_++){let n=!1,b=" ";if(_>=t&&_<t+a&&s>=o&&s<o+e){const e=4*((s-o)*a+(_-t)),l=(.299*i[e]+.587*i[e+1]+.114*i[e+2])/255;n=l>.5,b=n?bas_ASCII_CHARS[Math.min(17,Math.floor(18*l))]:" "}bas_cells.push({col:_,row:s,char:b,isLit:n,offsetX:0,offsetY:0,velX:0,velY:0})}}function bas_renderFrame(){bas_ctx.font=`${bas_CELL_SIZE-1}px monospace`,bas_ctx.textBaseline="top",bas_ctx.textAlign="center",bas_ctx.clearRect(0,0,window.innerWidth,window.innerHeight),bas_ctx.fillStyle=bas_GRID_COLOR;bas_ctx.strokeStyle=bas_BORDER_COLOR;bas_ctx.lineWidth=0.2;for(const{col:s,row:a}of bas_cells)bas_ctx.fillRect(s*bas_CELL_STEP,a*bas_CELL_STEP,bas_CELL_SIZE,bas_CELL_SIZE),bas_ctx.strokeRect(s*bas_CELL_STEP,a*bas_CELL_STEP,bas_CELL_SIZE,bas_CELL_SIZE);bas_ctx.fillStyle=bas_CHAR_COLOR;for(const{col:s,row:a,char:e,isLit:t,offsetX:o,offsetY:_}of bas_cells){if(!t)continue;const n=(s+Math.round(o))*bas_CELL_STEP,i=(a+Math.round(_))*bas_CELL_STEP;bas_ctx.fillText(e,n+bas_CELL_SIZE/2,i)}}function bas_init(){bas_setupCanvas(),bas_sampleLogoIntoCells(),bas_renderFrame()}bas_setupCanvas(),bas_drawGrid(),window.addEventListener("resize",bas_init),bas_logoImg.complete?bas_init():bas_logoImg.addEventListener("load",bas_init),setInterval(()=>{for(const s of bas_cells)s.isLit&&(s.char=bas_ASCII_CHARS[Math.floor(18*Math.random())]);bas_renderFrame()},50);let bas_mouse={col:-999,row:-999,isMoving:!1},bas_idleTimer=null;function bas_updatePhysics(){for(const s of bas_cells)if(s.isLit){if(bas_mouse.isMoving){const a=s.col+s.offsetX-bas_mouse.col,e=s.row+s.offsetY-bas_mouse.row,t=Math.sqrt(a*a+e*e);if(t<5&&t>0){const o=(1-t/5)**2*30;s.velX+=a/t*o,s.velY+=e/t*o}}s.velX+=.025*-s.offsetX,s.velY+=.025*-s.offsetY,s.velX*=.5,s.velY*=.5,s.offsetX+=s.velX,s.offsetY+=s.velY,Math.abs(s.offsetX)<.01&&Math.abs(s.velX)<.01&&(s.offsetX=s.velX=0),Math.abs(s.offsetY)<.01&&Math.abs(s.velY)<.01&&(s.offsetY=s.velY=0)}}function bas_animationLoop(){bas_updatePhysics(),bas_renderFrame(),requestAnimationFrame(bas_animationLoop)}window.addEventListener("mousemove",s=>{bas_mouse.col=s.clientX/bas_CELL_STEP,bas_mouse.row=s.clientY/bas_CELL_STEP,bas_mouse.isMoving=!0,clearTimeout(bas_idleTimer),bas_idleTimer=setTimeout(()=>{bas_mouse.isMoving=!1},50)}),window.addEventListener("mouseleave",()=>{bas_mouse.col=bas_mouse.row=-999,bas_mouse.isMoving=!1}),bas_animationLoop();const bas_images=["data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22360%22%20viewBox%3D%220%200%201600%20360%22%3E%3Ctext%20x%3D%22800%22%20y%3D%22252%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-size%3D%22290%22%20font-weight%3D%22900%22%20fill%3D%22%23ffffff%22%20text-anchor%3D%22middle%22%3Ebachors%3C%2Ftext%3E%3C%2Fsvg%3E","data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22360%22%20viewBox%3D%220%200%201600%20360%22%3E%3Ctext%20x%3D%22800%22%20y%3D%22252%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-size%3D%22290%22%20font-weight%3D%22900%22%20fill%3D%22%23ffffff%22%20text-anchor%3D%22middle%22%3Eᮘᮎ᮪ᮠᮧᮁᮞ᮪%3C%2Ftext%3E%3C%2Fsvg%3E"];let bas_index=0;bas_logoImg.src=bas_images[bas_index],setInterval(()=>{bas_index=(bas_index+1)%bas_images.length,bas_logoImg.src=bas_images[bas_index],bas_init()},2e4);