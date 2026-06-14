const TRANSLATIONS = {
  ru: {
    nav_catalog: 'Каталог', nav_about: 'О нас', nav_brands: 'Бренды',
    nav_advantages: 'Преимущества', nav_contact: 'Контакты', nav_buy: 'Купить сейчас',
    hero_badge: 'Рынок Ялян · Алматы · N ряд, бутик 47',
    hero_title1: 'Профессиональные электроинструменты', hero_title2: 'для настоящих мастеров',
    hero_sub: 'Мы собрали самые надёжные электроинструменты в одном месте. Большой ассортимент, прямые поставки без посредников, честные цены и быстрая доставка в любой город Казахстана — найдёте всё, что нужно для работы.',
    hero_btn_catalog: 'Смотреть каталог', hero_btn_contact: 'Связаться с нами',
    stat_clients: 'Довольных клиентов', stat_guarantee_title: 'Качество',
    stat_guarantee_sub: 'Проверенные бренды', stat_address: 'Рынок Ялян, N ряд 47',
    form_title: 'Получить консультацию', form_sub: 'Поможем подобрать нужный инструмент',
    form_name: 'Ваше имя', form_phone: 'Номер телефона',
    form_category: 'Категория инструмента', form_btn: 'Получить консультацию →',
    scroll_hint: 'Листайте вниз',
    ticker1: 'Подбираем как для себя', ticker2: 'Выгодные цены', ticker3: 'Доставка по Алматы',
    about_tag: 'Мы', about_title1: 'Наш', about_title2: 'магазин',
    about_title3: 'честно и без лишних слов',
    about_p1: 'InstrumentsKZ — интернет-магазин, где вы можете выбрать и заказать товары по привлекательной цене с возможностью прийти и приобрести выбранный товар лично. Мы работаем ТОЛЬКО с проверенными компаниями и не сомневаемся в качестве предлагаемых товаров.',
    about_p2: 'Мы закупаем товар напрямую без посредников, не арендуем дорогие торговые площади и сводим к минимуму затраты — всё это позволяет предлагать вам лучшие цены. Вам не нужно тратить время на поиск — нужный товар по умеренной цене уже у нас!',
    about_f1: 'Прямые поставки без посредников', about_f2: 'Только проверенные компании',
    about_f3: 'Доставка по всему Казахстану', about_f4: 'Приём заказов 24/7',
    about_btn: 'Узнать больше →',
    catalog_tag: 'Каталог', catalog_title1: 'Популярные', catalog_title2: 'категории',
    catalog_sub: 'Широкий выбор профессионального и бытового электроинструмента',
    cat_drills: 'Дрели и перфораторы', cat_screwdrivers: 'Шуруповёрты',
    cat_grinders: 'Болгарки (УШМ)', cat_saws: 'Пилы и лобзики',
    cat_welding: 'Сварочное оборудование', cat_other: 'Другое',
    cat_accessories: 'Оснастка и аксессуары',
    cat_accessories_sub: 'Свёрла, диски, биты и многое другое', cat_view: 'Смотреть →',
    adv_tag: 'Почему мы', adv_title: 'Преимущества', adv_sub: 'Мы заботимся о каждом клиенте и гарантируем качество',
    adv1_title: 'Подбираем как для себя', adv1_text: 'Не продаём ради продажи. Честно советуем то, что реально подойдёт под ваши задачи и бюджет.',
    adv2_title: 'Выгодные цены', adv2_text: 'Никаких наценок и скрытых платежей. Цена — это цена. Мы работаем честно, потому что дорожим репутацией.',
    adv3_title: 'Доставка по Алматы и КЗ', adv3_text: 'Привезём прямо до двери по Алматы. Отправляем по всему Казахстану — быстро и надёжно.',
    adv4_title: '1000+ клиентов', adv4_text: 'Более тысячи довольных покупателей — лучшее подтверждение нашего качества и честности.',
    adv5_title: 'Живой магазин в Алматы', adv5_text: 'Приходите лично на рынок Ялян, N ряд, бутик 47 — пощупайте инструмент перед покупкой.',
    adv6_title: 'Быстрый ответ', adv6_text: 'Пишите в WhatsApp или Instagram — отвечаем быстро и помогаем с выбором.',
    how_tag: 'Как это работает', how_title1: 'Купить инструмент', how_title2: 'легко',
    step1_title: 'Выберите инструмент', step1_text: 'Просмотрите каталог или напишите нам — поможем подобрать нужную модель',
    step2_title: 'Оформите заказ', step2_text: 'Свяжитесь с нами через Instagram, WhatsApp или форму на сайте',
    step3_title: 'Получите товар', step3_text: 'Доставим курьером или вы можете забрать самовывозом',
    brands_tag: 'Бренды', brands_title1: 'Наши', brands_title2: 'бренды',
    brands_sub: 'Работаем с проверенными производителями — качество подтверждено тысячами клиентов',
    reviews_tag: 'Отзывы', reviews_title1: 'Что говорят', reviews_title2: 'наши клиенты',
    review1_text: '"Заказал перфоратор Nanwei, доставили на следующий день. Упаковка отличная, инструмент оригинал. Буду заказывать ещё!"',
    review2_text: '"Отличный магазин! Помогли с выбором шуруповёрта под мои задачи. Цены адекватные, качество на высоте. Рекомендую всем!"',
    review3_text: '"Покупаю здесь уже третий раз. Всегда оригинал, всегда быстро. Лучший магазин электроинструментов в Казахстане!"',
    contact_tag: 'Контакты', contact_title: 'Готовы помочь<br />с выбором!',
    contact_sub: 'Свяжитесь с нами любым удобным способом — ответим быстро и поможем подобрать нужный инструмент.',
    contact_phone: 'Телефон', contact_addr_title: 'Рынок Ялян, Алматы', contact_addr_sub: 'N ряд, бутик 47',
    contact_form_title: 'Оставить заявку', contact_message: 'Какой инструмент вас интересует?',
    contact_form_btn: 'Отправить заявку →', contact_form_note: 'Перезвоним в течение 30 минут',
    footer_desc: 'Профессиональные электроинструменты с доставкой по Алматы и всему Казахстану. Подбираем как для себя.',
    footer_insta: 'Подписаться в Instagram', footer_company: 'Компания',
    footer_copy: '© 2024 InstrumentsKZ. Все права защищены.',
    toast_msg: 'Заявка отправлена! Перезвоним скоро.'
  },

  kz: {
    nav_catalog: 'Каталог', nav_about: 'Біз туралы', nav_brands: 'Брендтер',
    nav_advantages: 'Артықшылықтар', nav_contact: 'Байланыс', nav_buy: 'Қазір сатып алу',
    hero_badge: 'Ялян базары · Алматы · N қатар, бутик 47',
    hero_title1: 'Қазақстандағы үздік', hero_title2: 'аспаптар дүкені',
    hero_sub: 'Аспап бәрін шешеді. Құрылыста да, шеберханада да сенімді қызмет ететінін таңдауға көмектесеміз. Қазақстан бойынша 1000+ қанағаттанған шебер.',
    hero_btn_catalog: 'Каталогты көру', hero_btn_contact: 'Бізбен байланысу',
    stat_clients: 'Қанағаттанған клиент', stat_guarantee_title: 'Сапа',
    stat_guarantee_sub: 'Тексерілген брендтер', stat_address: 'Ялян базары, N қатар 47',
    form_title: 'Кеңес алу', form_sub: 'Қажетті аспапты таңдауға көмектесеміз',
    form_name: 'Атыңыз', form_phone: 'Телефон нөмірі',
    form_category: 'Аспап санаты', form_btn: 'Кеңес алу →',
    scroll_hint: 'Төмен жылжыңыз',
    ticker1: 'Өзімізге таңдағандай', ticker2: 'Адал бағалар', ticker3: 'Алматыға жеткізу',
    about_tag: 'Біз', about_title1: 'Біздің', about_title2: 'дүкен',
    about_title3: 'адал және артық сөзсіз таңдаймыз',
    about_p1: 'InstrumentsKZ — Алматыдағы Ялян базарындағы электроаспаптар дүкені. Біз сапалы аспаптың бағасын білетіндермен жұмыс жасаймыз: құрылысшылар, шеберлер, іскер адамдар.',
    about_p2: 'Бүкіл Қазақстан бойынша 1000-нан астам қанағаттанған клиент. Біз сатуға емес — өзімізге таңдағандай адал кеңес береміз. Сондықтан бізге қайта оралады.',
    about_f1: 'Өзімізге таңдағандай', about_f2: 'Тек тексерілген тауар',
    about_f3: 'Алматы және ҚЗ бойынша жеткізу', about_f4: '1000+ қанағаттанған клиент',
    about_btn: 'Толығырақ →',
    catalog_tag: 'Каталог', catalog_title1: 'Танымал', catalog_title2: 'санаттар',
    catalog_sub: 'Кәсіби және тұрмыстық электроаспаптардың кең таңдауы',
    cat_drills: 'Бұрғылар мен перфораторлар', cat_screwdrivers: 'Бұрауыштар',
    cat_grinders: 'Бұрыштық диірмендер (УШМ)', cat_saws: 'Аралар мен лобзиктер',
    cat_welding: 'Дәнекерлеу жабдығы', cat_other: 'Басқа',
    cat_accessories: 'Оснастка және аксессуарлар',
    cat_accessories_sub: 'Бұрғылар, дискілер, биттер және т.б.', cat_view: 'Көру →',
    adv_tag: 'Неге біз', adv_title: 'Артықшылықтар', adv_sub: 'Біз әрбір клиентке қамқор боламыз және сапаны кепілдендіреміз',
    adv1_title: 'Өзімізге таңдағандай', adv1_text: 'Сату үшін сатпаймыз. Сіздің міндеттеріңіз бен бюджетіңізге шынымен сәйкес келетінді адал ұсынамыз.',
    adv2_title: 'Адал бағалар', adv2_text: 'Ешқандай үстеме және жасырын төлемдер жоқ. Баға — баға. Беделімізді бағалайтындықтан адал жұмыс жасаймыз.',
    adv3_title: 'Алматы және ҚЗ бойынша жеткізу', adv3_text: 'Алматы бойынша есікке дейін жеткіземіз. Бүкіл Қазақстанға жылдам және сенімді жөнелтеміз.',
    adv4_title: '1000+ клиент', adv4_text: 'Мыңнан астам қанағаттанған сатып алушы — біздің сапамыз бен адалдығымыздың үздік дәлелі.',
    adv5_title: 'Алматыдағы тірі дүкен', adv5_text: 'Ялян базарына, N қатар, бутик 47-ге жеке келіңіз — сатып алмас бұрын аспапты ұстап көріңіз.',
    adv6_title: 'Жылдам жауап', adv6_text: 'WhatsApp немесе Instagram-ға жазыңыз — жылдам жауап беріп, таңдауға көмектесеміз.',
    how_tag: 'Қалай жұмыс істейді', how_title1: 'Аспап сатып алу', how_title2: 'оңай',
    step1_title: 'Аспапты таңдаңыз', step1_text: 'Каталогты қараңыз немесе бізге жазыңыз — қажетті модельді таңдауға көмектесеміз',
    step2_title: 'Тапсырыс беріңіз', step2_text: 'Instagram, WhatsApp немесе сайттағы форма арқылы бізбен байланысыңыз',
    step3_title: 'Тауарды алыңыз', step3_text: 'Курьермен жеткіземіз немесе өзіңіз алып кете аласыз',
    brands_tag: 'Брендтер', brands_title1: 'Біздің', brands_title2: 'брендтер',
    brands_sub: 'Тексерілген өндірушілермен жұмыс жасаймыз — сапаны мыңдаған клиент растайды',
    reviews_tag: 'Пікірлер', reviews_title1: 'Клиенттеріміз', reviews_title2: 'не дейді',
    review1_text: '"Nanwei перфораторын тапсырыс бердім, ертең жеткізді. Буып-түю өте жақсы, аспап түпнұсқа. Тағы тапсырыс беремін!"',
    review2_text: '"Тамаша дүкен! Міндеттеріме сай бұрауыш таңдауға көмектесті. Бағалар қолайлы, сапасы жоғары. Барлығына ұсынамын!"',
    review3_text: '"Мұнда үшінші рет сатып алып жатырмын. Әрдайым түпнұсқа, әрдайым жылдам. Қазақстандағы үздік электроаспаптар дүкені!"',
    contact_tag: 'Байланыс', contact_title: 'Таңдауға көмектесуге<br />дайынбыз!',
    contact_sub: 'Кез келген ыңғайлы тәсілмен бізбен байланысыңыз — жылдам жауап береміз.',
    contact_phone: 'Телефон', contact_addr_title: 'Ялян базары, Алматы', contact_addr_sub: 'N қатар, бутик 47',
    contact_form_title: 'Өтінім қалдыру', contact_message: 'Қандай аспап қызықтырады?',
    contact_form_btn: 'Өтінім жіберу →', contact_form_note: '30 минут ішінде қоңырау шаламыз',
    footer_desc: 'Алматы және бүкіл Қазақстанға жеткізумен кәсіби электроаспаптар. Өзімізге таңдағандай таңдаймыз.',
    footer_insta: 'Instagram-ға жазылу', footer_company: 'Компания',
    footer_copy: '© 2024 InstrumentsKZ. Барлық құқықтар қорғалған.',
    toast_msg: 'Өтінім жіберілді! Жақында қоңырау шаламыз.'
  },

  en: {
    nav_catalog: 'Catalog', nav_about: 'About', nav_brands: 'Brands',
    nav_advantages: 'Why Us', nav_contact: 'Contact', nav_buy: 'Buy Now',
    hero_badge: 'Yalyan Market · Almaty · Row N, boutique 47',
    hero_title1: 'Kazakhstan\'s #1', hero_title2: 'power tool store',
    hero_sub: 'The right tool makes all the difference. We help you choose one that won\'t let you down — on a job site or in a workshop. 1000+ satisfied pros across Kazakhstan.',
    hero_btn_catalog: 'View Catalog', hero_btn_contact: 'Contact Us',
    stat_clients: 'Happy Customers', stat_guarantee_title: 'Quality',
    stat_guarantee_sub: 'Trusted brands', stat_address: 'Yalyan Market, Row N 47',
    form_title: 'Get a Consultation', form_sub: 'We\'ll help you find the right tool',
    form_name: 'Your Name', form_phone: 'Phone Number',
    form_category: 'Tool Category', form_btn: 'Get Consultation →',
    scroll_hint: 'Scroll down',
    ticker1: 'We pick like it\'s for ourselves', ticker2: 'Fair prices', ticker3: 'Delivery in Almaty',
    about_tag: 'We', about_title1: 'Our', about_title2: 'Store',
    about_title3: 'honestly and straight to the point',
    about_p1: 'InstrumentsKZ is a power tools store at Yalyan Market in Almaty. We work with those who know the value of a good tool: builders, craftsmen, professionals.',
    about_p2: 'Over 1000 happy customers across Kazakhstan. We don\'t push products — we give honest advice as if we\'re choosing for ourselves. That\'s why customers come back.',
    about_f1: 'We pick like it\'s for ourselves', about_f2: 'Only verified products',
    about_f3: 'Delivery in Almaty & KZ', about_f4: '1000+ happy customers',
    about_btn: 'Learn More →',
    catalog_tag: 'Catalog', catalog_title1: 'Popular', catalog_title2: 'Categories',
    catalog_sub: 'Wide selection of professional and household power tools',
    cat_drills: 'Drills & Rotary Hammers', cat_screwdrivers: 'Screwdrivers',
    cat_grinders: 'Angle Grinders', cat_saws: 'Saws & Jigsaws',
    cat_welding: 'Welding Equipment', cat_other: 'Other',
    cat_accessories: 'Accessories & Attachments',
    cat_accessories_sub: 'Drill bits, discs, bits and more', cat_view: 'View →',
    adv_tag: 'Why Us', adv_title: 'Advantages of', adv_sub: 'We care about every customer and guarantee quality',
    adv1_title: 'Like choosing for ourselves', adv1_text: 'We don\'t sell for the sake of selling. We give honest advice that truly fits your needs and budget.',
    adv2_title: 'Fair Prices', adv2_text: 'No markups or hidden fees. A price is a price. We work honestly because we value our reputation.',
    adv3_title: 'Delivery in Almaty & KZ', adv3_text: 'We deliver to your door in Almaty. We ship across all of Kazakhstan — fast and reliable.',
    adv4_title: '1000+ Customers', adv4_text: 'Over a thousand happy buyers — the best proof of our quality and honesty.',
    adv5_title: 'Real Store in Almaty', adv5_text: 'Visit us at Yalyan Market, Row N, boutique 47 — feel the tool before you buy.',
    adv6_title: 'Fast Response', adv6_text: 'Message us on WhatsApp or Instagram — we reply quickly and help you choose.',
    how_tag: 'How It Works', how_title1: 'Buying a tool', how_title2: 'is easy',
    step1_title: 'Choose a Tool', step1_text: 'Browse the catalog or message us — we\'ll help you find the right model',
    step2_title: 'Place an Order', step2_text: 'Contact us via Instagram, WhatsApp or the website form',
    step3_title: 'Receive Your Item', step3_text: 'We\'ll deliver by courier or you can pick it up yourself',
    brands_tag: 'Brands', brands_title1: 'Our', brands_title2: 'Brands',
    brands_sub: 'We work with trusted manufacturers — quality confirmed by thousands of customers',
    reviews_tag: 'Reviews', reviews_title1: 'What our', reviews_title2: 'customers say',
    review1_text: '"Ordered a Nanwei rotary hammer, delivered next day. Great packaging, genuine product. Will order again!"',
    review2_text: '"Great store! Helped me choose the right screwdriver for my needs. Fair prices, top quality. Highly recommend!"',
    review3_text: '"Buying here for the third time. Always genuine, always fast. Best power tools store in Kazakhstan!"',
    contact_tag: 'Contact', contact_title: 'Ready to help<br />you choose!',
    contact_sub: 'Contact us any convenient way — we\'ll respond fast and help you find the right tool.',
    contact_phone: 'Phone', contact_addr_title: 'Yalyan Market, Almaty', contact_addr_sub: 'Row N, boutique 47',
    contact_form_title: 'Leave a Request', contact_message: 'What tool are you interested in?',
    contact_form_btn: 'Send Request →', contact_form_note: 'We\'ll call back within 30 minutes',
    footer_desc: 'Professional power tools with delivery across Almaty and all of Kazakhstan. We pick like it\'s for ourselves.',
    footer_insta: 'Follow on Instagram', footer_company: 'Company',
    footer_copy: '© 2024 InstrumentsKZ. All rights reserved.',
    toast_msg: 'Request sent! We\'ll call you back soon.'
  }
};

let currentLang = 'ru';

function applyLang(lang) {
  currentLang = lang;
  const t = TRANSLATIONS[lang];
  if (!t) return;

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Translate text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) {
      el.placeholder = t[key];
    }
  });

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Save to localStorage
  localStorage.setItem('ikz_lang', lang);
}

// Init language switcher buttons
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('ikz_lang') || 'ru';
  applyLang(saved);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(btn.getAttribute('data-lang'));
    });
  });
});
