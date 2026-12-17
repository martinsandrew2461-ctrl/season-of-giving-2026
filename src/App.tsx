import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Gift, Globe2, Heart, ShieldCheck, Sparkles } from 'lucide-react'

const copy = {
  en: {
    eyebrow: 'A season to make a difference',
    title: 'A little joy can make a big difference.',
    intro: 'A celebration of generosity, meaningful opportunities and gifts chosen to bring a little more brightness into the world.',
    explore: 'Discover your opportunities',
    how: 'How it works',
    gifts: 'The gift collection',
    about: 'A season of giving',
    aboutText: 'Season of Giving is being created around one simple idea: generosity should feel thoughtful, welcoming and transparent. We are preparing a carefully managed seasonal campaign, with clear information at every step.',
    steps: ['Explore the published gifts and campaign details.', 'Read the eligibility rules and participation terms before taking part.', 'If selected, follow the verified claim instructions shared through this website.'],
    rules: 'Clear from the beginning',
    rulesText: 'The final campaign rules, eligible locations, entry method, dates and selection process will be published here before participation opens. No payment or personal information should be requested through unofficial messages.',
    winners: 'Winner announcements',
    winnersText: 'When the campaign is live, confirmed announcements will appear here. Personal contact and delivery details will never be published.',
    claim: 'A safe way to claim',
    claimText: 'Only use claim instructions published on this official website. Any shipping arrangements and charges must be explained clearly and verified before you pay a delivery provider.',
    contact: 'Questions? We are here to help.',
    contactText: 'Official contact details will be published before the campaign opens.',
    footer: 'A thoughtful celebration of generosity.',
    preview: 'Campaign preview',
    previewText: 'Gift previews are illustrative placeholders. Final gifts and availability will be confirmed in the official campaign terms.',
  },
  es: {
    eyebrow: 'Una temporada para marcar la diferencia',
    title: 'Un pequeño gesto puede traer una gran alegría.',
    intro: 'Una celebración de generosidad, oportunidades significativas y regalos pensados para iluminar el día.',
    explore: 'Descubre tus oportunidades', how: 'Cómo funciona', gifts: 'Colección de regalos', about: 'Una temporada para compartir',
    aboutText: 'Season of Giving nace de una idea sencilla: la generosidad debe ser cercana, cuidadosa y transparente. Estamos preparando una campaña de temporada con información clara en cada paso.',
    steps: ['Consulta los regalos y los detalles publicados.', 'Lee las normas de elegibilidad y participación antes de participar.', 'Si resultas seleccionado, sigue las instrucciones verificadas de esta web.'],
    rules: 'Claridad desde el principio', rulesText: 'Las normas definitivas, los territorios participantes, el método de participación, las fechas y el proceso de selección se publicarán antes de abrir la campaña. No facilites datos ni pagos mediante mensajes no oficiales.',
    winners: 'Anuncios de ganadores', winnersText: 'Cuando la campaña esté activa, los anuncios confirmados aparecerán aquí. Nunca publicaremos datos personales ni direcciones.',
    claim: 'Una forma segura de reclamar', claimText: 'Utiliza únicamente las instrucciones publicadas en esta web oficial. Los gastos y acuerdos de envío deben explicarse y verificarse antes de pagar.',
    contact: '¿Tienes preguntas? Estamos aquí.', contactText: 'Los datos de contacto oficiales se publicarán antes de abrir la campaña.',
    footer: 'Una celebración de generosidad.', preview: 'Vista previa de la campaña', previewText: 'Las imágenes de regalos son ejemplos ilustrativos. Los regalos definitivos se confirmarán en las condiciones oficiales.',
  },
  fr: {
    eyebrow: 'Une saison pour faire la différence', title: 'Un peu de joie peut tout changer.',
    intro: 'Une célébration de la générosité, des belles opportunités et des cadeaux choisis pour faire plaisir.',
    explore: 'Découvrez vos opportunités', how: 'Comment ça marche', gifts: 'La collection de cadeaux', about: 'Une saison de partage',
    aboutText: 'Season of Giving repose sur une idée simple : la générosité doit être attentionnée, accueillante et transparente. Nous préparons une campagne saisonnière avec des informations claires à chaque étape.',
    steps: ['Découvrez les cadeaux et les détails publiés.', 'Lisez les règles d’éligibilité et de participation avant de participer.', 'En cas de sélection, suivez les instructions de réclamation vérifiées sur ce site.'],
    rules: 'La transparence dès le départ', rulesText: 'Les règles définitives, les pays éligibles, le mode de participation, les dates et le processus de sélection seront publiés avant l’ouverture. Ne transmettez aucun paiement ni renseignement personnel via des messages non officiels.',
    winners: 'Annonce des gagnants', winnersText: 'Lorsque la campagne sera active, les annonces confirmées seront publiées ici. Les coordonnées personnelles ne seront jamais affichées.',
    claim: 'Une réclamation en toute sécurité', claimText: 'Utilisez uniquement les instructions publiées sur ce site officiel. Les frais et modalités d’expédition doivent être expliqués et vérifiés avant tout paiement.',
    contact: 'Une question ? Nous sommes là.', contactText: 'Les coordonnées officielles seront publiées avant le lancement.',
    footer: 'Une célébration attentionnée de la générosité.', preview: 'Aperçu de la campagne', previewText: 'Les cadeaux présentés sont des exemples. La sélection finale sera confirmée dans le règlement officiel.',
  },
  pt: {
    eyebrow: 'Uma temporada para fazer a diferença', title: 'Um pouco de alegria pode fazer muito.',
    intro: 'Uma celebração da generosidade, de oportunidades especiais e de presentes escolhidos para iluminar o dia.',
    explore: 'Descubra as suas oportunidades', how: 'Como funciona', gifts: 'Coleção de presentes', about: 'Uma temporada de partilha',
    aboutText: 'A Season of Giving nasce de uma ideia simples: a generosidade deve ser acolhedora, cuidadosa e transparente. Estamos a preparar uma campanha sazonal com informações claras em cada etapa.',
    steps: ['Explore os presentes e os detalhes publicados.', 'Leia as regras de elegibilidade e participação antes de participar.', 'Se for selecionado, siga as instruções verificadas neste site.'],
    rules: 'Clareza desde o início', rulesText: 'As regras finais, regiões elegíveis, método de participação, datas e processo de seleção serão publicados antes da abertura. Não envie pagamentos nem dados pessoais por mensagens não oficiais.',
    winners: 'Anúncios de vencedores', winnersText: 'Quando a campanha estiver ativa, os anúncios confirmados serão publicados aqui. Os dados pessoais nunca serão divulgados.',
    claim: 'Uma forma segura de reclamar', claimText: 'Utilize apenas as instruções publicadas neste site oficial. Custos e condições de envio devem ser explicados e verificados antes do pagamento.',
    contact: 'Tem perguntas? Estamos aqui.', contactText: 'Os contactos oficiais serão publicados antes da abertura da campanha.',
    footer: 'Uma celebração atenciosa da generosidade.', preview: 'Prévia da campanha', previewText: 'As imagens são exemplos ilustrativos. Os presentes finais serão confirmados nos termos oficiais.',
  },
  de: {
    eyebrow: 'Eine Zeit, um etwas zu bewegen', title: 'Ein wenig Freude kann viel bewirken.',
    intro: 'Eine Feier der Großzügigkeit, besonderer Möglichkeiten und liebevoll ausgewählter Geschenke.',
    explore: 'Möglichkeiten entdecken', how: 'So funktioniert es', gifts: 'Die Geschenkauswahl', about: 'Eine Zeit des Gebens',
    aboutText: 'Season of Giving basiert auf einer einfachen Idee: Großzügigkeit sollte aufmerksam, einladend und transparent sein. Wir bereiten eine saisonale Kampagne mit klaren Informationen für jeden Schritt vor.',
    steps: ['Entdecken Sie die veröffentlichten Geschenke und Kampagnendetails.', 'Lesen Sie vor der Teilnahme die Teilnahmebedingungen.', 'Folgen Sie bei einer Auswahl den geprüften Anweisungen auf dieser Website.'],
    rules: 'Von Anfang an transparent', rulesText: 'Die endgültigen Regeln, Teilnahmegebiete, Teilnahmemethode, Termine und das Auswahlverfahren werden vor Kampagnenstart veröffentlicht. Übermitteln Sie keine Zahlungen oder persönlichen Daten über inoffizielle Nachrichten.',
    winners: 'Bekanntgabe der Gewinner', winnersText: 'Sobald die Kampagne läuft, erscheinen bestätigte Bekanntgaben hier. Persönliche Daten und Adressen werden niemals veröffentlicht.',
    claim: 'Sicherer Erhalt des Gewinns', claimText: 'Nutzen Sie ausschließlich die Anweisungen auf dieser offiziellen Website. Versandkosten und Bedingungen müssen vor einer Zahlung erklärt und geprüft werden.',
    contact: 'Fragen? Wir helfen gern.', contactText: 'Offizielle Kontaktdaten werden vor Kampagnenstart veröffentlicht.',
    footer: 'Eine besondere Feier der Großzügigkeit.', preview: 'Kampagnenvorschau', previewText: 'Die Geschenkabbildungen sind Platzhalter. Die endgültigen Geschenke werden in den offiziellen Bedingungen bestätigt.',
  },
  it: {
    eyebrow: 'Una stagione per fare la differenza', title: 'Un po’ di gioia può fare molto.',
    intro: 'Una celebrazione della generosità, di opportunità speciali e di doni scelti per illuminare la giornata.',
    explore: 'Scopri le opportunità', how: 'Come funziona', gifts: 'La collezione di regali', about: 'Una stagione da condividere',
    aboutText: 'Season of Giving nasce da un’idea semplice: la generosità deve essere attenta, accogliente e trasparente. Stiamo preparando una campagna stagionale con informazioni chiare in ogni fase.',
    steps: ['Scopri i regali e i dettagli pubblicati.', 'Leggi le regole di idoneità e partecipazione prima di partecipare.', 'Se selezionato, segui le istruzioni verificate pubblicate su questo sito.'],
    rules: 'Chiarezza fin dall’inizio', rulesText: 'Le regole definitive, i territori ammessi, il metodo di partecipazione, le date e il processo di selezione saranno pubblicati prima dell’apertura. Non inviare pagamenti o dati personali tramite messaggi non ufficiali.',
    winners: 'Annuncio dei vincitori', winnersText: 'Quando la campagna sarà attiva, gli annunci confermati appariranno qui. I dati personali non saranno mai pubblicati.',
    claim: 'Una procedura sicura', claimText: 'Usa esclusivamente le istruzioni pubblicate su questo sito ufficiale. Costi e modalità di spedizione devono essere spiegati e verificati prima del pagamento.',
    contact: 'Hai domande? Siamo qui.', contactText: 'I contatti ufficiali saranno pubblicati prima dell’apertura della campagna.',
    footer: 'Una celebrazione attenta della generosità.', preview: 'Anteprima della campagna', previewText: 'Le immagini sono segnaposto illustrativi. I regali definitivi saranno confermati nel regolamento ufficiale.',
  },
  ar: {
    eyebrow: 'موسم لصنع فرق', title: 'قليل من الفرح يمكن أن يصنع فرقاً كبيراً.',
    intro: 'احتفاء بالعطاء والفرص المميزة والهدايا المختارة لنشر المزيد من البهجة.',
    explore: 'اكتشف فرصك', how: 'كيف تعمل الحملة', gifts: 'مجموعة الهدايا', about: 'موسم للعطاء',
    aboutText: 'تقوم مبادرة Season of Giving على فكرة بسيطة: يجب أن يكون العطاء مدروساً ومرحباً وشفافاً. نعمل على إعداد حملة موسمية بمعلومات واضحة في كل خطوة.',
    steps: ['استكشف الهدايا وتفاصيل الحملة المنشورة.', 'اقرأ شروط الأهلية والمشاركة قبل الاشتراك.', 'إذا تم اختيارك، فاتبع تعليمات المطالبة الموثقة المنشورة على هذا الموقع.'],
    rules: 'الوضوح منذ البداية', rulesText: 'سيتم نشر القواعد النهائية والمناطق المؤهلة وطريقة المشاركة والتواريخ وآلية الاختيار قبل فتح الحملة. لا ترسل أموالاً أو بيانات شخصية عبر رسائل غير رسمية.',
    winners: 'إعلانات الفائزين', winnersText: 'عند إطلاق الحملة، ستظهر الإعلانات المؤكدة هنا. لن ننشر بيانات الاتصال أو العناوين الشخصية.',
    claim: 'طريقة آمنة لاستلام الجائزة', claimText: 'استخدم فقط التعليمات المنشورة على هذا الموقع الرسمي. يجب توضيح تكاليف الشحن والتحقق منها قبل الدفع.',
    contact: 'هل لديك أسئلة؟ نحن هنا.', contactText: 'سيتم نشر بيانات الاتصال الرسمية قبل فتح الحملة.',
    footer: 'احتفاء مدروس بروح العطاء.', preview: 'معاينة الحملة', previewText: 'صور الهدايا أمثلة توضيحية. سيتم تأكيد الهدايا النهائية في الشروط الرسمية.',
  },
}

