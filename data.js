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
    {name:"اختبار تحديد المستوى", name_en:"Placement test", url:"https://crypto.kiffaa.com/exam.html", code:"", ar:"اعرف مستواك واحصل على شهادة بنجومك", en:"Find your level and get a certificate with your stars and a place in the ranking (in Arabic)"},
    {name:"دروس الفيديو", name_en:"Video lessons", url:"", code:"", ar:"شروحات قناة كريبتو حسانية", en:"Lessons from the Crypto Hassaniya channel"},
    {name:"كتاب العملات الرقمية", name_en:"The crypto book", url:"", code:"", ar:"من المبتدئ إلى المتقدم، قيد التأليف", en:"From beginner to advanced, being written"},
  ],

  /* المنصات المركزية */
  exchanges: [
    {name:"Binance", url:"https://www.binance.com/register?ref=215619406", code:"215619406", ar:"من أكبر منصات تداول العملات الرقمية في العالم. فيها الشراء والبيع الفوري وسوق P2P للتعامل المباشر بين الأشخاص.", en:"One of the world's largest crypto exchanges, with spot trading and a P2P market for dealing directly with other people."},
    {name:"OKX", url:"https://okx.com/join/34624197", code:"34624197", ar:"منصة تداول عالمية تجمع بين التداول الفوري والعقود ومحفظة Web3 لاستعمال التطبيقات اللامركزية.", en:"A global exchange that combines spot and futures trading with a Web3 wallet for decentralized apps."},
    {name:"Bybit", url:"https://www.bybit.com/invite?ref=WQLBJN&medium=referral&utm_campaign=evergreen", code:"WQLBJN", ar:"منصة تداول عالمية اشتهرت بالعقود الآجلة، وفيها أيضاً التداول الفوري وP2P.", en:"A global exchange best known for futures, with spot and P2P trading too."},
    {name:"Bitget", url:"https://share.bitget.com/u/9D39TR0J", code:"RUWAELMJ", ar:"منصة تداول عالمية اشتهرت بنسخ الصفقات، أي تقليد صفقات متداولين آخرين تلقائياً.", en:"A global exchange best known for copy trading: automatically following other traders' positions."},
    {name:"OGX", url:"https://ogx-ex.com", code:"OGX-BRUUQ", ar:"منصة موريتانية لتداول USDT", en:"Mauritanian USDT platform"},
  ],

  /* بطاقات الشحن */
  cards: [
    {name:"KAST", url:"https://app.kast.xyz/referral/FAFS3A95", code:"FAFS3A95", ar:"تطبيق فيه رصيد بالدولار وبطاقة Visa. تودع عملات مستقرة مثل USDT وUSDC ثم تدفع بها في المتاجر وعلى الإنترنت، ويتطلب توثيق الهوية.", en:"An app with a dollar balance and a Visa card. Deposit stablecoins such as USDT and USDC, then pay in shops and online. Identity verification is required."},
    {name:"Kolo", url:"https://get.kolo.xyz/p587222", code:"p587222", ar:"محفظة عملات رقمية مع بطاقة Visa افتراضية، تعمل كتطبيق وداخل تيليغرام. تشحنها بالعملات الرقمية وتدفع بها حيث تُقبل Visa.", en:"A crypto wallet with a virtual Visa card, available as an app and inside Telegram. Top it up with crypto and pay where Visa is accepted."},
  ],

  /* مواقع مفيدة */
  tools: [
    {name:"CoinMarketCap", url:"https://coinmarketcap.com", code:"", ar:"أشهر موقع لمتابعة أسعار العملات. يرتبها حسب القيمة السوقية، ويعرض لكل عملة حجم تداولها والمنصات التي تُباع فيها وروابطها الرسمية.", en:"The best-known price tracker. It ranks coins by market cap and shows each coin's volume, the exchanges that list it and its official links."},
    {name:"CoinGecko", url:"https://www.coingecko.com", code:"", ar:"موقع مستقل لأسعار العملات ومعلوماتها، ويغطي عدداً كبيراً من العملات الصغيرة. منه تأتي بيانات البحث في هذا الموقع.", en:"An independent source of coin prices and information that covers many small coins. The coin search on this site uses its data."},
    {name:"CoinMarketCal", url:"https://coinmarketcal.com", code:"", ar:"تقويم للأحداث القادمة لكل عملة: الإدراج في المنصات والتحديثات والتوزيعات وفتح العملات. يفيدك لتعرف ما قد يحرك السعر قبل حدوثه.", en:"A calendar of upcoming events for each coin: listings, upgrades, airdrops and unlocks. Use it to see what may move a price before it happens."},
    {name:"CryptoRank", url:"https://cryptorank.io", code:"", ar:"موقع لدراسة المشاريع: من استثمر فيها، وكم جمعت من التمويل، ومتى تُفتح عملاتها، مع الأسعار وأخبار السوق.", en:"A site for researching projects: who invested, how much they raised and when tokens unlock, plus prices and market news."},
    {name:"TradingView", url:"https://www.tradingview.com", code:"", ar:"أشهر موقع للرسوم البيانية. تتابع عليه الشموع وترسم خطوط الدعم والمقاومة وتستعمل المؤشرات الفنية، للعملات والأسهم والذهب.", en:"The best-known charting site. Follow candles, draw support and resistance and use indicators for crypto, stocks and gold."},
    {name:"CoinGlass", url:"https://www.coinglass.com", code:"", ar:"موقع لبيانات العقود الآجلة: التصفيات وخرائطها ومعدل التمويل والعقود المفتوحة. يبين لك أين يتركز المتداولون بالرافعة.", en:"Futures data: liquidations and heatmaps, funding rates and open interest. It shows where leveraged traders are concentrated."},
    {name:"DefiLlama", url:"https://defillama.com", code:"", ar:"موقع مجاني يقيس الأموال المودعة في الشبكات وتطبيقات التمويل اللامركزي، مع الرسوم والإيرادات والعملات المستقرة.", en:"A free site that measures the money deposited in chains and DeFi apps, along with fees, revenue and stablecoins."},
    {name:"Tokenomist", url:"https://tokenomist.ai", code:"", ar:"موقع متخصص في مواعيد فتح العملات المقفلة. يبين كم عملة ستدخل السوق ومتى ولمن تذهب، لأن الفتح الكبير قد يضغط على السعر.", en:"A site dedicated to token unlocks. It shows how many tokens will enter the market, when and to whom, since a big unlock can weigh on the price."},
    {name:"Chainspect", url:"https://chainspect.app", code:"", ar:"موقع يقارن الشبكات نفسها، مثل سولانا وإيثيريوم وترون: كم معاملة تنفذ في الثانية فعلياً، وكم يستغرق تأكيدها، مع رسومها ومدى لامركزيتها.", en:"Compares the blockchains themselves, such as Solana, Ethereum and Tron: real transactions per second, confirmation time, fees and decentralization."},
    {name:"DropsTab", url:"https://dropstab.com", code:"", ar:"موقع يجمع أسعار العملات مع مواعيد فتح العملات المقفلة وجولات التمويل والمستثمرين في كل مشروع. يفيدك لدراسة المشروع قبل الشراء.", en:"Combines coin prices with token unlock dates, funding rounds and the investors behind each project. Useful for research before you buy."},
    {name:"DeBank", url:"https://debank.com", code:"", ar:"موقع لمتابعة المحافظ اللامركزية على إيثيريوم والشبكات المتوافقة معه. ألصق عنوان أي محفظة لترى عملاتها ومعاملاتها، دون ربط محفظتك. لا تكتب فيه عبارتك السرية أبداً.", en:"Tracks decentralized wallets on Ethereum and compatible networks. Paste any wallet address to see its coins and transactions without connecting your own. Never type your recovery phrase there."},
    {name:"Fear & Greed Index", url:"https://alternative.me/crypto/fear-and-greed-index/", code:"", ar:"مؤشر من 0 إلى 100 يقيس شعور السوق. الرقم المنخفض يعني خوفاً والمرتفع يعني طمعاً. يصف الحالة ولا يتوقع السعر.", en:"A 0 to 100 score of market mood: low means fear, high means greed. It describes the mood and does not predict prices."},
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

/* مواقع أضيفت بعد أن حفظ المؤسس محتواه من اللوحة: تُضاف مرة واحدة إلى المحتوى المحفوظ.
   بعد أول حفظ من اللوحة يصبح v = 2 فيبقى ما حذفه المؤسس محذوفاً. */
window.addNew = c => {
  if (!c || c.v >= 2 || !Array.isArray(c.tools)) return c;
  for (const n of ["Chainspect", "DropsTab", "DeBank"]) {
    const x = window.DATA.tools.find(t => t.name === n);
    if (x && !c.tools.some(t => String(t?.name).toLowerCase() === n.toLowerCase() || String(t?.url).includes(new URL(x.url).hostname))) c.tools.push({...x});
  }
  c.v = 2;
  return c;
};
