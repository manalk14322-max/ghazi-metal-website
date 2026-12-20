(function(){
  var toggles=Array.prototype.slice.call(document.querySelectorAll('[data-dropdown-trigger]'));
  var pageKey=document.body.getAttribute('data-page');
  if(pageKey){var active=document.querySelector('[data-nav-key="'+pageKey+'"]');if(active){active.classList.add('nav-active');active.setAttribute('aria-current','page');}}
  var heroSlides=Array.prototype.slice.call(document.querySelectorAll('.hero-backdrop'));
  var reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(heroSlides.length>1&&!reduceMotion){
    var heroSlideIndex=0;
    window.setInterval(function(){
      heroSlides[heroSlideIndex].classList.remove('is-active');
      heroSlideIndex=(heroSlideIndex+1)%heroSlides.length;
      heroSlides[heroSlideIndex].classList.add('is-active');
    },3000);
  }
  function closeMenus(except){
    document.querySelectorAll('.nav-dropdown.is-open').forEach(function(item){
      if(item!==except){item.classList.remove('is-open');var button=item.querySelector('[data-dropdown-trigger]');if(button)button.setAttribute('aria-expanded','false');}
    });
  }
  toggles.forEach(function(button){
    button.addEventListener('click',function(event){
      event.stopPropagation();var parent=button.closest('.nav-dropdown');var open=!parent.classList.contains('is-open');closeMenus(parent);parent.classList.toggle('is-open',open);button.setAttribute('aria-expanded',String(open));
    });
  });
  document.addEventListener('click',function(event){if(!event.target.closest('.nav-dropdown'))closeMenus();});
  document.addEventListener('keydown',function(event){if(event.key==='Escape'){closeMenus();var nav=document.querySelector('.nav-shell');if(nav){nav.classList.remove('menu-open');var toggle=nav.querySelector('.nav-toggle');if(toggle)toggle.setAttribute('aria-expanded','false');}}});
  var menuButton=document.querySelector('.nav-toggle');
  if(menuButton){menuButton.addEventListener('click',function(){var nav=menuButton.closest('.nav-shell');var open=!nav.classList.contains('menu-open');nav.classList.toggle('menu-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');});}
  var form=document.querySelector('[data-quote-form]');
  if(form){var send=form.querySelector('[data-whatsapp-link]');var fields=Array.prototype.slice.call(form.querySelectorAll('[name]'));function update(){updateQuoteLink();}fields.forEach(function(field){field.addEventListener('input',update);field.addEventListener('change',update);});update();}
  var arabicText={
    "Umm Al Quwain, UAE":"أم القيوين، الإمارات العربية المتحدة","Umm Al Quwain, United Arab Emirates":"أم القيوين، الإمارات العربية المتحدة","Licensed industrial company · UAE":"شركة صناعية مرخصة · الإمارات","Home":"الرئيسية","About":"من نحن","About Ghazi":"عن غازي","Company licence":"رخصة الشركة","Products":"المنتجات","Non-ferrous processing":"معالجة المعادن غير الحديدية","Non-ferrous castings":"مسبوكات المعادن غير الحديدية","Metal rolling":"درفلة المعادن","Aluminium smelting":"صهر الألمنيوم","Aluminium extraction":"استخلاص الألمنيوم","View all activities":"عرض جميع الأنشطة","Services":"الخدمات","Licensed activities":"الأنشطة المرخصة","Metal processing":"معالجة المعادن","Metal casting":"صب المعادن","Aluminium operations":"عمليات الألمنيوم","Projects":"المشاريع","Operations gallery":"معرض العمليات","Manufacturing video":"فيديو التصنيع","Processing video":"فيديو المعالجة","Contact":"اتصل بنا","Get a quote":"اطلب عرض سعر","Contact us":"اتصل بنا","Explore our products":"استكشف منتجاتنا","Learn more":"اعرف المزيد","Quality":"الجودة","Innovation":"الابتكار","Partnership":"الشراكة","Building a":"نبني","Stronger":"أقوى","Tomorrow":"غدًا","Together":"معًا","A licensed metal industry in Umm Al Quwain, with activities covering non-ferrous metals and aluminium.":"شركة صناعية مرخصة في أم القيوين، وتشمل أنشطتها المعادن غير الحديدية والألمنيوم.","Licensed industrial":"شركة صناعية مرخصة","Non-ferrous":"المعادن غير الحديدية","metal activities":"أنشطة المعادن","& extraction":"والاستخلاص","Umm Al Quwain,":"أم القيوين،","United Arab Emirates":"الإمارات العربية المتحدة","Industrial licence":"الرخصة الصناعية","Our":"منشأتنا","About us":"من نحن","Metal industry":"صناعة المعادن","in Umm Al Quwain":"في أم القيوين","GHAZI METAL INDUSTRY L.L.C. is a licensed industrial company based in Umm Al Quwain, United Arab Emirates.":"غازي للصناعات المعدنية ذ.م.م شركة صناعية مرخصة مقرها أم القيوين، الإمارات العربية المتحدة.","The company licence lists non-ferrous metal smelting, rolling and extraction, non-ferrous castings, and aluminium smelting and extraction.":"تشمل الرخصة صهر المعادن غير الحديدية ودرفلتها واستخلاصها، ومسبوكات المعادن غير الحديدية، وصهر الألمنيوم واستخلاصه.","Smelting":"الصهر","Non-ferrous metals & aluminium":"المعادن غير الحديدية والألمنيوم","Rolling activity in the licence":"نشاط الدرفلة المدرج في الرخصة","Castings":"المسبوكات","Non-ferrous metal products":"منتجات المعادن غير الحديدية","Extraction":"الاستخلاص","View all licensed activities":"عرض جميع الأنشطة المرخصة","Company at a glance":"نبذة عن الشركة","Licensed":"مرخصة","metal operations":"عمليات معدنية","Commercial registration 14964":"رقم السجل التجاري 14964","Licence issued in 2019":"صدرت الرخصة عام 2019","View licence details":"عرض تفاصيل الرخصة","Factory & operations":"المصنع والعمليات","Industry imagery and the two supplied factory videos.":"صور للقطاع ومقطعا الفيديو المرفقان للمصنع.","Metal manufacturing":"تصنيع المعادن","Rolling operations":"عمليات الدرفلة","Photos are illustrative industry imagery; the linked videos are supplied factory footage.":"الصور توضيحية للقطاع، ومقاطع الفيديو المرفقة مقدمة من العميل.","Licensed industrial activities":"الأنشطة الصناعية المرخصة","Non-ferrous metal smelting, rolling and extraction; non-ferrous castings; and aluminium smelting and extraction.":"صهر المعادن غير الحديدية ودرفلتها واستخلاصها؛ ومسبوكاتها؛ وصهر الألمنيوم واستخلاصه.","Start a conversation":"ابدأ التواصل","Let’s build a stronger tomorrow":"لنبنِ غدًا أقوى","Letâ€™s build a stronger tomorrow":"لنبنِ غدًا أقوى","Get in touch for enquiries, quotations or partnership discussions.":"تواصلوا معنا للاستفسارات أو عروض الأسعار أو فرص الشراكة.","Quick links":"روابط سريعة","Our activities":"أنشطتنا","Contact us":"اتصل بنا","LIC-IND-31864 · CR 14964":"LIC-IND-31864 · السجل التجاري 14964","Industry photos are illustrative. Photo credits:":"صور القطاع للتوضيح. اعتمادات الصور:","About Ghazi Metal Industry | UAE":"عن غازي للصناعات المعدنية | الإمارات","Company profile":"نبذة عن الشركة","Metal industry operations in":"عمليات صناعة المعادن في","Umm Al Quwain.":"أم القيوين.","GHAZI METAL INDUSTRY L.L.C. is registered as an industrial company in the United Arab Emirates. Its industrial licence lists activities involving basic non-ferrous metals and aluminium.":"غازي للصناعات المعدنية ذ.م.م شركة صناعية مسجلة في دولة الإمارات. وتشمل أنشطتها المرخصة المعادن الأساسية غير الحديدية والألمنيوم.","The registered company details are shown here so customers can make a direct enquiry.":"نعرض بيانات الشركة المسجلة لتسهيل تواصل العملاء مباشرة.","Contact Ghazi":"تواصل مع غازي","Company details":"بيانات الشركة","Location:":"الموقع:","Industrial licence: LIC-IND-31864":"الرخصة الصناعية: LIC-IND-31864","Commercial registration: 14964":"السجل التجاري: 14964","Limited Liability Company":"شركة ذات مسؤولية محدودة","See licence information":"اطّلع على بيانات الرخصة","Industrial scope":"النطاق الصناعي","Licensed activities in":"أنشطة مرخصة في","metal and aluminium.":"المعادن والألمنيوم.","The listed scope covers non-ferrous metal smelting, rolling and extraction, non-ferrous castings, and aluminium smelting and extraction.":"يشمل النطاق صهر المعادن غير الحديدية ودرفلتها واستخلاصها ومسبوكاتها، إضافة إلى صهر الألمنيوم واستخلاصه.","Have a material or process question?":"لديك سؤال عن المواد أو العمليات؟","Send material, specification, quantity and delivery location so the company can review whether the enquiry fits its current scope.":"أرسل نوع المادة ومواصفاتها وكميتها وموقع التسليم لتتم مراجعة مدى توافق طلبك مع الأنشطة الحالية.","Make an enquiry":"أرسل استفسارك","One of the metal activities listed in the company’s industrial licence.":"أحد الأنشطة المعدنية المدرجة في الرخصة الصناعية للشركة.","Licensed scope":"نطاق الترخيص","Extraction activity for aluminium.":"نشاط استخلاص الألمنيوم.","The licence lists extraction activity for aluminium. Provide material and project details when making an enquiry.":"تتضمن الرخصة نشاط استخلاص الألمنيوم. يرجى ذكر تفاصيل المادة والمشروع عند الاستفسار.","Please contact the company to confirm current specifications and availability.":"يرجى التواصل مع الشركة للتحقق من المواصفات والتوفر الحاليين.","Ask about this activity":"استفسر عن هذا النشاط","All activities":"جميع الأنشطة","Useful enquiry details":"تفاصيل مفيدة للاستفسار","Material and grade":"المادة والدرجة","Process or product requirement":"متطلبات العملية أو المنتج","Quantity and destination":"الكمية والوجهة","Smelting activity for aluminium.":"نشاط صهر الألمنيوم.","The company licence includes aluminium smelting. Contact Ghazi to confirm whether your material and process requirements fit the current scope.":"تشمل الرخصة صهر الألمنيوم. تواصل مع غازي للتحقق من توافق المادة ومتطلبات المعالجة مع النطاق الحالي.","Rolling activity for basic non-ferrous metals.":"درفلة المعادن الأساسية غير الحديدية.","Metal rolling is included in the registered industrial activity. Send the material details and specifications so the company can review the enquiry.":"الدرفلة مدرجة ضمن النشاط الصناعي المسجل. أرسل تفاصيل المادة ومواصفاتها لمراجعة طلبك.","Casting of non-ferrous metal products.":"صب منتجات المعادن غير الحديدية.","The industrial licence lists casting non-ferrous metal products. Contact the company to discuss the required material, dimensions and quantity.":"تتضمن الرخصة صب منتجات المعادن غير الحديدية. تواصل مع الشركة لمناقشة المادة والأبعاد والكمية المطلوبة.","Processing of basic non-ferrous metals.":"معالجة المعادن الأساسية غير الحديدية.","The industrial licence includes non-ferrous metal processing. Contact Ghazi with the metal type and process you are enquiring about.":"تشمل الرخصة معالجة المعادن غير الحديدية. أرسل نوع المعدن والعملية المطلوبة عند التواصل مع غازي.","Products & Licensed Activities | Ghazi Metal Industry":"المنتجات والأنشطة المرخصة | غازي للصناعات المعدنية","Explore the metal activities listed in the company’s industrial licence.":"استكشف الأنشطة المعدنية المدرجة في الرخصة الصناعية للشركة.","Choose an":"اختر","activity.":"نشاطًا.","These pages describe the registered scope. Contact Ghazi to confirm current specifications and availability.":"توضح هذه الصفحات النطاق المسجل. تواصل مع غازي للتحقق من المواصفات والتوفر الحاليين.","Photos illustrate general industry processes and are not photographs of Ghazi facilities or products.":"توضح الصور عمليات صناعية عامة، وليست صورًا لمنشآت غازي أو منتجاتها.","Factory & Operations":"المصنع والعمليات","Watch the supplied factory videos and browse illustrative metal-industry photos.":"شاهد مقاطع الفيديو المرفقة وتصفح صورًا توضيحية لصناعة المعادن.","Factory videos":"مقاطع فيديو المصنع","in motion.":"قيد التشغيل.","Metal manufacturing video":"فيديو تصنيع المعادن","Open the supplied factory clip.":"شغّل مقطع المصنع المرفق.","Industrial processing video":"فيديو المعالجة الصناعية","Open the supplied processing clip.":"شغّل مقطع المعالجة المرفق.","Metal rolling activity":"نشاط درفلة المعادن","See registered activity details.":"اطّلع على تفاصيل النشاط المسجل.","Photos are illustrative; video files were supplied for this website.":"الصور توضيحية؛ وقد قُدمت ملفات الفيديو لهذا الموقع.","Operations listed in the licence":"العمليات المدرجة في الرخصة","Explore the":"استكشف","registered scope.":"النطاق المسجل.","Ghazi’s industrial licence lists non-ferrous smelting, rolling and extraction, non-ferrous castings, and aluminium smelting and extraction.":"تشمل الرخصة الصناعية لغازي صهر المعادن غير الحديدية ودرفلتها واستخلاصها ومسبوكاتها، وصهر الألمنيوم واستخلاصه.","Need project information?":"هل تحتاج معلومات عن المشروع؟","Contact the company with your material and process requirements.":"تواصل مع الشركة واذكر متطلبات المواد والمعالجة.","Company Licence":"رخصة الشركة","Registered company and industrial licence information.":"معلومات الشركة المسجلة ورخصتها الصناعية.","Industrial licence":"الرخصة الصناعية","Registered in":"مسجلة في","The licence records Ghazi Metal Industry L.L.C. as a limited liability company and lists industrial metal and aluminium activities.":"تسجل الرخصة غازي للصناعات المعدنية ذ.م.م كشركة ذات مسؤولية محدودة، وتشمل أنشطتها صناعة المعادن والألمنيوم.","Ask a question":"اطرح سؤالًا","View activities":"عرض الأنشطة","Structure":"الشكل القانوني","Registration":"التسجيل","Authority":"الجهة المختصة","Department of Economic Development, Umm Al Quwain":"دائرة التنمية الاقتصادية، أم القيوين","Issued":"تاريخ الإصدار","Expires":"تاريخ الانتهاء","Scope of activity":"نطاق النشاط","Non-ferrous metals":"المعادن غير الحديدية","& aluminium.":"والألمنيوم.","Activities listed include smelting, rolling and extraction of basic non-ferrous metals, casting non-ferrous metal products, and aluminium smelting and extraction.":"تشمل الأنشطة صهر المعادن الأساسية غير الحديدية ودرفلتها واستخلاصها، وصب منتجاتها، وصهر الألمنيوم واستخلاصه.","Metal Services":"خدمات المعادن","Processing activities named in the industrial licence.":"أنشطة المعالجة الواردة في الرخصة الصناعية.","What the licence covers":"ما تغطيه الرخصة","Metal operations,":"عمليات المعادن،","step by step.":"خطوة بخطوة.","Review each registered activity and send an enquiry. These pages describe licence scope and do not promise unconfirmed capacity.":"راجع الأنشطة المسجلة وأرسل استفسارك. توضح هذه الصفحات نطاق الترخيص ولا تؤكد طاقة إنتاجية غير موثقة.","Rolling":"الدرفلة","Basic non-ferrous metals and aluminium.":"المعادن الأساسية غير الحديدية والألمنيوم.","Rolling of basic non-ferrous metals.":"درفلة المعادن الأساسية غير الحديدية.","Discuss your requirements":"ناقش متطلباتك","Include material type, specification, quantity and destination in your enquiry.":"اذكر نوع المادة ومواصفاتها وكميتها ووجهتها في استفسارك.","Request a quote":"اطلب عرض سعر","Contact Ghazi Metal Industry | UAE":"تواصل مع غازي للصناعات المعدنية | الإمارات","Send a direct enquiry about a material, process or quotation.":"أرسل استفسارًا مباشرًا عن مادة أو عملية أو عرض سعر.","Contact details":"بيانات التواصل","Start a":"ابدأ","conversation.":"التواصل.","Share your requirements and the company can respond directly.":"شارك متطلباتك لتتمكن الشركة من الرد عليك مباشرة.","Location":"الموقع","Phone / WhatsApp":"الهاتف / واتساب","Phone":"الهاتف","Email":"البريد الإلكتروني","Licence":"الرخصة","Request a quotation":"اطلب عرض سعر","Fill in what you know, then continue to WhatsApp to send the enquiry.":"أدخل المعلومات المتاحة، ثم تابع إلى واتساب لإرسال الاستفسار.","Your name":"اسمك","Company":"الشركة","Interested in":"النشاط المطلوب","Select an activity":"اختر نشاطًا","Non-ferrous metal processing":"معالجة المعادن غير الحديدية","Details and quantity":"التفاصيل والكمية","Continue to WhatsApp":"تابع إلى واتساب","Your enquiry opens in WhatsApp; nothing is sent until you press send there.":"سيفتح استفسارك في واتساب، ولن يُرسل حتى تضغط على زر الإرسال هناك.","Industrial Metal Processing Video | Ghazi Metal Industry":"فيديو معالجة المعادن الصناعية | غازي للصناعات المعدنية","Industrial metal processing":"معالجة المعادن الصناعية","Watch the supplied industrial metal processing clip.":"شاهد مقطع معالجة المعادن الصناعية المرفق.","Your browser does not support HTML video.":"متصفحك لا يدعم تشغيل فيديو HTML.","Video supplied for the Ghazi Metal Industry website.":"مقطع فيديو مقدم لموقع غازي للصناعات المعدنية.","Back to projects":"العودة إلى المشاريع","Metal Manufacturing Video | Ghazi Metal Industry":"فيديو تصنيع المعادن | غازي للصناعات المعدنية","Our":"منشأتنا","Enquiries":"الاستفسارات","Quotation":"عرض السعر","Factory":"المصنع","Operations":"العمليات","Photo credits:":"اعتمادات الصور:","Arabic":"العربية","English":"English"
  };
  Object.assign(arabicText,{
    "A licensed industrial company in Umm Al Quwain, United Arab Emirates.":"شركة صناعية مرخصة في أم القيوين، الإمارات العربية المتحدة.",
    "Location: Umm Al Quwain, UAE":"الموقع: أم القيوين، الإمارات العربية المتحدة",
    "Industrial licence LIC-IND-31864":"الرخصة الصناعية LIC-IND-31864",
    "Processing activity for basic non-ferrous metals.":"نشاط معالجة المعادن الأساسية غير الحديدية.",
    "Watch the supplied metal manufacturing factory clip.":"شاهد مقطع مصنع تصنيع المعادن المرفق.",
    "Non-ferrous metal and aluminium extraction.":"استخلاص المعادن غير الحديدية والألمنيوم.",
    "⌖ Umm Al Quwain, UAE":"⌖ أم القيوين، الإمارات العربية المتحدة",
    "✉ ghazimetalindustry@gmail.com":"✉ ghazimetalindustry@gmail.com",
    "© 2026 GHAZI METAL INDUSTRY L.L.C.":"© 2026 غازي للصناعات المعدنية ذ.م.م",
    "29 September 2019":"29 سبتمبر 2019",
    "28 September 2027":"28 سبتمبر 2027",
    "company":"شركة",
    "together":"معًا",
    "Factory &":"المصنع و",
    "Metal":"المعادن",
    "Ask about this activity →":"استفسر عن هذا النشاط ←",
    "Back to projects →":"العودة إلى المشاريع ←",
    "Contact Ghazi →":"تواصل مع غازي ←",
    "See licence information →":"اطّلع على معلومات الرخصة ←",
    "Make an enquiry →":"أرسل استفسارك ←",
    "Continue to WhatsApp →":"تابع إلى واتساب ←",
    "Contact us →":"تواصل معنا ←",
    "Ask a question →":"اطرح سؤالًا ←",
    "Explore activities →":"استكشف الأنشطة ←",
    "Request a quote →":"اطلب عرض سعر ←",
    "Umm Al Quwain, United Arab Emirates ↗":"أم القيوين، الإمارات العربية المتحدة ↗"
  });
  var originalText=new WeakMap();
  var originalPlaceholders=new WeakMap();
  var currentLanguage='en';
  var originalTitle=document.title;
  var arabicTitles={
    'About Ghazi Metal Industry L.L.C. | UAE':'عن غازي للصناعات المعدنية | الإمارات',
    'Aluminium Extraction | Ghazi Metal Industry':'استخلاص الألمنيوم | غازي للصناعات المعدنية',
    'Aluminium Smelting | Ghazi Metal Industry':'صهر الألمنيوم | غازي للصناعات المعدنية',
    'Contact Ghazi Metal Industry | Umm Al Quwain':'تواصل مع غازي للصناعات المعدنية | الإمارات',
    'Ghazi Metal Industry L.L.C. | Metal Operations UAE':'غازي للصناعات المعدنية | عمليات المعادن غير الحديدية',
    'Industrial Metal Processing Video | Ghazi Metal Industry':'فيديو معالجة المعادن الصناعية | غازي للصناعات المعدنية',
    'Metal Manufacturing Video | Ghazi Metal Industry':'فيديو تصنيع المعادن | غازي للصناعات المعدنية',
    'Metal Rolling | Ghazi Metal Industry':'درفلة المعادن | غازي للصناعات المعدنية',
    'Non-Ferrous Castings | Ghazi Metal Industry':'مسبوكات المعادن غير الحديدية | غازي للصناعات المعدنية',
    'Non-Ferrous Metal Processing | Ghazi Metal Industry':'معالجة المعادن غير الحديدية | غازي للصناعات المعدنية',
    'Licensed Products and Activities | Ghazi Metal Industry':'المنتجات والأنشطة المرخصة | غازي للصناعات المعدنية',
    'Factory Videos and Operations | Ghazi Metal Industry':'المصنع والعمليات | غازي للصناعات المعدنية',
    'Company Licence | Ghazi Metal Industry UAE':'رخصة الشركة | غازي للصناعات المعدنية',
    'Licensed Metal Activities | Ghazi Metal Industry':'خدمات المعادن | غازي للصناعات المعدنية'
  };
  function applyLanguage(language){
    currentLanguage=language==='ar'?'ar':'en';
    document.documentElement.lang=currentLanguage;
    document.documentElement.dir=currentLanguage==='ar'?'rtl':'ltr';
    document.body.classList.toggle('arabic-language',currentLanguage==='ar');
    window.ghaziLanguage=currentLanguage;
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    var node;
    while((node=walker.nextNode())){
      if(!originalText.has(node))originalText.set(node,node.nodeValue);
      var source=originalText.get(node);
      if(currentLanguage==='en'){node.nodeValue=source;continue;}
      var key=source.trim();
      if(Object.prototype.hasOwnProperty.call(arabicText,key)){
        var leading=(source.match(/^\s*/)||[''])[0];
        var trailing=(source.match(/\s*$/)||[''])[0];
        var translated=arabicText[key];
        if(key==='Our'){
          var heading=node.parentElement&&node.parentElement.closest('h1,h2,h3,h4');
          var headingText=heading?heading.textContent.replace(/\s+/g,' ').trim():'';
          var headingTranslations={'Our Products':'منتجاتنا','Our Services':'خدماتنا','Our Projects':'مشاريعنا','Our Activities':'أنشطتنا','Our Quality':'جودتنا'};
          if(headingTranslations[headingText])translated=headingTranslations[headingText];
        }
        node.nodeValue=leading+translated+trailing;
      }
    }
    var placeholderTranslations={Name:'الاسم',Company:'اسم الشركة','+971':'+971','name@company.com':'name@company.com','Material, specification, quantity and delivery location':'المادة والمواصفات والكمية وموقع التسليم'};
    document.querySelectorAll('[placeholder]').forEach(function(field){
      if(!originalPlaceholders.has(field))originalPlaceholders.set(field,field.getAttribute('placeholder'));
      var source=originalPlaceholders.get(field);
      field.setAttribute('placeholder',currentLanguage==='ar'?(placeholderTranslations[source]||source):source);
    });
    document.title=currentLanguage==='ar'?(arabicTitles[originalTitle]||arabicText[originalTitle]||originalTitle):originalTitle;
    document.querySelectorAll('[data-language-current]').forEach(function(item){item.textContent=currentLanguage.toUpperCase();});
    var languageTrigger=document.querySelector('[data-language-trigger]');
    if(languageTrigger)languageTrigger.setAttribute('aria-label',currentLanguage==='ar'?'اختر اللغة':'Choose language');
    document.querySelectorAll('.social-placeholder').forEach(function(item){
      var name=(item.getAttribute('data-profile-url')||'').replace(/^./,function(letter){return letter.toUpperCase();});
      var label=currentLanguage==='ar'?'رابط حساب '+name+' سيضاف لاحقًا':name+' profile link to be added';
      item.setAttribute('aria-label',label);item.setAttribute('title',label);
    });
    document.querySelectorAll('[data-set-language]').forEach(function(item){item.setAttribute('aria-pressed',String(item.getAttribute('data-set-language')===currentLanguage));});
    try{localStorage.setItem('ghazi-language',currentLanguage);}catch(error){}
    updateQuoteLink();
  }
  function updateQuoteLink(){
    var send=document.querySelector('[data-whatsapp-link]');
    var form=document.querySelector('[data-quote-form]');
    if(!send||!form)return;
    var labels={name:'الاسم',company:'الشركة',phone:'الهاتف',activity:'النشاط',details:'التفاصيل والكمية'};
    var rows=Array.prototype.slice.call(form.querySelectorAll('[name]')).map(function(field){return (currentLanguage==='ar'?(labels[field.name]||field.name):field.name)+': '+field.value.trim();}).filter(function(row){return row.split(': ').slice(1).join(': ').length>0;});
    var message=(currentLanguage==='ar'?'مرحبًا غازي للصناعات المعدنية، أود طلب عرض سعر.':'Hello Ghazi Metal Industry, I would like to request a quotation.')+(rows.length?'\n'+rows.join('\n'):'');
    send.href='https://wa.me/971588524411?text='+encodeURIComponent(message);
  }
  var languageTrigger=document.querySelector('[data-language-trigger]');
  var languageMenu=document.querySelector('.language-menu');
  if(languageTrigger&&languageMenu){
    languageTrigger.addEventListener('click',function(event){event.stopPropagation();var open=languageTrigger.getAttribute('aria-expanded')!=='true';languageTrigger.setAttribute('aria-expanded',String(open));languageMenu.hidden=!open;});
    languageMenu.querySelectorAll('[data-set-language]').forEach(function(button){button.addEventListener('click',function(){applyLanguage(button.getAttribute('data-set-language'));languageMenu.hidden=true;languageTrigger.setAttribute('aria-expanded','false');});});
    document.addEventListener('click',function(event){if(!event.target.closest('.language-picker')){languageMenu.hidden=true;languageTrigger.setAttribute('aria-expanded','false');}});
  }
  var initialLanguage='en';
  try{initialLanguage=localStorage.getItem('ghazi-language')||'en';}catch(error){}
  applyLanguage(initialLanguage);
})();
