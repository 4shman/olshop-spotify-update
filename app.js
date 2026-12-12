const $=s=>document.querySelector(s);
const idr=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
window.DICT={
 en:{title:"TOK Storefront",search:"Search products",cart:"Cart",eyebrow:"New season",headline:"Everyday pieces, made to last.",sub:"A small catalogue of wardrobe basics. Browse, save what you like, and check out in a few taps.",c_all:"All",c_tops:"Tops",c_outerwear:"Outerwear",c_bottoms:"Bottoms",c_accessories:"Accessories",add:"Add",wish:"Save to wishlist",none:"No products match your search.",empty:"Your cart is empty.",subtotal:"Subtotal",name:"Full name",email:"Email",address:"Shipping address",pay:"Place order",thanks:"Thank you. This is a demo store, so no payment was taken."},
 id:{title:"TOK Storefront",search:"Cari produk",cart:"Keranjang",eyebrow:"Koleksi baru",headline:"Pakaian harian yang awet.",sub:"Katalog kecil berisi pakaian dasar. Telusuri, simpan favoritmu, lalu checkout dalam beberapa ketukan.",c_all:"Semua",c_tops:"Atasan",c_outerwear:"Jaket",c_bottoms:"Bawahan",c_accessories:"Aksesori",add:"Tambah",wish:"Simpan ke wishlist",none:"Tidak ada produk yang cocok.",empty:"Keranjangmu masih kosong.",subtotal:"Subtotal",name:"Nama lengkap",email:"Email",address:"Alamat pengiriman",pay:"Buat pesanan",thanks:"Terima kasih. Ini toko demo, jadi tidak ada pembayaran yang diproses."}
};
const SH={
 tee:'<path d="M30 18 L10 30 L18 45 L28 40 V85 H72 V40 L82 45 L90 30 L70 18 Q50 32 30 18Z"/>',
 shirt:'<path d="M30 18 L10 30 L18 45 L28 40 V85 H72 V40 L82 45 L90 30 L70 18 Q50 32 30 18Z"/><path d="M50 28V85" fill="none"/>',
 jacket:'<path d="M32 16 L8 36 L14 72 L26 70 L28 44 V88 H72 V44 L74 70 L86 72 L92 36 L68 16 L50 32Z"/><path d="M50 32V88" fill="none"/>',
 hoodie:'<path d="M32 16 L8 36 L14 72 L26 70 L28 44 V88 H72 V44 L74 70 L86 72 L92 36 L68 16 Q50 -2 32 16Z"/><path d="M42 40V56M58 40V56" fill="none"/>',
 pants:'<path d="M30 12 H70 L75 88 H55 L50 38 L45 88 H25Z"/>',
 tote:'<path d="M26 38 H74 L78 88 H22Z"/><path d="M38 38 V28 Q50 12 62 28 V38" fill="none"/>'
};
const P=[
 {id:1,n:"Oversized Tee",c:"tops",p:150000,s:"tee",col:"#e8912d"},
 {id:2,n:"Denim Jacket",c:"outerwear",p:350000,s:"jacket",col:"#3f6b8a"},
 {id:3,n:"Cargo Pants",c:"bottoms",p:280000,s:"pants",col:"#6b7a4f"},
 {id:4,n:"Flannel Shirt",c:"tops",p:220000,s:"shirt",col:"#b24a3a"},
 {id:5,n:"Classic Hoodie",c:"outerwear",p:300000,s:"hoodie",col:"#2b3a4a"},
 {id:6,n:"Canvas Tote",c:"accessories",p:95000,s:"tote",col:"#d8cfb8"}
];
const CATS=["all","tops","outerwear","bottoms","accessories"];
let cat="all",q="",cart={},wish=new Set();
const art=p=>`<svg viewBox="0 0 100 100"><g fill="${p.col}" stroke="rgba(0,0,0,.28)" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${SH[p.s]}</g></svg>`;
function chips(){$("#chips").innerHTML=CATS.map(c=>`<button class="chip" data-c="${c}" aria-pressed="${c===cat}">${I.t("c_"+c)}</button>`).join("")}
function grid(){
 const list=P.filter(p=>(cat==="all"||p.c===cat)&&p.n.toLowerCase().includes(q));
 $("#grid").innerHTML=list.map(p=>`<article class="card"><button class="heart" data-w="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="${I.t("wish")}">♥</button><div class="art" style="background:${p.col}26">${art(p)}</div><h3>${p.n}</h3><p class="muted">${I.t("c_"+p.c)}</p><div class="row"><b>${idr(p.p)}</b><button class="btn" data-a="${p.id}">${I.t("add")}</button></div></article>`).join("");
 $("#none").hidden=list.length>0;
}
function renderCart(){
 const ids=Object.keys(cart),find=id=>P.find(p=>p.id==id);
 $("#count").textContent=ids.reduce((s,id)=>s+cart[id],0);
 $("#total").textContent=idr(ids.reduce((s,id)=>s+cart[id]*find(id).p,0));
 $("#lines").innerHTML=ids.length?ids.map(id=>{const p=find(id);return `<li><span class="mini">${art(p)}</span><div><b>${p.n}</b><br><small class="muted">${idr(p.p)}</small></div><div class="qty"><button data-dec="${id}">−</button><span>${cart[id]}</span><button data-inc="${id}">+</button></div></li>`}).join(""):`<li class="muted">${I.t("empty")}</li>`;
 $("#co").hidden=!ids.length;
}
const open=v=>document.body.classList.toggle("open",v);
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.c){cat=d.c;chips();grid()}
 else if(d.a){cart[d.a]=(cart[d.a]||0)+1;renderCart();open(true)}
 else if(d.w){const id=+d.w;wish.has(id)?wish.delete(id):wish.add(id);grid()}
 else if(d.inc){cart[d.inc]++;renderCart()}
 else if(d.dec){if(--cart[d.dec]<=0)delete cart[d.dec];renderCart()}
 else if(b.id==="openCart")open(true);
 else if(b.id==="closeCart")open(false);
});
$("#scrim").onclick=()=>open(false);
$("#q").oninput=e=>{q=e.target.value.toLowerCase().trim();grid()};
$("#co").onsubmit=e=>{e.preventDefault();cart={};renderCart();e.target.reset();$("#done").hidden=false;$("#done").textContent=I.t("thanks")};
window.onLang=()=>{chips();grid();renderCart();if(!$("#done").hidden)$("#done").textContent=I.t("thanks")};
