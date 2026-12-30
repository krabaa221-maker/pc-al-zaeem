const products = [
  {id:1,name:'تجميعة الزعيم Gaming Starter',category:'pcs',categoryName:'تجميعات PC',price:2899,badge:'اختيار الزعيم',type:'pc',description:'تجميعة تجريبية كبداية لعالم ألعاب الكمبيوتر. المواصفات قابلة للتعديل حسب القطع المتوفرة واحتياجك.'},
  {id:2,name:'كرت شاشة GeForce RTX — فئة متوسطة',category:'components',categoryName:'قطع الكمبيوتر',price:1499,badge:'أداء قوي',type:'gpu',description:'مثال توضيحي لكرت شاشة من الفئة المتوسطة. يُرجى تحديث الاسم والموديل والسعر قبل نشر المتجر.'},
  {id:3,name:'شاشة Gaming مقاس 27 بوصة',category:'monitors',categoryName:'الشاشات',price:799,badge:'الأكثر طلباً',type:'monitor',description:'شاشة ألعاب تجريبية بتصميم عصري. أضف المواصفات الفعلية مثل الدقة ومعدل التحديث عند تجهيز المتجر.'},
  {id:4,name:'كيبورد ميكانيكي RGB',category:'peripherals',categoryName:'الإكسسوارات',price:249,badge:'RGB',type:'keyboard',description:'كيبورد ميكانيكي بإضاءة RGB. هذا المنتج مثال للعرض ويمكنك استبداله بأي منتج من مخزونك.'},
  {id:5,name:'ماوس Gaming احترافي',category:'peripherals',categoryName:'الإكسسوارات',price:159,badge:'خفيف وسريع',type:'mouse',description:'ماوس ألعاب تجريبي. أضف نوع المستشعر والوزن وعدد الأزرار بعد تحديد المنتج الفعلي.'},
  {id:6,name:'سماعة Gaming محيطية',category:'peripherals',categoryName:'الإكسسوارات',price:219,badge:'صوت واضح',type:'headset',description:'سماعة ألعاب تجريبية. أضف تفاصيل التوافق والاتصال والضمان حسب المنتج الحقيقي.'},
  {id:7,name:'يد تحكم لاسلكية',category:'playstation',categoryName:'بلايستيشن',price:279,badge:'لاسلكية',type:'controller',description:'يد تحكم تجريبية لعرض قسم البلايستيشن. حدّد المنصة والموديل الفعلي قبل استقبال الطلبات.'},
  {id:8,name:'SSD NVMe سعة 1TB',category:'components',categoryName:'قطع الكمبيوتر',price:299,badge:'تخزين سريع',type:'ssd',description:'وحدة تخزين NVMe تجريبية. حدّث السرعة والموديل والضمان وفق المنتج المتوفر.'}
];

const categoryNames = {all:'كل المنتجات',pcs:'تجميعات PC',components:'قطع الكمبيوتر',monitors:'الشاشات',peripherals:'الإكسسوارات',playstation:'بلايستيشن'};
const productGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const cart = new Map();
let activeCategory = 'all';
let toastTimer;

const money = value => new Intl.NumberFormat('en-US').format(value) + ' ر.س';

