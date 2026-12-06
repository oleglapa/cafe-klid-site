(() => {
  'use strict';

  // Add the confirmed order inbox here before launch. The site does not invent a contact address.
  const ORDER_EMAIL = '';
  const CART_KEY = 'cafe-klid-cart-v1';
  const LANGUAGE_KEY = 'cafe-klid-language';

  const copy = {
    cs: {
      skip:'Přejít na obsah',navHome:'Domů',navMenu:'Menu',navDelivery:'Doručení',navContacts:'Kontakt',languageLabel:'Jazyk',order:'Objednat',heroEyebrow:'NOVÁ KAVÁRNA V CHOMUTOVĚ',heroLead:'Klidné místo. Výborná káva. Malé radosti každý den.',seeMenu:'Prohlédnout menu',orderNow:'Objednat si',heroNote:'Káva, domácí limonády a chvíle pro sebe',aboutKicker:'MÍSTO, KDE ZPOMALÍTE',aboutTitle:'Dobrý den začíná<br><em>malým potěšením.</em>',aboutText:'V srdci Chomutova vzniklo místo pro chvíli klidu. Připravujeme kvalitní espresso, vybíráme výjimečnou kávu a mícháme domácí limonády z poctivých surovin. Zastavte se na cestě městem — váš šálek už čeká.',findUs:'Najít nás',photoCaption:'Každý šálek s péčí',menuKicker:'NĚCO DOBRÉHO',menuTitle:'Malé menu,<br><em>velká radost.</em>',fullMenu:'Celé menu',catCoffee:'KÁVA',espressoDesc:'Plná chuť, sametová crema.',catCold:'DOMÁCÍ LIMONÁDA',lemonadeName:'Citron & máta',lemonadeDesc:'Čerstvé citrusy, máta, led.',cappuccinoDesc:'Espresso, mléko a jemná pěna.',menuMore:'A JEŠTĚ MNOHEM VÍC',menuMoreTitle:'Ještě jeden<br>dobrý důvod<br>se zastavit.',sampleNote:'Ukázková nabídka. Ceny a složení prosím potvrďte před zveřejněním.',quote:'„Někdy stačí jen dobrá káva a nikam nespěchat.“',deliveryKicker:'KDYŽ SI CHCETE VZÍT KLID S SEBOU',deliveryTitle:'U vás doma,<br><em>nebo u nás?</em>',deliveryText:'Objednejte si oblíbenou kávu nebo limonádu s sebou. Možnost doručení, zóny a podmínky právě připravujeme — rádi vám je potvrdíme po telefonu.',orderForPickup:'Objednat s sebou',callUs:'Zavolejte nám',deliveryInfo:'DORUČENÍ & VYZVEDNUTÍ',pickupAt:'Osobní odběr',deliveryZones:'Zóny doručení',deliveryTime:'Doba doručení',toConfirm:'Upřesníme',deliveryNote:'Podrobnosti vám potvrdíme při objednávce.',contactKicker:'STAVTE SE NA CHVÍLI',contactTitle:'Najdete nás<br><em>v Chomutově.</em>',contactLead:'Udělejte si malou pauzu.<br>Rádi vás uvidíme.',addressLabel:'ADRESA',openMap:'Otevřít mapu',phoneLabel:'TELEFON',phoneNote:'Objednávky a dotazy',hoursLabel:'OTEVÍRACÍ DOBA',hoursPlaceholder:'Brzy upřesníme',hoursNote:'Těšíme se na vaši návštěvu.',socialPlaceholder:'Sledujte nás už brzy',footerQuote:'Malá pauza. Velký rozdíl.',footerMade:'S klidem v Chomutově',mobilePrompt:'Dostali jste chuť?',cartEyebrow:'VÁŠ MALÝ VÝBĚR',cartTitle:'Košík',emptyCart:'Zatím je tu prázdno.<br>To se dá snadno napravit.',orderType:'Jak si objednávku přejete?',pickup:'Osobní odběr',delivery:'Doručení',nameLabel:'Vaše jméno',namePlaceholder:'Jak vám říkat?',phoneFormLabel:'Telefon',deliveryAddress:'Adresa doručení',addressPlaceholder:'Ulice a číslo, město',noteLabel:'Poznámka <small>(nepovinné)</small>',notePlaceholder:'Něco, co bychom měli vědět?',total:'Celkem',orderDisclaimer:'Objednávku potvrdíme telefonicky. Online platba není k dispozici.',sendOrder:'Pokračovat k objednávce',emailMissing:'Před spuštěním prosím doplňte e-mail kavárny pro objednávky. Zatím nám zavolejte na +420 733 737 482.',orderSent:'Otevřeli jsme váš e-mailový program s připravenou objednávkou. Odešlete ji prosím odtud.',itemAdded:'Přidáno do košíku',remove:'Odebrat',menuPageKicker:'CO VÁM DNES UDĚLÁ RADOST',menuPageTitle:'Dobré věci,<br><em>bez spěchu.</em>',menuPageLead:'Od prvního ranního espressa po odpolední limonádu. Vyberte si svou malou radost.',exploreMenu:'Prozkoumat menu',catCoffeeNav:'Káva',catColdNav:'Studené nápoje',catSweetNav:'Něco sladkého',sampleTag:'UKÁZKOVÉ CENY',coffeeIntro:'Pečlivě připravená, přesně tak, jak ji máte rádi.',flatwhiteDesc:'Dvojité espresso, hedvábné mléko.',latteDesc:'Jemná káva s větší porcí mléka.',coldIntro:'Osvěžení namíchané z čerstvých surovin.',raspberryName:'Malina & rozmarýn',raspberryDesc:'Maliny, citron a voňavý rozmarýn.',catSweet:'NĚCO SLADKÉHO',sweetIntro:'Malý kousek radosti ke každému šálku.',cakeName:'Domácí koláč',cakeDesc:'Druh podle aktuální nabídky.',menuDisclaimer:'Nabídka, ceny, velikosti a složení jsou zatím ukázkové. Aktuální informace rádi potvrdíme telefonicky.',menuCtaKicker:'VYBRÁNO?',menuCtaTitle:'Dobrá volba.',goToOrder:'Přejít k objednávce',addItem:'Přidat do košíku',menuTitleTag:'Menu Café Klid | Káva a domácí limonády v Chomutově'
    },
    en: {
      skip:'Skip to content',navHome:'Home',navMenu:'Menu',navDelivery:'Pickup & delivery',navContacts:'Contact',languageLabel:'Language',order:'Order',heroEyebrow:'A NEW CAFÉ IN CHOMUTOV',heroLead:'A quiet place. Really good coffee. Small joys, every day.',seeMenu:'Explore the menu',orderNow:'Order now',heroNote:'Coffee, homemade lemonade and a moment for yourself',aboutKicker:'A PLACE TO SLOW DOWN',aboutTitle:'A good day starts<br><em>with a little joy.</em>',aboutText:'Right in the heart of Chomutov, a place for a quiet moment is taking shape. We prepare quality espresso, choose exceptional coffee and mix homemade lemonades with honest ingredients. Stop by while you are out in town — your cup is waiting.',findUs:'Find us',photoCaption:'Every cup, made with care',menuKicker:'SOMETHING GOOD',menuTitle:'A little menu,<br><em>a lot of joy.</em>',fullMenu:'Full menu',catCoffee:'COFFEE',espressoDesc:'Full flavour, velvety crema.',catCold:'HOMEMADE LEMONADE',lemonadeName:'Lemon & mint',lemonadeDesc:'Fresh citrus, mint and ice.',cappuccinoDesc:'Espresso, milk and delicate foam.',menuMore:'AND A LITTLE MORE',menuMoreTitle:'One more<br>good reason<br>to stop by.',sampleNote:'Sample menu. Please confirm prices and ingredients before publishing.',quote:'“Sometimes all you need is good coffee and nowhere to rush.”',deliveryKicker:'TAKE A LITTLE CALM WITH YOU',deliveryTitle:'At your place,<br><em>or at ours?</em>',deliveryText:'Order your favourite coffee or lemonade to go. Delivery options, areas and terms are being prepared — we will be happy to confirm them by phone.',orderForPickup:'Order to go',callUs:'Give us a call',deliveryInfo:'DELIVERY & PICKUP',pickupAt:'Pickup',deliveryZones:'Delivery areas',deliveryTime:'Delivery time',toConfirm:'To be confirmed',deliveryNote:'We will confirm the details when you order.',contactKicker:'COME BY FOR A MOMENT',contactTitle:'Find us<br><em>in Chomutov.</em>',contactLead:'Take a little break.<br>We would love to see you.',addressLabel:'ADDRESS',openMap:'Open map',phoneLabel:'PHONE',phoneNote:'Orders and questions',hoursLabel:'OPENING HOURS',hoursPlaceholder:'Coming soon',hoursNote:'We look forward to seeing you.',socialPlaceholder:'Follow us soon',footerQuote:'A little pause. A big difference.',footerMade:'Made with calm in Chomutov',mobilePrompt:'Fancy something?',cartEyebrow:'YOUR LITTLE SELECTION',cartTitle:'Your basket',emptyCart:'Nothing here just yet.<br>Easy to fix.',orderType:'How would you like your order?',pickup:'Pickup',delivery:'Delivery',nameLabel:'Your name',namePlaceholder:'What should we call you?',phoneFormLabel:'Phone',deliveryAddress:'Delivery address',addressPlaceholder:'Street, number, city',noteLabel:'Note <small>(optional)</small>',notePlaceholder:'Anything we should know?',total:'Total',orderDisclaimer:'We will confirm your order by phone. Online payment is not available.',sendOrder:'Continue to order',emailMissing:'Please add the café order email before launch. For now, call us at +420 733 737 482.',orderSent:'Your email app opened with the order ready. Please send it from there.',itemAdded:'Added to basket',remove:'Remove',menuPageKicker:'SOMETHING TO BRIGHTEN YOUR DAY',menuPageTitle:'Good things,<br><em>no rush.</em>',menuPageLead:'From your first morning espresso to an afternoon lemonade. Pick a little joy.',exploreMenu:'Explore the menu',catCoffeeNav:'Coffee',catColdNav:'Cold drinks',catSweetNav:'Something sweet',sampleTag:'SAMPLE PRICES',coffeeIntro:'Thoughtfully prepared, just the way you like it.',flatwhiteDesc:'Double espresso, silky milk.',latteDesc:'Gentle coffee with more milk.',coldIntro:'A refreshing mix of fresh ingredients.',raspberryName:'Raspberry & rosemary',raspberryDesc:'Raspberries, lemon and fragrant rosemary.',catSweet:'SOMETHING SWEET',sweetIntro:'A little treat to go with every cup.',cakeName:'Homemade cake',cakeDesc:'Ask us what is fresh today.',menuDisclaimer:'Items, prices, sizes and ingredients are samples for now. Please call us to confirm the current menu.',menuCtaKicker:'READY TO ORDER?',menuCtaTitle:'Good choice.',goToOrder:'Go to your basket',addItem:'Add to basket',menuTitleTag:'Café Klid Menu | Coffee and Homemade Lemonade in Chomutov'
    },
    ru: {
      skip:'Перейти к содержимому',navHome:'Главная',navMenu:'Меню',navDelivery:'Самовывоз и доставка',navContacts:'Контакты',languageLabel:'Язык',order:'Заказать',heroEyebrow:'НОВАЯ КАВЯРНЯ В ХОМУТОВЕ',heroLead:'Спокойное место. Хороший кофе. Маленькие радости каждый день.',seeMenu:'Посмотреть меню',orderNow:'Заказать сейчас',heroNote:'Кофе, домашние лимонады и немного времени для себя',aboutKicker:'МЕСТО, ГДЕ МОЖНО НЕ СПЕШИТЬ',aboutTitle:'Хороший день начинается<br><em>с маленькой радости.</em>',aboutText:'В самом центре Хомутова появилось место для спокойной паузы. Мы готовим качественный эспрессо, выбираем особенный кофе и смешиваем домашние лимонады из хороших ингредиентов. Загляните к нам по дороге — ваша чашка уже ждёт.',findUs:'Как нас найти',photoCaption:'Каждая чашка — с заботой',menuKicker:'ЧТО-ТО ВКУСНОЕ',menuTitle:'Небольшое меню,<br><em>большая радость.</em>',fullMenu:'Полное меню',catCoffee:'КОФЕ',espressoDesc:'Насыщенный вкус, бархатная крема.',catCold:'ДОМАШНИЙ ЛИМОНАД',lemonadeName:'Лимон и мята',lemonadeDesc:'Свежие цитрусы, мята и лёд.',cappuccinoDesc:'Эспрессо, молоко и нежная пена.',menuMore:'И ЕЩЁ МНОГОЕ ДРУГОЕ',menuMoreTitle:'Ещё один<br>хороший повод<br>заглянуть.',sampleNote:'Пример меню. Перед публикацией подтвердите цены и состав.',quote:'«Иногда достаточно хорошего кофе и возможности никуда не спешить».',deliveryKicker:'ВОЗЬМИТЕ НЕМНОГО СПОКОЙСТВИЯ С СОБОЙ',deliveryTitle:'У вас дома<br><em>или у нас?</em>',deliveryText:'Закажите любимый кофе или лимонад с собой. Условия и зоны доставки сейчас уточняются — мы с радостью расскажем по телефону.',orderForPickup:'Заказать с собой',callUs:'Позвоните нам',deliveryInfo:'ДОСТАВКА И САМОВЫВОЗ',pickupAt:'Самовывоз',deliveryZones:'Зоны доставки',deliveryTime:'Время доставки',toConfirm:'Уточняется',deliveryNote:'Подробности подтвердим при заказе.',contactKicker:'ЗАГЛЯНИТЕ НА МИНУТКУ',contactTitle:'Мы ждём вас<br><em>в Хомутове.</em>',contactLead:'Сделайте небольшую паузу.<br>Будем рады встрече.',addressLabel:'АДРЕС',openMap:'Открыть карту',phoneLabel:'ТЕЛЕФОН',phoneNote:'Заказы и вопросы',hoursLabel:'ЧАСЫ РАБОТЫ',hoursPlaceholder:'Скоро уточним',hoursNote:'Будем рады вас видеть.',socialPlaceholder:'Скоро появимся в соцсетях',footerQuote:'Маленькая пауза. Большая разница.',footerMade:'С теплом из Хомутова',mobilePrompt:'Чего-нибудь вкусного?',cartEyebrow:'ВАШ НЕБОЛЬШОЙ ВЫБОР',cartTitle:'Корзина',emptyCart:'Пока здесь пусто.<br>Это легко исправить.',orderType:'Как вы хотите получить заказ?',pickup:'Самовывоз',delivery:'Доставка',nameLabel:'Ваше имя',namePlaceholder:'Как к вам обращаться?',phoneFormLabel:'Телефон',deliveryAddress:'Адрес доставки',addressPlaceholder:'Улица, дом, город',noteLabel:'Комментарий <small>(необязательно)</small>',notePlaceholder:'Что нам важно знать?',total:'Итого',orderDisclaimer:'Подтвердим заказ по телефону. Онлайн-оплаты пока нет.',sendOrder:'Продолжить оформление',emailMissing:'Перед запуском укажите email кафе для заказов. Пока позвоните нам: +420 733 737 482.',orderSent:'Открылось почтовое приложение с подготовленным заказом. Отправьте письмо оттуда.',itemAdded:'Добавлено в корзину',remove:'Убрать',menuPageKicker:'ЧТО ПОДНИМЕТ ВАМ НАСТРОЕНИЕ СЕГОДНЯ',menuPageTitle:'Хорошие вещи,<br><em>без спешки.</em>',menuPageLead:'От первого утреннего эспрессо до дневного лимонада. Выберите свою маленькую радость.',exploreMenu:'Смотреть меню',catCoffeeNav:'Кофе',catColdNav:'Холодные напитки',catSweetNav:'Что-нибудь сладкое',sampleTag:'ПРИМЕРНЫЕ ЦЕНЫ',coffeeIntro:'Готовим внимательно — именно так, как вам нравится.',flatwhiteDesc:'Двойной эспрессо и шелковистое молоко.',latteDesc:'Нежный кофе с большим количеством молока.',coldIntro:'Освежающие напитки из свежих ингредиентов.',raspberryName:'Малина и розмарин',raspberryDesc:'Малина, лимон и ароматный розмарин.',catSweet:'ЧТО-НИБУДЬ СЛАДКОЕ',sweetIntro:'Небольшое удовольствие к каждой чашке.',cakeName:'Домашний пирог',cakeDesc:'Уточните, что сегодня свежее.',menuDisclaimer:'Позиции, цены, размеры и состав пока примерные. Позвоните, чтобы уточнить актуальное меню.',menuCtaKicker:'УЖЕ ВЫБРАЛИ?',menuCtaTitle:'Отличный выбор.',goToOrder:'Перейти к заказу',addItem:'Добавить в корзину',menuTitleTag:'Меню Café Klid | Кофе и домашние лимонады в Хомутове'
    }
  };

  const productNames = {
    cs:{'lemon-mint':'Citron & máta','raspberry-rosemary':'Malina & rozmarýn',cake:'Domácí koláč'},
    en:{'lemon-mint':'Lemon & mint','raspberry-rosemary':'Raspberry & rosemary',cake:'Homemade cake'},
    ru:{'lemon-mint':'Лимон и мята','raspberry-rosemary':'Малина и розмарин',cake:'Домашний пирог'}
  };
  const productLabel = (id, fallback, lang) => (productNames[lang] && productNames[lang][id]) || fallback;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const t = (key) => (copy[currentLanguage] && copy[currentLanguage][key]) || copy.cs[key] || key;
  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || 'cs';
  if (!copy[currentLanguage]) currentLanguage = 'cs';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); if (!Array.isArray(cart)) cart = []; } catch { cart = []; }

  const dialog = document.querySelector('#cart-dialog');
  const form = document.querySelector('[data-order-form]');
  const message = document.querySelector('[data-form-message]');
  const itemsNode = document.querySelector('[data-cart-items]');
  const emptyNode = document.querySelector('[data-cart-empty]');
  const addressField = document.querySelector('.delivery-address-field');
  const addressInput = addressField && addressField.querySelector('input');

  function applyLanguage(language) {
    currentLanguage = copy[language] ? language : 'cs';
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    document.documentElement.lang = currentLanguage;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = copy[currentLanguage][node.dataset.i18n];
      if (value !== undefined) node.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const value = copy[currentLanguage][node.dataset.i18nPlaceholder];
      if (value !== undefined) node.placeholder = value;
    });
    const descriptions = {
      cs:'Nová kavárna v Chomutově. Výborná káva, domácí limonády a klidná atmosféra. Mánesova 1999.',
      en:'A new café in Chomutov. Great coffee, homemade lemonade and a calm atmosphere. Mánesova 1999.',
      ru:'Новая кавярня в Хомутове. Хороший кофе, домашние лимонады и спокойная атмосфера. Mánesova 1999.'
    };
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.content = descriptions[currentLanguage];
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;    const switcher = document.querySelector('#language-switch');
    if (switcher) switcher.value = currentLanguage;
    const toggle = document.querySelector('.menu-toggle');
    if (toggle) toggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Open navigation' : currentLanguage === 'ru' ? 'Открыть навигацию' : 'Otevřít navigaci');
    document.querySelectorAll('[data-add-item]').forEach((button) => {
      const product = productLabel(button.dataset.id, button.dataset.name, currentLanguage);
      button.setAttribute('aria-label', `${t('addItem')}: ${product}`);
    });
    if (document.body.dataset.page === 'menu') document.title = t('menuTitleTag');
    else document.title = currentLanguage === 'en' ? 'Café Klid Chomutov | Coffee, homemade lemonade and calm' : currentLanguage === 'ru' ? 'Café Klid Хомутов | Кофе, домашний лимонад и спокойная атмосфера' : 'Café Klid Chomutov | Káva, domácí limonády a klidná atmosféra';
    renderCart();
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    if (!itemsNode) return;
    const quantity = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((node) => { node.textContent = quantity; });
    itemsNode.innerHTML = cart.map((item) => {
      const name = productLabel(item.id, item.name, currentLanguage);
      return `<div class="cart-row"><div><h3>${escapeHtml(name)}</h3><div class="cart-row-controls"><button type="button" data-cart-action="minus" data-id="${escapeHtml(item.id)}" aria-label="− ${escapeHtml(name)}">−</button><span>${item.qty} × ${item.price} Kč</span><button type="button" data-cart-action="plus" data-id="${escapeHtml(item.id)}" aria-label="+ ${escapeHtml(name)}">+</button></div></div><span class="cart-row-price">${item.qty * item.price} Kč</span></div>`;
    }).join('');
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalNode = document.querySelector('[data-cart-total]');
    if (totalNode) totalNode.textContent = `${total.toLocaleString(currentLanguage === 'en' ? 'en-GB' : currentLanguage === 'ru' ? 'ru-RU' : 'cs-CZ')} Kč`;
    if (emptyNode) emptyNode.hidden = quantity > 0;
    if (form) form.classList.toggle('has-items', quantity > 0);
  }

  document.querySelector('#language-switch')?.addEventListener('change', (event) => applyLanguage(event.target.value));
  document.querySelectorAll('[data-open-cart]').forEach((button) => button.addEventListener('click', () => {
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
  }));
  document.querySelectorAll('[data-close-cart]').forEach((button) => button.addEventListener('click', () => dialog?.close()));
  document.querySelector('[data-close-cart-link]')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

  document.querySelector('.menu-toggle')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const nav = document.querySelector('#main-nav');
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
  document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    document.querySelector('#main-nav')?.classList.remove('is-open');
  }));

  document.querySelectorAll('[data-add-item]').forEach((button) => button.addEventListener('click', () => {
    const {id, name, price} = button.dataset;
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.qty += 1;
    else cart.push({id, name, price:Number(price), qty:1});
    saveCart();
    button.classList.add('added');
    window.setTimeout(() => button.classList.remove('added'), 450);
    if (message) {
      message.textContent = t('itemAdded');
      window.setTimeout(() => { if (message.textContent === t('itemAdded')) message.textContent = ''; }, 1200);
    }
  }));
  itemsNode?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;
    const item = cart.find((entry) => entry.id === button.dataset.id);
    if (!item) return;
    if (button.dataset.cartAction === 'plus') item.qty += 1;
    else item.qty -= 1;
    cart = cart.filter((entry) => entry.qty > 0);
    saveCart();
  });

  document.querySelectorAll('input[name="fulfillment"]').forEach((input) => input.addEventListener('change', () => {
    const wantsDelivery = document.querySelector('input[name="fulfillment"]:checked')?.value === 'delivery';
    if (addressField) addressField.hidden = !wantsDelivery;
    if (addressInput) addressInput.required = wantsDelivery;
  }));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!cart.length) return;
    if (!form.reportValidity()) return;
    if (!ORDER_EMAIL) {
      message.textContent = t('emailMissing');
      return;
    }
    const data = new FormData(form);
    const fulfillment = data.get('fulfillment') === 'delivery' ? t('delivery') : t('pickup');
    const lines = cart.map((item) => `- ${productLabel(item.id, item.name, currentLanguage)} × ${item.qty}: ${item.price * item.qty} Kč`).join('\n');
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const body = [
      `${currentLanguage === 'cs' ? 'Typ objednávky' : currentLanguage === 'en' ? 'Order type' : 'Тип заказа'}: ${fulfillment}`,
      `${currentLanguage === 'cs' ? 'Jméno' : currentLanguage === 'en' ? 'Name' : 'Имя'}: ${data.get('name')}`,
      `${currentLanguage === 'cs' ? 'Telefon' : currentLanguage === 'en' ? 'Phone' : 'Телефон'}: ${data.get('phone')}`,
      data.get('address') ? `${t('deliveryAddress')}: ${data.get('address')}` : '',
      '', lines, '', `${t('total')}: ${total} Kč`,
      data.get('note') ? `\n${t('noteLabel').replace(/<[^>]*>/g, '')}: ${data.get('note')}` : ''
    ].filter(Boolean).join('\n');
    const subject = currentLanguage === 'cs' ? 'Objednávka – Café Klid' : currentLanguage === 'en' ? 'Order – Café Klid' : 'Заказ – Café Klid';
    window.location.href = `mailto:${encodeURIComponent(ORDER_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    message.textContent = t('orderSent');
  });

  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
  applyLanguage(currentLanguage);
})();

