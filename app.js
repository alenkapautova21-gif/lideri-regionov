const folders=[
{id:"merch",title:"Мерч и фирменная продукция",desc:"Загруженные варианты фирменной продукции и визуальные макеты кампании.",cover:"assets/events_03_merch_board.jpg",items:[
["assets/events_03_merch_board.jpg","Общая концепция фирменной продукции"],
["assets/creative_0_0.png","Вариант мерча 01"],
["assets/creative_0_0_1_.png","Вариант мерча 02"],
["assets/creative_0_0_2_.png","Вариант мерча 03"],
["assets/creative_0_0_3_.png","Вариант мерча 04"],
["assets/creative_0_1.png","Вариант мерча 05"],
["assets/creative_0_1_1_.png","Вариант мерча 06"],
["assets/creative_0_1_2_.png","Вариант мерча 07"],
["assets/creative_0_1_3_.png","Вариант мерча 08"],
["assets/creative_0_1_4_.png","Вариант мерча 09"],
["assets/creative_0_1_5_.png","Вариант мерча 10"],
["assets/creative_0_2.png","Вариант мерча 11"],
["assets/creative_0_2_1_.png","Вариант мерча 12"],
["assets/creative_0_2_2_.png","Вариант мерча 13"],
["assets/creative_0_2_3_.png","Вариант мерча 14"],
["assets/creative_0_2_4_.png","Вариант мерча 15"],
["assets/creative_0_3.png","Вариант мерча 16"],
["assets/creative_0_3_1_.png","Вариант мерча 17"],
["assets/creative_0_3_2_.png","Вариант мерча 18"],
["assets/creative_0_3_3_.png","Вариант мерча 19"],
["assets/creative_0_3_4_.png","Вариант мерча 20"]
]},
{id:"posters",title:"Плакаты и афиши",desc:"Загруженные плакатные и афишные материалы рекламной кампании.",cover:"assets/events_01_event_poster.jpg",items:[
["assets/events_01_event_poster.jpg","Афиша кампании"],
["assets/creative_27737844-ac97-481a-ab27-3b992da3aa4b.jpg","Плакат / визуал 01"],
["assets/creative_5213125132753249316.jpg","Плакат / визуал 02"],
["assets/creative_5213125132753249317.jpg","Плакат / визуал 03"],
["assets/creative_9ce51c38-47fc-43e9-b066-b0684413eb2b.jpg","Плакат / визуал 04"],
["assets/creative_IMG_0739.JPG","Плакат / визуал 05"],
["assets/creative_IMG_0819.JPG","Плакат / визуал 06"],
["assets/creative_IMG_0891.JPG","Плакат / визуал 07"],
["assets/creative_c9de2271-3e9d-4d59-bf3f-1aee1980f3da.jpg","Плакат / визуал 08"],
["assets/creative_e5f533e6-0166-455b-bd38-2066c672930f.jpg","Плакат / визуал 09"]
]},
{id:"social",title:"Социальные сети",desc:"Публикации, карточки и вертикальные истории для продвижения кампании во ВКонтакте.",cover:"assets/vk_01_post_1080x1350.jpg",items:[
["assets/vk_01_post_1080x1350.jpg","Публикация 01"],["assets/vk_02_post_1080x1350.jpg","Публикация 02"],["assets/vk_03_post_1080x1350.jpg","Публикация 03"],["assets/vk_04_post_1080x1350.jpg","Публикация 04"],["assets/vk_carousel_01_1080x1080.jpg","Карточка карусели 01"],["assets/vk_carousel_02_1080x1080.jpg","Карточка карусели 02"],["assets/vk_carousel_03_1080x1080.jpg","Карточка карусели 03"],["assets/vk_story_01_1080x1920.jpg","История 01"],["assets/vk_story_02_1080x1920.jpg","История 02"],["assets/vk_story_03_1080x1920.jpg","История 03"]]},
{id:"mascot",title:"Маскот Лир",desc:"Раздел для утверждённых изображений Лира. Старый вариант персонажа не используется.",cover:null,subfolders:[
{title:"Основной портрет Лира",desc:"Главный утверждённый образ персонажа.",items:[]},
{title:"Эмоции и выражения",desc:"Серия эмоций Лира.",items:[]},
{title:"Позы и действия",desc:"Позы и действия персонажа.",items:[]},
{title:"Лир на фирменной продукции",desc:"Размещение утверждённого образа на мерче.",items:[]},
{title:"Лир в игре",desc:"Образ персонажа в интерактивной игре.",items:[]}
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
