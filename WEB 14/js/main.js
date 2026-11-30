document.addEventListener('DOMContentLoaded', () => {
  const menuBtn=document.getElementById('menuBtn'), navigation=document.getElementById('navigation');
  if(menuBtn&&navigation) menuBtn.addEventListener('click',()=>{const open=navigation.classList.toggle('show');menuBtn.setAttribute('aria-expanded',String(open))});
  function savedImages(product){try{return JSON.parse(localStorage.getItem('libProductImages')||'{}')[product.id]||[]}catch{return []}}
  function productImage(product){return savedImages(product)[0]||product.image}
  function productCard(p){return `<article class="product"><a class="product-card-link" href="product-detail.html?id=${encodeURIComponent(p.id)}"><div class="product-photo">${p.tag?`<span class="tag">${p.tag}</span>`:''}<img src="${productImage(p)}" alt="${p.name}" loading="lazy"></div><div class="product-info"><span class="product-name">${p.name}</span><span class="price">${formatPrice(p.price)}</span></div></a></article>`}
  const featured=document.getElementById('featuredProducts'); if(featured&&typeof PRODUCTS!=='undefined') featured.innerHTML=PRODUCTS.slice(0,4).map(productCard).join('');
  const detail=document.getElementById('productDetail');
  if(detail&&typeof PRODUCTS==='undefined'){
    detail.innerHTML='<div class="detail-not-found"><h1>PRODUCT DATA NOT AVAILABLE</h1><p>Không tải được dữ liệu sản phẩm. Vui lòng tải lại trang.</p><a href="shop.html">BACK TO SHOP</a></div>';
  }
  if(detail&&typeof PRODUCTS!=='undefined'){
    const id=new URLSearchParams(location.search).get('id')||PRODUCTS[0]?.id;
    const p=PRODUCTS.find(x=>x.id===id);
    if(!p){detail.innerHTML='<div class="detail-not-found"><h1>PRODUCT NOT FOUND</h1><a href="shop.html">BACK TO SHOP</a></div>';return}
    const gallery=[...new Set([...savedImages(p),p.image,...(p.gallery||[])])].filter(Boolean);
    const sizes=p.sizes?.length?p.sizes:['S','M','L','XL'];
    const colors=p.colors?.length?p.colors:['Basic'];
    const features=p.features?.length?p.features:[
      p.category==='Bottoms'?'Thiết kế quần tối giản':'Thiết kế basic, dễ phối đồ',
      `Màu sắc: ${colors.join(', ')}`,
      'Phù hợp sử dụng hằng ngày',
      'Thiết kế bởi LIB Studio'
    ];
    detail.innerHTML=`
      <section class="detail-gallery" aria-label="Product images">
        ${gallery.map((src,i)=>`<figure class="detail-image-tile ${i===0?'detail-image-primary':''}"><img src="${src}" alt="${p.name} - image ${i+1}" ${i>1?'loading="lazy"':''}></figure>`).join('')}
      </section>
      <aside class="detail-info">
        <div class="kicker">LIB STUDIO</div>
        <h1>${p.name}</h1>
        <div class="detail-price">${formatPrice(p.price)}</div>
        <p class="detail-description">${p.description||'Thiết kế tối giản, phù hợp sử dụng hằng ngày.'}</p>
        <div class="detail-rule"></div>
        <div class="detail-option-heading"><label class="field-label" for="sizeSelect">SIZE</label><span class="detail-size-note">Chọn kích cỡ</span></div>
        <div class="size-options">${sizes.map((size,i)=>`<label class="size-choice"><input type="radio" name="productSize" value="${size}" ${i===0?'checked':''}><span>${size}</span></label>`).join('')}</div>
        <span class="field-label">COLOR</span>
        <div class="color-options">${colors.map((color,i)=>`<label class="color-choice"><input type="radio" name="productColor" value="${color}" ${i===0?'checked':''}><span>${color}</span></label>`).join('')}</div>
        <div class="detail-buy-row">
          <div class="detail-quantity" aria-label="Quantity">
            <button type="button" id="qtyMinus" aria-label="Decrease quantity">−</button>
            <input id="quantitySelect" type="number" min="1" max="${p.stock||99}" value="1" aria-label="Quantity">
            <button type="button" id="qtyPlus" aria-label="Increase quantity">+</button>
          </div>
          <button class="cta dark-cta" id="addToCartBtn" type="button">ADD TO CART</button>
        </div>
        <p class="detail-shipping">Shipping fee and delivery time will be confirmed at checkout.</p>
        <div class="detail-feature-list">${features.map(item=>`<p>— ${item}</p>`).join('')}</div>
        <div class="detail-brand-strip"><span>LIB</span><small>LET IT BE EASY<br>LIB STUDIO</small></div>
        <div class="detail-accordions">
          <details open><summary>PRODUCT DESCRIPTION</summary><p>${p.description||'Thiết kế tối giản từ LIB Studio.'}</p></details>
          <details><summary>SIZE GUIDE</summary><p>Chọn size theo nhu cầu mặc vừa hoặc rộng. Nếu cần tư vấn số đo cụ thể, vui lòng liên hệ LIB Studio trước khi đặt hàng.</p></details>
          <details><summary>CARE INSTRUCTIONS</summary><p>Giặt nhẹ với màu tương tự, tránh chất tẩy mạnh và phơi nơi thoáng mát.</p></details>
          <details><summary>SHIPPING & RETURNS</summary><p>Phí vận chuyển và thời gian giao hàng được xác nhận tại bước thanh toán. Vui lòng liên hệ LIB Studio nếu cần hỗ trợ đổi size hoặc đổi sản phẩm.</p></details>
        </div>
      </aside>`;
    const qtyInput=document.getElementById('quantitySelect');
    document.getElementById('qtyMinus').addEventListener('click',()=>qtyInput.value=Math.max(1,(Number(qtyInput.value)||1)-1));
    document.getElementById('qtyPlus').addEventListener('click',()=>qtyInput.value=Math.min(p.stock||99,(Number(qtyInput.value)||1)+1));
    document.getElementById('addToCartBtn').addEventListener('click',()=>{
      const qty=Math.max(1,Math.min(p.stock||99,Number(qtyInput.value)||1));
      const size=detail.querySelector('input[name="productSize"]:checked')?.value||sizes[0];
      const color=detail.querySelector('input[name="productColor"]:checked')?.value||'Basic';
      addToCart(p.id,size,qty,color);
      const button=document.getElementById('addToCartBtn');
      button.textContent='ADDED TO CART';
      button.classList.add('is-added');
      setTimeout(()=>{button.textContent='ADD TO CART';button.classList.remove('is-added')},1600);
    });
  }

});
