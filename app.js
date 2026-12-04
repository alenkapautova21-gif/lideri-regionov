const ASSET="assets/";
const folders=[
{id:"merch",title:"Мерч и фирменная продукция",desc:"Предметы с айдентикой кампании, варианты сувенирной продукции и фирменные материалы.",cover:"assets/events_03_merch_board.jpg",items:[
["assets/events_03_merch_board.jpg","Концепция фирменной продукции"],
["assets/creative_0_0.png","Вариант фирменного дизайна"],
["assets/creative_0_0_1_.png","Вариант фирменного дизайна"],
["assets/creative_0_0_2_.png","Вариант фирменного дизайна"],
["assets/creative_0_0_3_.png","Вариант фирменного дизайна"],
["assets/creative_0_1.png","Вариант фирменного дизайна"],
["assets/creative_0_1_1_.png","Вариант фирменного дизайна"],
["assets/creative_0_1_2_.png","Вариант фирменного дизайна"],
["assets/creative_0_1_3_.png","Вариант фирменного дизайна"],
["assets/creative_0_1_4_.png","Вариант фирменного дизайна"],
["assets/creative_0_1_5_.png","Вариант фирменного дизайна"],
["assets/creative_0_2.png","Вариант фирменного дизайна"],
["assets/creative_0_2_1_.png","Вариант фирменного дизайна"],
["assets/creative_0_2_2_.png","Вариант фирменного дизайна"],
["assets/creative_0_2_3_.png","Вариант фирменного дизайна"],
["assets/creative_0_2_4_.png","Вариант фирменного дизайна"],
["assets/creative_0_3.png","Вариант фирменного дизайна"],
["assets/creative_0_3_1_.png","Вариант фирменного дизайна"],
["assets/creative_0_3_2_.png","Вариант фирменного дизайна"],
["assets/creative_0_3_3_.png","Вариант фирменного дизайна"],
["assets/creative_0_3_4_.png","Вариант фирменного дизайна"]]},
{id:"posters",title:"Плакаты и афиши",desc:"Ключевые визуалы кампании и оформление событий — материалы для офлайн-коммуникации.",cover:"assets/events_01_event_poster.jpg",items:[
["assets/events_01_event_poster.jpg","Афиша мероприятия"],
["assets/creative_27737844-ac97-481a-ab27-3b992da3aa4b.jpg","Плакат кампании"],
["assets/creative_5213125132753249316.jpg","Плакат кампании"],
["assets/creative_5213125132753249317.jpg","Плакат кампании"],
["assets/creative_9ce51c38-47fc-43e9-b066-b0684413eb2b.jpg","Плакат кампании"],
["assets/creative_IMG_0739.JPG","Визуальный материал кампании"],
["assets/creative_IMG_0819.JPG","Визуальный материал кампании"],
["assets/creative_IMG_0891.JPG","Визуальный материал кампании"],
["assets/creative_c9de2271-3e9d-4d59-bf3f-1aee1980f3da.jpg","Визуальный материал кампании"],
["assets/creative_e5f533e6-0166-455b-bd38-2066c672930f.jpg","Визуальный материал кампании"]]},
{id:"social",title:"Социальные сети",desc:"Публикации, карточки и вертикальные истории для продвижения кампании во ВКонтакте.",cover:"assets/vk_01_post_1080x1350.jpg",items:[
["assets/vk_01_post_1080x1350.jpg","Публикация 01"],
["assets/vk_02_post_1080x1350.jpg","Публикация 02"],
["assets/vk_03_post_1080x1350.jpg","Публикация 03"],
["assets/vk_04_post_1080x1350.jpg","Публикация 04"],
["assets/vk_carousel_01_1080x1080.jpg","Карточка карусели 01"],
["assets/vk_carousel_02_1080x1080.jpg","Карточка карусели 02"],
["assets/vk_carousel_03_1080x1080.jpg","Карточка карусели 03"],
["assets/vk_story_01_1080x1920.jpg","История 01"],
["assets/vk_story_02_1080x1920.jpg","История 02"],
["assets/vk_story_03_1080x1920.jpg","История 03"]]},
{id:"mascot",title:"Маскот Лир",desc:"Фирменный персонаж кампании. Сохраняем оригинальный образ и его характерные особенности.",cover:"assets/vk_reference_mascot_original_emotions.png",items:[
["assets/vk_reference_mascot_original_emotions.png","Лир — оригинальный лист эмоций"]]},
{id:"events",title:"Мероприятия",desc:"Концепция событийной коммуникации и материалы для живого знакомства с кампанией.",cover:"assets/events_02_event_concept_board.jpg",items:[
["assets/events_02_event_concept_board.jpg","Концепция мероприятия"],
["assets/events_01_event_poster.jpg","Афиша мероприятия"]]}
];
const grid=document.getElementById("folderGrid"),modal=document.getElementById("folderModal"),gallery=document.getElementById("modalGallery");
function openFolder(folder){document.getElementById("modalKicker").textContent="КРЕАТИВНАЯ ПАПКА";document.getElementById("modalTitle").textContent=folder.title;document.getElementById("modalDescription").textContent=folder.desc;gallery.innerHTML="";folder.items.forEach(([src,title])=>{const b=document.createElement("button");b.className="modal-item";const im=document.createElement("img");im.src=src;im.alt=title;im.loading="lazy";const s=document.createElement("span");s.textContent=title;b.append(im,s);b.addEventListener("click",()=>openLightbox(src,title));gallery.append(b)});modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeFolder(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
function openLightbox(src,title){const box=document.createElement("div");box.className="lightbox";const im=document.createElement("img");im.src=src;im.alt=title;const close=document.createElement("button");close.textContent="×";close.setAttribute("aria-label","Закрыть изображение");close.onclick=()=>box.remove();box.onclick=e=>{if(e.target===box)box.remove()};box.append(im,close);document.body.append(box)}
folders.forEach(f=>{const b=document.createElement("button");b.className="folder-card";b.innerHTML='<div class="folder-cover"><img loading="lazy" src="'+f.cover+'" alt=""><span class="folder-count">'+f.items.length+' '+(f.items.length===1?'материал':f.items.length<5?'материала':'материалов')+'</span></div><div class="folder-info"><h3></h3><p></p></div><span class="folder-arrow">↗</span>';b.querySelector("h3").textContent=f.title;b.querySelector("p").textContent=f.desc;b.addEventListener("click",()=>openFolder(f));grid.append(b)});
document.getElementById("modalClose").addEventListener("click",closeFolder);modal.addEventListener("click",e=>{if(e.target===modal)closeFolder()});document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeFolder();document.querySelectorAll(".lightbox").forEach(x=>x.remove())}});
const menu=document.getElementById("menuToggle");menu.addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
