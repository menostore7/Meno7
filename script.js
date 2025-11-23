//

// ** الملف: script.js

// ** يحتوي على جميع البيانات (المتغيرات) والوظائف (Functions) للتحكم بسلوك المتجر

//

// ---------- المتغيرات والثوابت ----------

const WHATSAPP_NUMBER = "201113318419"; 

const WHATSAPP_GENERAL_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text`;

const TELEGRAM_LINK = "https://t.me/Alpo_Tik";

const PAYMENT_FORM_URL = "https://forms.gle/6fnC2Fd1Powmfixa7"; 

// **الوصف الموحد لسلع شحن الألعاب**

const GAME_QTY_NOTE = "يمكن طلب كمية أكبر من داخل صفحة الدفع";

// **الوصف الموحد لخدمات السوشيال**

const SOCIAL_ORDER_FIELD = "ادخل لينك القناة أو الفيديو";

// **الوصف الموحد لخدمات البرمجة (بوت)**

const BOT_ORDER_FIELD = "وصف الطلب والمميزات المطلوبة (سيتضمن دعايا ضعيفة لنا ولشركائنا)";

// **تجميع سلع البرمجة والبوت**

const programmingItems = [

    { 

        name: "بوت تيليجرام (عرض)", 

        id: "31", 

        price: 30, 

        originalPrice: 50,

        orderField: BOT_ORDER_FIELD, 

        image: "https://via.placeholder.com/150/00bcd4/FFFFFF?text=TG+BOT",

        discountNote: "لفترة محدودة!" 

    },

    { 

        name: "تطبيق احترافي (ذكاء اصطناعي)", 

        id: "33", 

        price: 75, 

        originalPrice: 300,

        orderField: BOT_ORDER_FIELD, 

        image: "https://via.placeholder.com/150/FF4500/FFFFFF?text=AI+APP",

        discountNote: "لفترة محدودة!" 

    },

    { 

        name: "موقع ذكاء اصطناعي (عرض)", 

        id: "32", 

        price: 150, 

        originalPrice: 300,

        orderField: BOT_ORDER_FIELD, 

        image: "https://via.placeholder.com/150/8A2BE2/FFFFFF?text=AI+WEB",

        discountNote: "لفترة محدودة!" 

    },

    { 

        name: "تطبيق عادي (عرض)", 

        id: "34", 

        price: 20, 

        originalPrice: 50,

        orderField: BOT_ORDER_FIELD, 

        image: "https://via.placeholder.com/150/228B22/FFFFFF?text=SIMPLE+APP",

        discountNote: "لفترة محدودة!" 

    },

    {

        name: "كود برمجي لصفحة ويب او تطبيق (عرض)",

        id: "39", 

        price: 75,

        originalPrice: 150,

        orderField: "وصف الكود المطلوب (مثال: صفحة هبوط، سكريبت صغير)",

        image: "https://via.placeholder.com/150/FFD700/000000?text=CODE",

        discountNote: "لفترة محدودة!"

    },

];

// سلع البوت الرئيسية (تضم فقط سلع البوت)

const botItems = programmingItems.filter(item => ["31", "33", "32"].includes(item.id));

// **البيانات الأساسية للمتجر (محدثة بسلع البرمجة والبوت الجديدة)**

const categories = [

    {

        name: "شحن العاب",

        subs: [

            {

                name: "pubg",

                items: [

                    { name: "60uc", id: "9", price: 55, orderField: "ID اللعبة/الحساب", image: "https://via.placeholder.com/150/FF4500/FFFFFF?text=60UC" },

                    { name: "325uc", id: "10", price: 225, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/FF4500/FFFFFF?text=325UC" },

                    { name: "660uc", id: "11", price: 450, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/FF4500/FFFFFF?text=660UC" },

                    { name: "1800uc", id: "12", price: 1125, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/FF4500/FFFFFF?text=1800UC" }

                ],

                subs: []

            },

            {

                name: "domino cafe", 

                items: [

                    { name: "100m", id: "17", price: 10, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/8A2BE2/FFFFFF?text=100M" }

                ],

                subs: []

            },

            {

                name: "Freefire", 

                items: [

                    { name: "50 جوهرة", id: "13", price: 30, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/00FFFF/000000?text=50+G" },

                    { name: "100 جوهرة", id: "14", price: 60, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/00FFFF/000000?text=100+G" },

                    { name: "210 جوهرة", id: "15", price: 110, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/00FFFF/000000?text=210+G" },

                    { name: "310 جوهرة", id: "16", price: 160, orderField: "ID اللعبة", image: "https://via.placeholder.com/150/00FFFF/000000?text=310+G" }

                ],

                subs: []

            }

        ],

        items: []

    },

    {

        name: "خدمات سوشيال",

        subs: [

            { 

                name: "tiktok", 

                items: [

                    { name: "1000 مشاهده", id: "18", price: 5, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=1K+VIEW" },

                    { name: "1000 لايك", id: "19", price: 5, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=1K+LIKE" },

                    { name: "1000 شير", id: "20", price: 10, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=1K+SHARE" },

                    { name: "1000 حفظ", id: "21", price: 10, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=1K+SAVE" },

                    { name: "1000 متابع", id: "22", price: 180, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=1K+FOLLOW" },

                    { name: "150 عملة من التيك توك نفسه", id: "23", price: 150, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/000000/FFFFFF?text=150+COINS" }

                ], 

                subs: [] 

            },

            { 

                name: "WhatsApp", 

                items: [

                    { name: "1000 انضمام قنوات", id: "25", price: 500, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/25D366/FFFFFF?text=WA+JOIN" }

                ], 

                subs: [] 

            },

            { 

                name: "Facebook", 

                items: [

                    { name: "لايكات بالايموجي", id: "28", price: 29, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/3b5998/FFFFFF?text=FB+LIKE" },

                    { name: "تقييم خمس نجوم بحسابات حقيقية", id: "29", price: 1000, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/3b5998/FFFFFF?text=FB+RATING" }

                ], 

                subs: [] 

            },

            { 

                name: "Telegram", 

                items: [

                    // سلعة بوت تيليجرام مشتركة مع هذا القسم

                    programmingItems.find(i => i.id === "31"), 

                    { name: "1000 انضمام قناة او جروب", id: "26", price: 100, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/0088CC/FFFFFF?text=TG+JOIN" },

                    { name: "تفاعل ايجابي", id: "27", price: 30, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/0088CC/FFFFFF?text=TG+REACT" }

                ].filter(Boolean), // تصفية العناصر الفارغة في حال لم يتم العثور على سلعة البوت

                subs: [] 

            },

            { 

                name: "YouTube", 

                items: [

                    { name: "1000 مشاهده", id: "30", price: 200, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=1K+VIEW" },

                    { name: "1000 لايك", id: "36", price: 10, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=1K+LIKE" },

                    { name: "1000 مشترك (عرض)", id: "37", price: 50, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=1K+SUB", discountNote: "لفترة محدودة!" },

                    { name: "1000 تعليق (تركي حقيقي)", id: "38", price: 185, orderField: SOCIAL_ORDER_FIELD, image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=1K+COMMENT" }

                ], 

                subs: [] 

            }

        ],

        items: [] 

    },

    {

        name: "بوت",

        subs: [],

        items: botItems

    },

    {

        name: "برمجه",

        subs: [],

        items: programmingItems

    },

    {

        name: "ارقام وهميه",

        subs: [],

        items: [

            // إضافة عنصر وهمي فقط لعرض الرسالة

            { name: "قريباً", id: "NA", price: 0, orderField: "قريباً", image: "" }

        ] 

    }

];

let currentItemId = null; 

// دوال التوجيه للروابط

function goToWhatsAppGeneral(){

    window.open(WHATSAPP_GENERAL_LINK, '_blank');

}

function goToTelegram(){

    window.open(TELEGRAM_LINK, '_blank');

}

// =========================================================

// ---------- وظائف النافذة المنبثقة (Modal Functions) ----------

function showModal(itemId) {

    if (itemId === "NA") return; // تجاهل النوافذ المنبثقة للعناصر غير المتاحة

    

    currentItemId = itemId;

    const modal = document.getElementById('customModal');

    const modalMessage = document.getElementById('modalMessage');

    const modalItemId = document.getElementById('modalItemId');

    const copyBtn = document.getElementById('copyBtn');

    const redirectBtn = document.getElementById('redirectBtn');

    modalMessage.textContent = '*هام جداً!* يجب عليك نسخ كود الخدمة هذا قبل الانتقال لصفحة الدفع:';

    modalItemId.textContent = itemId;

    

    redirectBtn.disabled = true;

    copyBtn.textContent = 'اضغط للنسخ كود الخدمة السري 📋';

    copyBtn.style.backgroundColor = 'gold'; 

    copyBtn.style.color = 'black'; 

    

    copyBtn.onclick = copyAndEnableRedirect;

    redirectBtn.onclick = redirectToPayment;

    modal.style.display = 'block';

}

function hideModal() {

    document.getElementById('customModal').style.display = 'none';

    currentItemId = null;

}

function copyAndEnableRedirect() {

    const itemId = currentItemId;

    const copyBtn = document.getElementById('copyBtn');

    const redirectBtn = document.getElementById('redirectBtn');

    const tempInput = document.createElement("input");

    tempInput.value = itemId;

    document.body.appendChild(tempInput);

    tempInput.select();

    

    let copySuccessful = false;

    try {

        copySuccessful = document.execCommand("copy");

    } catch (err) {

        console.error("Copy command failed:", err);

    }

    document.body.removeChild(tempInput);

    if (copySuccessful) {

        copyBtn.textContent = `✅ تم النسخ! الكود (${itemId}) في الحافظة.`;

        copyBtn.style.backgroundColor = '#25D366'; 

        copyBtn.style.color = 'white';

    } else {

        copyBtn.textContent = '⚠️ فشل النسخ التلقائي. تأكد من النسخ يدوياً.';

        copyBtn.style.backgroundColor = '#FFC107'; 

        copyBtn.style.color = 'black';

    }

    redirectBtn.disabled = false;

}

function redirectToPayment() {

    if (document.getElementById('redirectBtn').disabled) {

        alert("يجب عليك نسخ كود الخدمة أولاً.");

        return;

    }

    hideModal();

    window.location.href = PAYMENT_FORM_URL;

}

function buyNow(itemName, itemId, price, orderFieldName) {

    showModal(itemId);

}

// =========================================================

// ---------- وظائف عرض الأقسام والبحث (Main Logic) ----------

// دالة مسح نتائج البحث

function clearSearch() {

    document.getElementById("searchItemInput").value = "";

    document.getElementById("itemSearchResult").innerHTML = "";

}

// دالة لمعرفة ما إذا كان القسم هو قسم شحن ألعاب

function isGameCategory(categoryName) {

    // التحقق من اسم القسم الفرعي داخل "شحن العاب"

    const gameCategory = categories.find(c => c.name === "شحن العاب");

    if (!gameCategory) return false;

    const gameSubs = gameCategory.subs.map(sub => sub.name);

    return gameSubs.includes(categoryName);

}

function loadCategoriesForUser(){

  const container = document.getElementById("userCategories");

  document.getElementById("userSubCategories").innerHTML = ""; 

  document.getElementById("userItems").innerHTML = ""; 

  

  container.innerHTML = "<h3>الأقسام الرئيسية</h3>";

  if(categories.length === 0){

    container.innerHTML += "<p>لا توجد أقسام حالياً.</p>";

    return;

  }

  categories.forEach((cat, index)=>{

    const btn = document.createElement("button");

    btn.textContent = cat.name;

    

    if (cat.name === "ارقام وهميه") {

        btn.onclick = () => showItems(cat); // نضغط على قريباً

    }

    else if (cat.subs && cat.subs.length > 0) {

        btn.onclick = () => showSubCategories(index); 

    } 

    else if (cat.items && cat.items.length > 0) {

        btn.onclick = () => showItems(cat); 

    }

    else {

        btn.onclick = () => {

             document.getElementById("userItems").innerHTML = `<h3>سلع قسم ${cat.name}</h3><p>لا توجد سلع هنا حالياً. يُرجى التواصل معنا.</p>`;

             document.getElementById("userSubCategories").innerHTML = '';

        };

    }

    

    container.appendChild(btn);

  });

}

function showSubCategories(mainIndex, parentSubIndex = null){

  const mainCat = categories[mainIndex];

  const subDiv = document.getElementById("userSubCategories");

  const itemsDiv = document.getElementById("userItems");

  itemsDiv.innerHTML = "";

  

  let currentLevel;

  let categoryPath = mainCat.name;

  

  if (parentSubIndex !== null) {

      currentLevel = mainCat.subs[parentSubIndex].subs || [];

      categoryPath += ` / ${mainCat.subs[parentSubIndex].name}`;

  } else {

      currentLevel = mainCat.subs;

  }

  

  subDiv.innerHTML = `<h3>الأقسام الفرعية لـ ${categoryPath}</h3>`;

  if(currentLevel.length === 0){

    subDiv.innerHTML += "<p>لا توجد أقسام فرعية في هذا المستوى.</p>";

  }

  

  currentLevel.forEach((sub, index)=>{

    const btn = document.createElement("button");

    btn.textContent = sub.name;

    

    let subCategorySubs = sub.subs || [];

    

    if(subCategorySubs.length > 0){

        btn.onclick = ()=> parentSubIndex === null ? showSubCategories(mainIndex, index) : showItems(sub);

    } 

    else {

        btn.onclick = ()=>showItems(sub);

    }

    subDiv.appendChild(btn);

  });

  

  const backBtn = document.createElement("button");

  backBtn.textContent = "↩️ رجوع للأقسام الرئيسية";

  backBtn.onclick = () => loadCategoriesForUser(); 

  subDiv.prepend(backBtn);

}

function showItems(catWithItems){

  const itemsDiv = document.getElementById("userItems");

  itemsDiv.innerHTML = "";

  

  if (catWithItems.name === "ارقام وهميه") {

      itemsDiv.innerHTML += `<h2 style="color: #FF1493; font-size: 28px; text-shadow: 0 0 10px #FF1493;">✨ ${catWithItems.name} - قريباً ✨</h2>`;

       const backBtn = document.createElement("button");

      backBtn.textContent = "↩️ رجوع للأقسام الرئيسية";

      backBtn.onclick = () => loadCategoriesForUser(); 

      itemsDiv.prepend(backBtn);

      return;

  }

  itemsDiv.innerHTML += `<h3>سلع قسم ${catWithItems.name}</h3>`;

  if(!catWithItems.items || catWithItems.items.length === 0){

    itemsDiv.innerHTML += "<p>لا توجد سلع هنا حالياً. يُرجى التواصل معنا.</p>";

    return;

  }

  

  const backBtn = document.createElement("button");

  backBtn.textContent = "↩️ رجوع للأقسام";

  backBtn.onclick = () => loadCategoriesForUser(); 

  itemsDiv.prepend(backBtn);

  

  // تحديد ما إذا كان القسم هو قسم شحن ألعاب لإضافة الملاحظة

  const isGame = isGameCategory(catWithItems.name);

  

  // تحديد ما إذا كان القسم هو قسم البرمجيات لإضافة الملاحظة

  const isTech = catWithItems.name === "بوت" || catWithItems.name === "برمجه";

  catWithItems.items.forEach(item=>{

    const card = document.createElement("div");

    card.className = "card";

    

    // إضافة ملاحظة الخصم إذا وجدت

    let discountHTML = '';

    let priceDisplay = `${Number(item.price).toFixed(2)} جنيه`;

    let originalPriceDisplay = '';

    

    // يتم عرض سعر الخصم والملاحظة للعناصر المخفضة

    if (item.originalPrice) {

        originalPriceDisplay = `<span style="text-decoration: line-through; color: #aaa; font-size: 14px;">${item.originalPrice} ج</span>`;

        discountHTML = `<span class="discount-note">${item.discountNote || 'عرض!'}</span>`;

        priceDisplay = `${originalPriceDisplay} ${Number(item.price).toFixed(2)} جنيه`;

    } 

    else if (item.discountNote) { // ملاحظة الخصم لسوشيال

        discountHTML = `<span class="discount-note">${item.discountNote}</span>`;

        if (item.id === "37") { // حالة مشتركي يوتيوب

            priceDisplay = `<span style="text-decoration: line-through; color: #aaa; font-size: 14px;">600 ج</span> ${Number(item.price).toFixed(2)} جنيه`;

        }

    }

    card.innerHTML = `

      ${discountHTML}

      <img src="${item.image || 'https://via.placeholder.com/150'}">

      <h3>${item.name}</h3>

      <p>كود الخدمة (ID): ${item.id}</p>

      <p>السعر: ${priceDisplay}</p> 

      ${isGame ? `<span class="qty-note">${GAME_QTY_NOTE}</span>` : ''}

      ${item.orderField === BOT_ORDER_FIELD ? `<span class="tech-note">يحتوي على دعايا ضعيفة لنا ولشركائنا.</span>` : ''}

      <p>المطلوب للطلب: ${item.orderField}</p>

      <button class="buy-now-btn" onclick="buyNow('${item.name}','${item.id}', ${item.price}, '${item.orderField}')">شراء الآن 🛒</button>

    `;

    itemsDiv.appendChild(card);

  });

}

function searchItemByID(){

    const searchID = document.getElementById("searchItemInput").value.trim();

    const resultDiv = document.getElementById("itemSearchResult");

    resultDiv.innerHTML = "<h3>نتائج البحث:</h3>";

    if (!searchID) {

        resultDiv.innerHTML += "<p>الرجاء إدخال كود الخدمة (ID) للبحث.</p>";

        return;

    }

    let foundItem = null;

    let foundCategoryName = null;

    function findItem(cats) {

        if (!cats) return null;

        for (const cat of cats) {

            // البحث في سلع القسم الحالي

            if (cat.items) {

                const item = cat.items.find(i => i.id.toLowerCase() === searchID.toLowerCase());

                if (item) {

                    foundCategoryName = cat.name;

                    return item;

                }

            }

            // البحث في الأقسام الفرعية (Subs)

            if (cat.subs) {

                const item = findItem(cat.subs);

                if (item) return item;

            }

        }

        return null;

    }

    foundItem = findItem(categories); 

    

    // تحديد ما إذا كان القسم هو قسم شحن ألعاب لإضافة الملاحظة في نتيجة البحث

    const isGame = foundCategoryName && isGameCategory(foundCategoryName);

    const isTech = foundCategoryName === "بوت" || foundCategoryName === "برمجه" || foundItem && foundItem.id === "39"; // التحقق من البرمجة

    if (foundItem) {

        const item = foundItem;

        const card = document.createElement("div");

        card.className = "card";

        card.style.width = "90%";

        

        let discountHTML = '';

        let priceDisplay = `**${Number(item.price).toFixed(2)} جنيه**`;

        let originalPriceDisplay = '';

        if (item.originalPrice) {

            originalPriceDisplay = `<span style="text-decoration: line-through; color: #aaa; font-size: 14px;">${item.originalPrice} ج</span>`;

            discountHTML = `<span class="discount-note">${item.discountNote || 'عرض!'}</span>`;

            priceDisplay = `${originalPriceDisplay} **${Number(item.price).toFixed(2)} جنيه**`;

        } 

        else if (item.discountNote) { 

            discountHTML = `<span class="discount-note">${item.discountNote}</span>`;

            if (item.id === "37") { 

                priceDisplay = `<span style="text-decoration: line-through; color: #aaa; font-size: 14px;">600 ج</span> **${Number(item.price).toFixed(2)} جنيه**`;

            }

        }

        card.innerHTML = `

          ${discountHTML}

          <img src="${item.image || 'https://via.placeholder.com/150'}">

          <h3>${item.name}</h3>

          <p>كود الخدمة (ID): ${item.id}</p>

          <p>السعر: ${priceDisplay}</p> 

          ${isGame ? `<span class="qty-note">${GAME_QTY_NOTE}</span>` : ''}

          ${item.orderField === BOT_ORDER_FIELD ? `<span class="tech-note">يحتوي على دعايا ضعيفة لنا ولشركائنا.</span>` : ''}

          <p>مطلوب: **${item.orderField}**</p>

          <button class="buy-now-btn" onclick="buyNow('${item.name}','${item.id}', ${item.price}, '${item.orderField}')">شراء الآن 🛒</button>

        `;

        resultDiv.appendChild(card);

    } else {

        resultDiv.innerHTML += `<p>❌ لم يتم العثور على سلعة بالكود: **${searchID}**</p>`;

    }

}

// تشغيل دالة عرض الأقسام عند تحميل الصفحة

window.onload = loadCategoriesForUser;