function iconFor(type){
  const icons = {
    pc:`<svg viewBox="0 0 140 140" fill="none"><rect x="33" y="9" width="74" height="120" rx="8" stroke="currentColor" stroke-width="3"/><rect x="42" y="18" width="56" height="103" rx="4" fill="#142b49" stroke="#5689ce" stroke-width="1.5"/><circle cx="70" cy="68" r="28" stroke="#45c9ed" stroke-width="3"/><circle cx="70" cy="68" r="18" stroke="#376cbd" stroke-width="2"/><path d="M70 42 76 63 91 68 76 74 70 95 64 74 49 68 64 63Z" fill="#4c9af0" opacity=".55"/><circle cx="70" cy="68" r="4" fill="#80e8f3"/><circle cx="92" cy="109" r="2" fill="#5ce2ee"/></svg>`,
    gpu:`<svg viewBox="0 0 150 120" fill="none"><path d="M15 31h112a8 8 0 0 1 8 8v43a8 8 0 0 1-8 8H15z" fill="#203a5c" stroke="currentColor" stroke-width="3"/><path d="M22 90v10h15V90m71 0v10h15V90" stroke="#658bc0" stroke-width="3"/><circle cx="62" cy="61" r="24" fill="#11233c" stroke="#49c5e2" stroke-width="3"/><circle cx="62" cy="61" r="7" fill="#3a89d7"/><path d="m62 38 6 16-6 7-7-7zm23 23-16 6-7-6 7-7zm-23 23-6-16 6-7 7 7zM39 61l16-6 7 6-7 7z" fill="#5797df" opacity=".75"/><circle cx="111" cy="61" r="17" stroke="#78a6ed" stroke-width="3"/><path d="M111 44v34m-17-17h34" stroke="#78a6ed" stroke-width="2" opacity=".6"/><path d="M19 40h9m-9 8h9m-9 8h9" stroke="#8fb9ec" stroke-width="2"/></svg>`,
    monitor:`<svg viewBox="0 0 150 120" fill="none"><rect x="12" y="10" width="126" height="79" rx="7" fill="#132a49" stroke="currentColor" stroke-width="3"/><rect x="20" y="18" width="110" height="63" rx="3" fill="url(#screenGrad)"/><path d="m23 69 31-35 19 20 15-14 39 36H23Z" fill="#4c8edb" opacity=".5"/><path d="m74 90 4 14m-20 6h40" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><defs><linearGradient id="screenGrad" x1="20" y1="18" x2="130" y2="81"><stop stop-color="#24548a"/><stop offset="1" stop-color="#111e3b"/></linearGradient></defs></svg>`,
    keyboard:`<svg viewBox="0 0 150 120" fill="none"><path d="m17 39 112-9 7 48-111 12z" fill="#182c47" stroke="currentColor" stroke-width="3"/><path d="m26 47 98-8 1 8-98 8zm2 14 98-8 1 8-98 8zm2 14 78-7 1 8-78 7z" stroke="#61a5eb" stroke-width="3" stroke-linecap="round"/><path d="m46 49 1 7m17-9 1 7m17-9 1 7m17-10 1 7M48 63l1 7m17-9 1 7m17-9 1 7m17-9 1 7" stroke="#44d1df" stroke-width="2"/></svg>`,
    mouse:`<svg viewBox="0 0 120 140" fill="none"><path d="M60 9c-24 0-39 18-39 44v39c0 23 16 39 39 39s39-16 39-39V53C99 27 84 9 60 9Z" fill="#1b3150" stroke="currentColor" stroke-width="3"/><path d="M60 10v43m-39 1h78" stroke="#5a94dc" stroke-width="2"/><path d="M60 18v20" stroke="#56d8e8" stroke-width="5" stroke-linecap="round"/><path d="M34 78c9 13 43 13 52 0" stroke="#4388d8" stroke-width="2" opacity=".6"/></svg>`,
    headset:`<svg viewBox="0 0 140 130" fill="none"><path d="M21 70V60a49 49 0 0 1 98 0v10" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><rect x="14" y="61" width="25" height="49" rx="10" fill="#285080" stroke="#7db4ef" stroke-width="3"/><rect x="101" y="61" width="25" height="49" rx="10" fill="#285080" stroke="#7db4ef" stroke-width="3"/><path d="M103 103q-5 15-24 15H62" stroke="#53c9e3" stroke-width="4" stroke-linecap="round"/><circle cx="57" cy="118" r="5" fill="#53c9e3"/></svg>`,
    controller:`<svg viewBox="0 0 150 120" fill="none"><path d="M40 35h70c14 0 22 11 25 29l6 28c3 15-11 21-22 12l-19-16H50L31 104C20 113 6 107 9 92l6-28c3-18 11-29 25-29Z" fill="#1b3150" stroke="currentColor" stroke-width="3"/><path d="M37 58v28m-14-14h28" stroke="#83b9f0" stroke-width="6" stroke-linecap="round"/><circle cx="106" cy="61" r="5" fill="#57d9e9"/><circle cx="121" cy="76" r="5" fill="#6d9df2"/><circle cx="91" cy="76" r="5" fill="#6d9df2"/><circle cx="106" cy="91" r="5" fill="#57d9e9"/></svg>`,
    ssd:`<svg viewBox="0 0 150 120" fill="none"><rect x="19" y="31" width="112" height="58" rx="7" fill="#18304e" stroke="currentColor" stroke-width="3"/><rect x="31" y="42" width="40" height="35" rx="3" fill="#254b74" stroke="#64a5e5"/><path d="M79 46h39m-39 10h39m-39 10h29" stroke="#78a9e4" stroke-width="3" stroke-linecap="round"/><path d="M45 89v9m61-9v9" stroke="#8bb5e6" stroke-width="4"/></svg>`
  };
  return icons[type] || icons.pc;
}

