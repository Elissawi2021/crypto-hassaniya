/* ============================================================
   بيانات الموقع: هذا هو الملف الوحيد الذي تعدّله.

   - ضع الرابط بين علامتي "" بعد كلمة url
   - code هو كود الإحالة، واتركه "" إن لم يوجد
   - ما دام url فارغاً تظهر في الموقع عبارة «الرابط قريباً»
   - لإضافة منصة: انسخ سطراً كاملاً والصقه تحته ثم غيّر بياناته
   - لحذف منصة: احذف سطرها كاملاً
   - لا تحذف علامات " أو الفواصل ,
   - لا تكتب هنا أبداً كلمات الاسترداد أو المفتاح الخاص: الملف عام
   ============================================================ */
window.DATA = {

  /* الأسعار الحية: symbol رمز العملة في Binance، وgecko اسمها في رابط CoinGecko */
  coins: [
    {symbol:"BTC", gecko:"bitcoin", ar:"بيتكوين", en:"Bitcoin"},
    {symbol:"ETH", gecko:"ethereum", ar:"إيثيريوم", en:"Ethereum"},
    {symbol:"BNB", gecko:"binancecoin", ar:"بي إن بي", en:"BNB"},
    {symbol:"SOL", gecko:"solana", ar:"سولانا", en:"Solana"},
    {symbol:"XRP", gecko:"ripple", ar:"ريبل", en:"XRP"},
    {symbol:"TRX", gecko:"tron", ar:"ترون", en:"Tron"},
  ],

  /* ابدأ التعلم */
  learn: [
    {name:"اختبار تحديد المستوى", name_en:"Placement test", url:"https://claude.ai/artifact/2vixrZUzrZspkiwdhNGz2v", code:"", ar:"اعرف مستواك واحصل على شهادة بنجومك", en:"Find your level and get a certificate with your stars (in Arabic)"},
    {name:"دروس الفيديو", name_en:"Video lessons", url:"", code:"", ar:"شروحات قناة كريبتو حسانية", en:"Lessons from the Crypto Hassaniya channel"},
    {name:"كتاب العملات الرقمية", name_en:"The crypto book", url:"", code:"", ar:"من المبتدئ إلى المتقدم، قيد التأليف", en:"From beginner to advanced, being written"},
  ],

  /* المنصات المركزية */
  exchanges: [
    {name:"Binance", url:"", code:"", ar:"منصة تداول مركزية", en:"Centralized exchange"},
    {name:"OKX", url:"", code:"", ar:"منصة تداول مركزية", en:"Centralized exchange"},
    {name:"Bybit", url:"", code:"", ar:"منصة تداول مركزية", en:"Centralized exchange"},
    {name:"Bitget", url:"", code:"", ar:"منصة تداول مركزية", en:"Centralized exchange"},
    {name:"OGX", url:"https://ogx-ex.com", code:"OGX-BRUUQ", ar:"منصة موريتانية لتداول USDT", en:"Mauritanian USDT platform"},
  ],

  /* بطاقات الشحن */
  cards: [
    {name:"KAST", url:"", code:"", ar:"بطاقة Visa تُشحن بالعملات المستقرة مثل USDT وUSDC", en:"Visa card topped up with stablecoins such as USDT and USDC"},
    {name:"Kolo", url:"", code:"", ar:"محفظة وبطاقة Visa افتراضية، تعمل أيضاً داخل تيليغرام", en:"Wallet and virtual Visa card that also works inside Telegram"},
  ],

  /* مواقع مفيدة */
  tools: [
    {name:"CoinMarketCap", url:"https://coinmarketcap.com", code:"", ar:"أسعار العملات وترتيبها حسب القيمة السوقية", en:"Coin prices ranked by market cap"},
    {name:"CoinGecko", url:"https://www.coingecko.com", code:"", ar:"أسعار ومعلومات عن العملات والمنصات", en:"Prices and data on coins and exchanges"},
    {name:"CoinMarketCal", url:"https://coinmarketcal.com", code:"", ar:"تقويم أحداث العملات القادمة: إدراجات وتحديثات وتوزيعات", en:"Calendar of upcoming coin events: listings, upgrades, airdrops"},
    {name:"CryptoRank", url:"https://cryptorank.io", code:"", ar:"جولات التمويل والمستثمرون وفتح العملات", en:"Funding rounds, investors and token unlocks"},
    {name:"TradingView", url:"https://www.tradingview.com", code:"", ar:"الشموع والرسوم البيانية والتحليل الفني", en:"Charts and technical analysis"},
    {name:"CoinGlass", url:"https://www.coinglass.com", code:"", ar:"التصفيات ومعدل التمويل والعقود المفتوحة", en:"Liquidations, funding rates and open interest"},
    {name:"DefiLlama", url:"https://defillama.com", code:"", ar:"السيولة المقفلة في الشبكات وتطبيقات التمويل اللامركزي", en:"Value locked across chains and DeFi apps"},
    {name:"Tokenomist", url:"https://tokenomist.ai", code:"", ar:"مواعيد فتح العملات المقفلة وكمياتها", en:"Token unlock dates and amounts"},
    {name:"Fear & Greed Index", url:"https://alternative.me/crypto/fear-and-greed-index/", code:"", ar:"مؤشر الخوف والطمع في السوق", en:"Market sentiment, from fear to greed"},
  ],

  /* حساباتي */
  social: [
    {ar:"تيك توك", en:"TikTok", handle:"Crypto_El Hassaniya", url:""},
    {ar:"يوتيوب", en:"YouTube", handle:"كريبتو حسانية", url:""},
    {ar:"تيليغرام", en:"Telegram", handle:"كريبتو حسانية", url:""},
    {ar:"فيسبوك", en:"Facebook", handle:"كريبتو حسانية", url:""},
    {ar:"قناة واتساب", en:"WhatsApp channel", handle:"كريبتو حسانية", url:""},
  ],

  /* محافظ الدعم: ضع عنوان الاستقبال فقط */
  wallets: [
    {coin:"USDT", net:"TRC20 (Tron)", address:""},
    {coin:"USDT", net:"BEP20 (BNB Smart Chain)", address:""},
    {coin:"BTC", net:"Bitcoin", address:""},
  ],
};
