const folders=[
{id:"merch",title:"Мерч и фирменная продукция",desc:"Отдельные линейки фирменных предметов и готовые наборы. Внутри — варианты блокнотов, шопперов, ручек и стикерпаков.",cover:"assets/events_03_merch_board.jpg",subfolders:[
{title:"Блокноты",desc:"Варианты обложек, форматов и оформления блокнотов.",items:[]},
{title:"Шопперы",desc:"Варианты дизайна и оформления фирменных сумок.",items:[]},
{title:"Ручки",desc:"Варианты фирменных ручек.",items:[]},
{title:"Стикерпаки",desc:"Разные варианты стикерпаков как готовой продукции — не отдельные изображения маскота.",items:[]},
{title:"Фирменные наборы",desc:"Комплекты: блокнот, шоппер, ручка и стикерпак в едином оформлении.",items:[]}
],items:[["assets/events_03_merch_board.jpg","Общая концепция фирменной продукции"]]},
{id:"posters",title:"Плакаты и афиши",desc:"Только готовые плакатные и афишные макеты рекламной кампании. Без карточек аудитории, палитры, описания проекта и отдельных изображений персонажа.",cover:"assets/events_01_event_poster.jpg",items:[["assets/events_01_event_poster.jpg","Афиша кампании"]]},
{id:"social",title:"Социальные сети",desc:"Публикации, карточки и вертикальные истории для продвижения кампании во ВКонтакте.",cover:"assets/vk_01_post_1080x1350.jpg",items:[
["assets/vk_01_post_1080x1350.jpg","Публикация 01"],["assets/vk_02_post_1080x1350.jpg","Публикация 02"],["assets/vk_03_post_1080x1350.jpg","Публикация 03"],["assets/vk_04_post_1080x1350.jpg","Публикация 04"],["assets/vk_carousel_01_1080x1080.jpg","Карточка карусели 01"],["assets/vk_carousel_02_1080x1080.jpg","Карточка карусели 02"],["assets/vk_carousel_03_1080x1080.jpg","Карточка карусели 03"],["assets/vk_story_01_1080x1920.jpg","История 01"],["assets/vk_story_02_1080x1920.jpg","История 02"],["assets/vk_story_03_1080x1920.jpg","История 03"]]},
{id:"mascot",title:"Маскот Лир",desc:"Отдельная библиотека утверждённого образа Лира. Старый вариант персонажа с неподходящими ушами не используем.",cover:null,subfolders:[
{title:"Основной портрет Лира",desc:"Главный утверждённый образ персонажа.",items:[]},
{title:"Эмоции и выражения",desc:"Отдельная серия эмоций Лира.",items:[]},
{title:"Позы и действия",desc:"Разные позы и положения персонажа.",items:[]},
{title:"Лир на фирменной продукции",desc:"Примеры размещения утверждённого персонажа на мерче.",items:[]},
{title:"Лир в игре",desc:"Образ и состояния персонажа в интерактивной игре.",items:[]}
],items:[]}
];
const grid=document.getElementById("folderGrid"),modal=document.getElementById("folderModal"),gallery=document.getElementById("modalGallery");
function showFolder(folder){
document.getElementById("modalKicker").textContent="КРЕАТИВНАЯ ПАПКА";
document.getElementById("modalTitle").textContent=folder.title;
document.getElementById("modalDescription").textContent=folder.desc;
gallery.innerHTML="";
if(folder.subfolders){folder.subfolders.forEach(sub=>{const card=document.createElement("button");card.className="modal-item subfolder-card";card.innerHTML='<div class="subfolder-symbol">▱</div><span></span><small></small><b>Открыть →</b>';card.querySelector("span").textContent=sub.title;card.querySelector("small").textContent=sub.desc;card.addEventListener("click",()=>showFolder(sub));gallery.append(card)})}
(folder.items||[]).forEach(([src,title])=>{const b=document.createElement("button");b.className="modal-item";const im=document.createElement("img");im.src=src;im.alt=title;im.loading="lazy";const s=document.createElement("span");s.textContent=title;b.append(im,s);b.addEventListener("click",()=>openLightbox(src,title));gallery.append(b)});
if(!(folder.items||[]).length&&!folder.subfolders){const p=document.createElement("p");p.className="empty-folder";p.textContent="Макеты этой категории ещё не загружены. Здесь будут размещены только утверждённые варианты.";gallery.append(p)}
modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeFolder(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
function openLightbox(src,title){const box=document.createElement("div");box.className="lightbox";const im=document.createElement("img");im.src=src;im.alt=title;const close=document.createElement("button");close.textContent="×";close.setAttribute("aria-label","Закрыть изображение");close.onclick=()=>box.remove();box.onclick=e=>{if(e.target===box)box.remove()};box.append(im,close);document.body.append(box)}
folders.forEach(f=>{const b=document.createElement("button");b.className="folder-card";const cover=f.cover?'<img loading="lazy" src="'+f.cover+'" alt="">':'<div class="mascot-folder-cover">ЛИР</div>';const count=f.subfolders?f.subfolders.length+" разделов":(f.items||[]).length+" материалов";b.innerHTML='<div class="folder-cover">'+cover+'<span class="folder-count">'+count+'</span></div><div class="folder-info"><h3></h3><p></p></div><span class="folder-arrow">↗</span>';b.querySelector("h3").textContent=f.title;b.querySelector("p").textContent=f.desc;b.addEventListener("click",()=>showFolder(f));grid.append(b)});
document.getElementById("modalClose").addEventListener("click",closeFolder);modal.addEventListener("click",e=>{if(e.target===modal)closeFolder()});document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeFolder();document.querySelectorAll(".lightbox").forEach(x=>x.remove())}});
const menu=document.getElementById("menuToggle");menu.addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