const giftCards = [
  { name: 'A moment of wonder', type: 'A special experience', icon: '✦', tone: 'rose' },
  { name: 'Everyday brilliance', type: 'A thoughtful surprise', icon: '◇', tone: 'plum' },
  { name: 'Made for memories', type: 'A little something special', icon: '♡', tone: 'gold' },
  { name: 'A brighter tomorrow', type: 'A gift with purpose', icon: '✧', tone: 'blue' },
]

type Language = keyof typeof copy

export default function App() {
  const [language, setLanguage] = useState<Language>('en')
  const rail = useRef<HTMLDivElement>(null)
  const t = copy[language]

  useEffect(() => {
    const element = rail.current
    if (!element) return
    let frame = 0
    let paused = false
    let last = 0
    const onEnter = () => { paused = true }
    const onLeave = () => { paused = false }
    element.addEventListener('pointerenter', onEnter)
    element.addEventListener('pointerleave', onLeave)
    const tick = (time: number) => {
      if (last && !paused) {
        const max = element.scrollWidth - element.clientWidth
        if (max > 0) {
          element.scrollLeft += Math.min((time - last) * 0.025, 1.2)
          if (element.scrollLeft >= max - 1) element.scrollLeft = 0
        }
      }
      last = time
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointerenter', onEnter)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const moveRail = (direction: number) => {
    rail.current?.scrollBy({ left: direction * 300, behavior: 'smooth' })
  }

  return (
    <main dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="announcement"><Sparkles size={14} /> <span>THE 2026 EDITION</span><span className="announcement-dot">•</span><span>MADE FOR THE JOY OF GIVING</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Season of Giving home"><span className="brand-mark"><Gift size={21} /></span><span>season<span className="brand-light">of</span>giving<small>TWENTY TWENTY SIX</small></span></a>
        <nav className="desktop-nav"><a href="#about">{t.about}</a><a href="#how">{t.how}</a><a href="#gifts">{t.gifts}</a><a href="#winners">{t.winners}</a></nav>
        <label className="language-picker"><Globe2 size={16} /><select value={language} onChange={(e) => setLanguage(e.target.value as Language)} aria-label="Choose language"><option value="en">EN</option><option value="es">ES</option><option value="fr">FR</option><option value="pt">PT</option><option value="de">DE</option><option value="it">IT</option><option value="ar">AR</option></select></label>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span />{t.eyebrow}</div>
          <h1>{t.title.split(' ').slice(0, 3).join(' ')} <em>{t.title.split(' ').slice(3).join(' ')}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <a className="primary-button" href="#gifts">{t.explore}<ArrowUpRight size={17} /></a>
          <div className="hero-note"><ShieldCheck size={15} /><span>Thoughtful. Transparent. Carefully considered.</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative seasonal gift illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="spark spark-one">✦</div><div className="spark spark-two">✧</div><div className="spark spark-three">·</div>
          <div className="gift-scene"><div className="gift-shadow" /><div className="gift-box"><div className="gift-lid" /><div className="gift-ribbon ribbon-v" /><div className="gift-ribbon ribbon-h" /><div className="gift-bow"><i /><i /></div></div><div className="gift-tag">WITH<br />LOVE</div></div>
          <div className="art-caption"><span>01 / 26</span><span>A GIFT OF POSSIBILITY</span></div>
        </div>
        <div className="hero-bottom"><span>01 — GENEROSITY IN MOTION</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>EST. FOR THE SEASON</span></div>
      </section>

      <section className="gift-showcase section-wrap" id="gifts">
        <div className="section-heading"><div><div className="eyebrow"><span />{t.preview}</div><h2>{t.gifts}<em>.</em></h2><p>{t.previewText}</p></div><div className="rail-controls"><button aria-label="Scroll gifts left" onClick={() => moveRail(-1)}><ArrowLeft size={18} /></button><button aria-label="Scroll gifts right" onClick={() => moveRail(1)}><ArrowRight size={18} /></button></div></div>
        <div className="gift-rail" ref={rail}>
          {giftCards.map((gift, index) => <article className={`gift-card gift-${gift.tone}`} key={gift.name}><div className="gift-card-top"><span>GIFT PREVIEW / 0{index + 1}</span><Heart size={17} /></div><div className="gift-illustration"><div className="gift-halo" /><div className="gift-symbol">{gift.icon}</div><div className="gift-rings" /></div><div className="gift-card-bottom"><div><h3>{gift.name}</h3><p>{gift.type}</p></div><span className="card-arrow"><ArrowUpRight size={18} /></span></div></article>)}
        </div>
        <div className="rail-hint"><span /> DRAG OR SCROLL TO EXPLORE <span /></div>
      </section>

      <section className="about-section section-wrap" id="about"><div className="about-art"><div className="about-frame"><div className="about-monogram">S<span>·</span>G</div><div className="about-frame-caption">A SEASON OF KINDNESS</div></div><div className="about-stamp"><Sparkles size={19} /><span>GIVE<br />WITH<br />HEART</span></div></div><div className="about-copy"><div className="eyebrow"><span />THE THOUGHT BEHIND IT</div><h2>{t.about}<em>.</em></h2><p>{t.aboutText}</p><a className="text-link" href="#how">{t.how}<ArrowUpRight size={16} /></a></div></section>

      <section className="how-section section-wrap" id="how"><div className="section-heading"><div><div className="eyebrow"><span />A SIMPLE JOURNEY</div><h2>{t.how}<em>.</em></h2></div><span className="section-index">02 / THE PROCESS</span></div><div className="steps-grid">{t.steps.map((step, i) => <article className="step-card" key={step}><span className="step-number">0{i + 1}</span><div className="step-icon">{i === 0 ? <Gift /> : i === 1 ? <ShieldCheck /> : <Heart />}</div><p>{step}</p><span className="step-line" /></article>)}</div></section>

      <section className="trust-section section-wrap"><div className="trust-copy"><div className="eyebrow"><span />OUR PROMISE</div><h2>{t.rules}<em>.</em></h2><p>{t.rulesText}</p></div><div className="trust-seal"><ShieldCheck size={36} /><span>CLARITY<br />COMES FIRST</span><small>SEASON OF GIVING · 2026</small></div></section>

      <section className="winners-section section-wrap" id="winners"><div className="winner-mark"><Sparkles size={24} /></div><div><div className="eyebrow"><span />SHARING THE JOY</div><h2>{t.winners}<em>.</em></h2><p>{t.winnersText}</p><span className="coming-soon">ANNOUNCEMENTS WILL APPEAR HERE</span></div></section>

      <section className="claim-section section-wrap"><div className="claim-icon"><ShieldCheck size={27} /></div><div><div className="eyebrow"><span />PEACE OF MIND</div><h2>{t.claim}<em>.</em></h2><p>{t.claimText}</p></div><div className="claim-orbit">SAFE<br />&amp;<br />CLEAR</div></section>

      <footer className="site-footer" id="contact"><div className="footer-main"><a className="brand" href="#home"><span className="brand-mark"><Gift size={21} /></span><span>season<span className="brand-light">of</span>giving<small>TWENTY TWENTY SIX</small></span></a><div><h3>{t.contact}</h3><p>{t.contactText}</p></div><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© 2026 SEASON OF GIVING</span><span>{t.footer}</span><span>MADE WITH <Heart size={12} /> AND INTENTION</span></div></footer>
    </main>
  )
}