function renderProducts(){
  let list = products.filter(product => activeCategory === 'all' || product.category === activeCategory);
  const term = searchInput.value.trim().toLowerCase();
  if(term) list = list.filter(product => `${product.name} ${product.categoryName}`.toLowerCase().includes(term));
  const sort = document.getElementById('sortSelect').value;
  if(sort === 'low') list.sort((a,b)=>a.price-b.price);
  if(sort === 'high') list.sort((a,b)=>b.price-a.price);
  productGrid.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-visual">
        <span class="product-badge">${product.badge}</span>
        <div class="product-symbol">${iconFor(product.type)}</div>
        <div class="product-actions"><button class="quick-view" data-view="${product.id}" aria-label="تفاصيل ${product.name}">⌕</button></div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryName}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-bottom"><div class="product-price">${money(product.price).replace(' ر.س','')} <small>ر.س</small></div><button class="add-button" data-add="${product.id}">+ أضف للسلة</button></div>
      </div>
    </article>`).join('');
  emptyState.hidden = list.length !== 0;
  productGrid.hidden = list.length === 0;
}

function setCategory(category){
  activeCategory = categoryNames[category] ? category : 'all';
  document.querySelectorAll('.filter-chip').forEach(button=>button.classList.toggle('active',button.dataset.category===activeCategory));
  renderProducts();
}

function showToast(message){
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2400);
}

function addToCart(id, qty=1){
  const product = products.find(item=>item.id===Number(id));
  if(!product) return;
  const existing = cart.get(product.id);
  cart.set(product.id,{product,qty:(existing?.qty||0)+qty});
  updateCart();
  showToast(`تمت إضافة «${product.name}» إلى السلة`);
}

function updateCart(){
  const totalQty = [...cart.values()].reduce((sum,item)=>sum+item.qty,0);
  const totalPrice = [...cart.values()].reduce((sum,item)=>sum+item.qty*item.product.price,0);
  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCount').textContent = `(${totalQty})`;
  document.getElementById('cartSubtotal').textContent = money(totalPrice);
  const cartItems = document.getElementById('cartItems');
  const drawerFooter = document.getElementById('drawerFooter');
  if(cart.size===0){
    cartItems.innerHTML = `<div class="cart-empty"><span>🛒</span><b>سلتك لسا فاضية</b><small>أضف المنتجات اللي عجبتك وبتلاقيها هون.</small><button class="btn btn-outline" id="continueShopping">تابع التسوّق</button></div>`;
    drawerFooter.hidden=true;
  }else{
    cartItems.innerHTML = [...cart.values()].map(({product,qty})=>`
      <div class="cart-line">
        <div class="cart-thumb">${product.type==='headset'?'♬':product.type==='keyboard'?'⌨':product.type==='mouse'?'◉':product.type==='controller'?'✣':product.type==='monitor'?'▣':'▱'}</div>
        <div class="cart-line-info"><b>${product.name}</b><small>${money(product.price)}</small><div class="quantity-control"><button data-qty="${product.id}" data-change="-1" aria-label="تقليل الكمية">−</button><span>${qty}</span><button data-qty="${product.id}" data-change="1" aria-label="زيادة الكمية">+</button></div></div>
        <div class="cart-line-price">${money(product.price*qty)}<button class="remove-item" data-remove="${product.id}">حذف</button></div>
      </div>`).join('');
    drawerFooter.hidden=false;
  }
}

function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','false');document.getElementById('overlay').classList.add('show');}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('show');}

function showProduct(id){
  const product = products.find(item=>item.id===Number(id));
  if(!product)return;
  document.getElementById('productModalContent').innerHTML=`<div class="modal-product-art"><div class="product-symbol">${iconFor(product.type)}</div></div><span class="product-category">${product.categoryName}</span><h3>${product.name}</h3><p>${product.description}</p><div class="modal-price">${money(product.price)}</div><button class="btn btn-primary" data-modal-add="${product.id}">أضف إلى السلة <span>←</span></button>`;
  document.getElementById('productModal').classList.add('show');
  document.getElementById('productModal').setAttribute('aria-hidden','false');
  document.getElementById('overlay').classList.add('show');
}
function closeProduct(){document.getElementById('productModal').classList.remove('show');document.getElementById('productModal').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('show');}

productGrid.addEventListener('click',event=>{
  const add = event.target.closest('[data-add]');
  const view = event.target.closest('[data-view]');
  if(add)addToCart(add.dataset.add);
  if(view)showProduct(view.dataset.view);
});
document.getElementById('filterRow').addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(button)setCategory(button.dataset.category);});
document.querySelector('.categories-grid').addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(button){setCategory(button.dataset.category);document.getElementById('products').scrollIntoView({behavior:'smooth'});}});
document.querySelectorAll('[data-nav-category]').forEach(link=>link.addEventListener('click',()=>setCategory(link.dataset.navCategory)));
document.querySelectorAll('[data-footer-category]').forEach(link=>link.addEventListener('click',()=>setCategory(link.dataset.footerCategory)));
document.getElementById('searchForm').addEventListener('submit',event=>{event.preventDefault();setCategory('all');document.getElementById('products').scrollIntoView({behavior:'smooth'});});
searchInput.addEventListener('input',()=>renderProducts());
document.getElementById('sortSelect').addEventListener('change',renderProducts);
document.getElementById('clearFilters').addEventListener('click',()=>{searchInput.value='';setCategory('all');});
document.getElementById('openCart').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
document.getElementById('continueShopping')?.addEventListener('click',closeCart);
document.getElementById('overlay').addEventListener('click',()=>{closeCart();closeProduct();});
document.getElementById('closeProductModal').addEventListener('click',closeProduct);
document.getElementById('productModal').addEventListener('click',event=>{if(event.target.closest('[data-modal-add]')){addToCart(event.target.closest('[data-modal-add]').dataset.modalAdd);closeProduct();}});
document.getElementById('cartItems').addEventListener('click',event=>{
  const qtyButton=event.target.closest('[data-qty]');
  const removeButton=event.target.closest('[data-remove]');
  if(qtyButton){const id=Number(qtyButton.dataset.qty);const item=cart.get(id);if(item){item.qty+=Number(qtyButton.dataset.change);if(item.qty<=0)cart.delete(id);else cart.set(id,item);updateCart();}}
  if(removeButton){cart.delete(Number(removeButton.dataset.remove));updateCart();}
  if(event.target.closest('#continueShopping'))closeCart();
});
document.getElementById('demoCheckout').addEventListener('click',()=>showToast('هذه نسخة تجريبية — لم يتم إرسال أي طلب أو تحصيل مبلغ.'));

const builderIds=['cpuSelect','gpuSelect','ramSelect','storageSelect'];
function updateBuilder(){const total=builderIds.reduce((sum,id)=>sum+Number(document.getElementById(id).value),0);document.getElementById('builderTotal').innerHTML=`${new Intl.NumberFormat('en-US').format(total)} <i>ر.س</i>`;return total;}
builderIds.forEach(id=>document.getElementById(id).addEventListener('change',updateBuilder));
document.getElementById('addBuildToCart').addEventListener('click',()=>{
  const total=updateBuilder();
  const build={id:999,name:'تجميعة مخصصة من مصمّم الزعيم',category:'pcs',categoryName:'تجميعة PC',price:total,badge:'تجميعتك',type:'pc',description:'تجميعة تم تكوين سعرها من الاختيارات التجريبية في مصمّم الموقع.'};
  const existing=cart.get(999);cart.set(999,{product:build,qty:(existing?.qty||0)+1});updateCart();showToast('تمت إضافة التجميعة التقديرية إلى السلة');openCart();
});

document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeCart();closeProduct();}});
renderProducts();updateBuilder();updateCart();
