/* AutoBot — Spanish / English.
 *
 * English is the source text and lives in the HTML. When the visitor's language is
 * Spanish, this script swaps each English string for its Spanish one as the page
 * loads (and as scripts change text later). Nothing else on a page needs to know.
 *
 *   Language is chosen by:  ?lang=es|en  →  the visitor's saved choice  →  browser language  →  English
 *   Add or change a translation:  edit ES below (key = the exact English text).
 *   A whole sentence with links or bold inside:  give the element data-i18n="id" and add the id to ES_HTML.
 *   Text with numbers or dates in it:  add a rule to RULES.
 *   Leave something untranslated (client quotes):  it is skipped inside <blockquote> or [data-no-i18n].
 *   Check nothing was missed:  node tools/check_i18n.js
 */
(function () {
  'use strict';

  var ES = {
    /* ── shared ── */
    'Client results': 'Resultados de clientes',
    'Client Results →': 'Resultados de clientes →',
    'Plans': 'Planes',
    'Client login': 'Acceso clientes',
    'Apply for a call': 'Aplica para una llamada',
    'Apply for a call →': 'Aplica para una llamada →',
    'Apply →': 'Aplicar →',
    'Menu': 'Menú',
    'Close': 'Cerrar',
    'Notes': 'Notas',

    /* ── home: audit rewrite (Dec 2026) ── */
    'Your capital, on a': 'Tu capital, con una',
    'trend-following strategy,': 'estrategia que sigue la tendencia,',
    'in your own account.': 'en tu propia cuenta.',
    'Below is an example of one trade moving through its four steps.': 'Abajo, un ejemplo de una operación pasando por sus cuatro pasos.',
    "Manuel Avila's account": 'La cuenta de Manuel Avila',
    'Invested': 'Invertido',
    'Value Dec 2026': 'Valor dic 2026',
    'Below its 180-day high': 'Bajo su máximo de 180 días',
    'AutoBot dashboard, December 1, 2026': 'Panel de AutoBot, 1 de diciembre de 2026',
    'The same account on Bybit, November 30, 2026': 'La misma cuenta en Bybit, 30 de noviembre de 2026',
    "Manuel Avila's AutoBot dashboard on December 1, 2026": 'Panel de AutoBot de Manuel Avila al 1 de diciembre de 2026',
    'The same account on Bybit on November 30, 2026: total assets 329,125.47 USD': 'La misma cuenta en Bybit el 30 de noviembre de 2026: activos totales 329,125.47 USD',
    'Capital you plan to put to work *': 'Capital que piensas poner a trabajar *',
    'Under $25,000': 'Menos de $25,000',
    '$25,000 to $100,000': '$25,000 a $100,000',
    '$100,000 to $500,000': '$100,000 a $500,000',
    'Over $500,000': 'Más de $500,000',
    'Can it stay invested for a year? *': '¿Puede quedarse invertido un año? *',
    'Yes, a year or more': 'Sí, un año o más',
    'Less than a year': 'Menos de un año',
    'Investing experience *': 'Experiencia invirtiendo *',
    'New to crypto': 'Nuevo en cripto',
    'I hold crypto': 'Tengo cripto',
    'I trade actively': 'Opero activamente',
    'Who is AutoBot for?': '¿Para quién es AutoBot?',
    'Investors who can leave their capital working for at least a year. The strategy follows trends, and trends take time; some months are down. We go over the right amount for your situation on the call.':
      'Inversionistas que pueden dejar su capital trabajando al menos un año. La estrategia sigue tendencias, y las tendencias toman tiempo; algunos meses son negativos. En la llamada revisamos el monto adecuado para tu caso.',
    'What does it do when the market rises, and when it falls?': '¿Qué hace cuando el mercado sube y cuando baja?',
    'It follows the trend in both directions: it buys when the market is trending up and sells short when it is trending down. It builds a position in parts, takes profit in parts, and cuts back when the trend changes.':
      'Sigue la tendencia en las dos direcciones: compra cuando el mercado va al alza y vende en corto cuando va a la baja. Arma la posición por partes, toma ganancias por partes y reduce si la tendencia cambia.',
    'A trend-following crypto strategy that runs in your own exchange account, 24/7. Fully automated, and it never touches your funds.':
      'Una estrategia de cripto que sigue la tendencia y opera en tu propia cuenta del exchange, 24/7. Totalmente automatizada, y nunca toca tus fondos.',
    'A trend-following crypto strategy that runs in your own exchange account. Fully automated, and it never touches your funds.':
      'Una estrategia de cripto que sigue la tendencia y opera en tu propia cuenta del exchange. Totalmente automatizada, y nunca toca tus fondos.',

    'We review your application': 'Revisamos tu aplicación',
    'A 20-minute call with our team': 'Una llamada de 20 minutos con nuestro equipo',
    'Setup in your own exchange account': 'Configuración en tu propia cuenta del exchange',

    /* ── client quotes (translated from English) ── */
    "“I was skeptical at first. Watching it trade while I'm at work, sleeping, traveling… I can't imagine trading any other way.”":
      '“Al principio era escéptico. Verlo operar mientras trabajo, duermo o viajo… no me imagino operando de otra forma.”',
    '“Bot hitting TON, MORPHO and a few others in the past few days… It is so good.”':
      '“El bot acertando en TON, MORPHO y algunas otras en los últimos días… Es buenísimo.”',
    '“I love this product. I got in at a great time and as a long-term investor with no futures trading knowledge, this was the best option for me.”':
      '“Me encanta este producto. Entré en un gran momento y, como inversionista de largo plazo sin conocimiento de futuros, esta fue la mejor opción para mí.”',

    /* ── page titles and descriptions ── */
    'AutoBot — Automated Crypto Trading Bot in Your Own Account': 'AutoBot — Bot de trading automático de cripto en tu propia cuenta',
    'Plans and Pricing — AutoBot Crypto Trading Bot': 'Planes y precios — AutoBot, bot de trading de cripto',
    'Client Results — AutoBot Automated Crypto Trading': 'Resultados de clientes — AutoBot, trading automático de cripto',
    'A trend-following crypto trading bot that runs 24/7 in your own Bybit, Hyperliquid or Binance account. Your funds never leave your exchange. One flat annual fee.':
      'Un bot de trading de cripto que sigue la tendencia y opera 24/7 en tu propia cuenta de Bybit, Hyperliquid o Binance. Tus fondos nunca salen de tu exchange. Una sola tarifa anual.',
    'AutoBot – Sign In': 'AutoBot – Iniciar sesión',
    'AutoBot runs our proven crypto trading strategy automatically, 24/7, directly inside your own Bybit or Hyperliquid account, or Binance on AutoBot Pro. Your funds never leave your exchange. Real client results, no profit-sharing — just one flat annual fee.':
      'AutoBot ejecuta nuestra estrategia probada de trading de cripto de forma automática, 24/7, directamente en tu propia cuenta de Bybit o Hyperliquid, o de Binance con AutoBot Pro. Tus fondos nunca salen de tu exchange. Resultados reales de clientes, sin reparto de ganancias: solo una tarifa anual fija.',
    'A proven strategy, running while you sleep. Fully automated crypto trading that never touches your funds — connects directly to your own exchange account, 24/7.':
      'Una estrategia probada que opera mientras duermes. Trading de cripto totalmente automatizado que nunca toca tus fondos: se conecta directamente a tu propia cuenta de exchange, 24/7.',
    'A proven strategy, running while you sleep. Fully automated crypto trading that never touches your funds.':
      'Una estrategia probada que opera mientras duermes. Trading de cripto totalmente automatizado que nunca toca tus fondos.',
    'AutoBot and AutoBot Pro: two plans, one engine. Both trade 24/7 inside your own exchange account; Pro adds Binance, built-in AI and faster orders. Compare what each plan watches, how it sizes trades, and what it costs.':
      'AutoBot y AutoBot Pro: dos planes, un solo motor. Ambos operan 24/7 dentro de tu propia cuenta de exchange; Pro suma Binance, IA integrada y órdenes más rápidas. Compara qué analiza cada plan, cómo define el tamaño de las operaciones y cuánto cuesta.',
    'Two plans, one engine. Compare AutoBot and AutoBot Pro.': 'Dos planes, un solo motor. Compara AutoBot y AutoBot Pro.',

    /* ── home: hero ── */
    'A proven strategy,': 'Una estrategia probada,',
    'running': 'que opera',
    'while': 'mientras',
    'you sleep.': 'duermes.',

    /* ── home: how it works panels ── */
    'How AutoBot works.': 'Cómo funciona AutoBot.',
    'It watches the market, and when it sees a setup it takes one trade through four steps. Follow one below.': 'Vigila el mercado y, cuando ve una oportunidad, lleva una operación por cuatro pasos. Sigue una aquí abajo.',
    'One trade, start to finish': 'Una operación, de principio a fin',
    'Live prices from the exchange.': 'Precios en vivo del exchange.',
    'Spots chart setups as they form.': 'Detecta patrones en el gráfico al formarse.',
    'Social Sentiment': 'Sentimiento social',
    'What traders are talking about.': 'De qué están hablando los traders.',
    'Headlines that can move the market.': 'Titulares que pueden mover el mercado.',
    'Strategy': 'Estrategia',
    'Turns a signal into a trade plan.': 'Convierte una señal en un plan de operación.',
    'Signal': 'Señal',
    'Decision': 'Decisión',
    'Order': 'Orden',
    'Risk Check': 'Control de riesgo',
    'Your rules. No exceptions.': 'Tus reglas. Sin excepciones.',
    'Set': 'Fijado',
    'Within cap': 'Dentro del tope',
    'Within limit': 'Dentro del límite',
    'Armed': 'Activado',
    'Approved': 'Aprobada',
    'Checking': 'Revisando',
    'Waiting': 'En espera',
    'Sending': 'Enviando',
    'Sends the order in milliseconds.': 'Envía la orden en milisegundos.',
    'Under 50ms. Under 10ms on Pro.': 'Menos de 50 ms. Menos de 10 ms en Pro.',
    'Filled in your own account.': 'Ejecutada en tu propia cuenta.',
    'Filled': 'Ejecutada',
    'Your funds never leave your exchange account.': 'Tus fondos nunca salen de tu cuenta del exchange.',
    'Mentions surging': 'Menciones al alza',
    'Bullish headlines': 'Titulares alcistas',
    'From': 'Origen',
    'Market Feed': 'Mercado',
    'Live': 'En vivo',
    'Strategy Engine': 'Estrategia',
    'Active': 'Activo',
    'Risk Engine': 'Riesgo',
    'Enforced': 'Aplicado',
    'Max size': 'Tamaño máx.',
    'Capped': 'Limitado',
    '8% limit': 'Límite 8%',
    'Enabled': 'Activado',
    'Executor': 'Ejecutor',
    'Dispatching': 'Enviando',
    'Your Exchange': 'Tu exchange',
    'Connected': 'Conectado',
    'Market Scanner': 'Escáner de mercado',
    'Scanning': 'Escaneando',
    'Breakout ▲': 'Ruptura ▲',
    'Squeeze forming': 'Squeeze en curso',
    'New high': 'Nuevo máximo',
    'Trend flip': 'Giro de tendencia',
    'Social Scanner': 'Escáner social',
    'News Sentiment': 'Noticias',
    'Bullish': 'Alcista',
    'Bearish': 'Bajista',
    'Illustrative': 'Ilustrativo',

    /* ── home: three steps ── */
    'Three steps': 'Tres pasos',
    'Choose your plan': 'Elige tu plan',
    'Connect your exchange': 'Conecta tu exchange',
    'Create or use your Bybit or Hyperliquid account (or Binance on Pro) and link it with API keys. Your funds stay in your own exchange account — they never leave it.':
      'Crea o usa tu cuenta de Bybit o Hyperliquid (o Binance con Pro) y conéctala con claves API. Tus fondos se quedan en tu propia cuenta del exchange: nunca salen de ahí.',
    'Set your risk tolerance': 'Define tu tolerancia al riesgo',
    "Choose anywhere between 50% and 100% risk tolerance, and you're live. No further setup needed.":
      'Elige una tolerancia al riesgo entre 50% y 100%, y listo: ya estás operando. No hay nada más que configurar.',
    'Sign up on Bybit →': 'Regístrate en Bybit →',
    'Sign up on Hyperliquid →': 'Regístrate en Hyperliquid →',

    /* ── home: calculator ── */
    'Live preview': 'Vista previa',
    'Projected': 'Proyectado',
    'Not sure what amount to begin with?': '¿No sabes con cuánto empezar?',
    'Try our compounding calculator to see what your capital could grow into over time.':
      'Prueba nuestra calculadora de interés compuesto y mira en cuánto podría convertirse tu capital con el tiempo.',
    'Try the calculator →': 'Prueba la calculadora →',
    'Compound return calculator': 'Calculadora de retorno compuesto',
    'Starting capital ($)': 'Capital inicial ($)',
    'Duration (months)': 'Duración (meses)',
    'Projected value': 'Valor proyectado',
    'Total return': 'Retorno total',

    /* ── home: contact form ── */
    'Apply to': 'Aplica para',
    'run AutoBot.': 'operar con AutoBot.',
    'Our team will reach out within 24 hours.': 'Nuestro equipo te contactará en menos de 24 horas.',
    'First name *': 'Nombre *',
    'Last name *': 'Apellido *',
    'Email address *': 'Correo electrónico *',
    'Phone number *': 'Teléfono *',
    'John': 'Juan',
    'Smith': 'Pérez',
    'john@example.com': 'juan@ejemplo.com',
    'Which exchange do you use?': '¿Qué exchange usas?',
    'Select one': 'Selecciona uno',
    'More than one': 'Más de uno',
    'Neither — just getting started': 'Ninguno — apenas estoy empezando',
    'or': 'o',
    '📅 Book a 20-min call directly': '📅 Agenda una llamada de 20 min',
    'Sending…': 'Enviando…',
    "✓ Sent — we'll be in touch soon": '✓ Enviado — te contactaremos pronto',
    'Something went wrong and your details were not sent. Please try again, or email us at autobottradingai@gmail.com.':
      'Algo salió mal y tus datos no se enviaron. Inténtalo de nuevo o escríbenos a autobottradingai@gmail.com.',

    /* ── home: FAQ ── */
    'Common': 'Preguntas',
    'questions.': 'frecuentes.',
    'Is my capital safe? What if the bot makes a bad trade?': '¿Mi capital está seguro? ¿Y si el bot hace una mala operación?',
    "AutoBot runs a rules-based strategy built and managed by our team — it doesn't improvise. You choose your risk level, and stop-losses, position size limits and drawdown limits are enforced automatically on every trade. The bot cannot access or withdraw your funds — it only places orders. Your capital stays on your exchange at all times.":
      'AutoBot ejecuta una estrategia basada en reglas, creada y gestionada por nuestro equipo: no improvisa. Tú eliges tu nivel de riesgo, y los stop-loss, los límites de tamaño de posición y los límites de drawdown se aplican automáticamente en cada operación. El bot no puede acceder a tus fondos ni retirarlos: solo coloca órdenes. Tu capital permanece en tu exchange en todo momento.',
    'What is the minimum capital required?': '¿Cuál es el capital mínimo requerido?',
    "There's no hard minimum set by AutoBot. In practice, most clients start with $5,000–$10,000 to allow meaningful position sizing. Our team will help you understand what makes sense for your situation on the onboarding call.":
      'AutoBot no exige un mínimo fijo. En la práctica, la mayoría de los clientes empieza con $5,000–$10,000 para que el tamaño de las posiciones tenga sentido. Nuestro equipo te ayudará a entender qué te conviene según tu situación en la llamada de bienvenida.',
    'Can I pause or stop it at any time?': '¿Puedo pausarlo o detenerlo en cualquier momento?',
    'Yes. You can pause, adjust, or stop at any time from your dashboard. You can also revoke API keys directly from your exchange — which instantly disconnects AutoBot from your account.':
      'Sí. Puedes pausar, ajustar o detener en cualquier momento desde tu panel. También puedes revocar las claves API directamente en tu exchange, lo que desconecta AutoBot de tu cuenta al instante.',
    'Do I need any technical knowledge?': '¿Necesito conocimientos técnicos?',
    'None. Our team handles the full setup on your onboarding call. No code, no configuration files, no technical background needed.':
      'Ninguno. Nuestro equipo se encarga de toda la configuración en tu llamada de bienvenida. Sin código, sin archivos de configuración y sin experiencia técnica.',

    /* ── home: footer ── */
    'Calculator →': 'Calculadora →',
    'Risk disclosure: Trading crypto derivatives involves substantial risk of loss and is not suitable for everyone. You can lose some or all of the capital in your account. Past performance, including client results shown on this site, does not guarantee future results. AutoBot is software that places orders in your own exchange account; it is not investment, tax or legal advice. Availability of exchanges and products depends on where you live.':
      'Aviso de riesgo: Operar derivados de cripto implica un riesgo sustancial de pérdida y no es adecuado para todas las personas. Puedes perder parte o la totalidad del capital de tu cuenta. El rendimiento pasado, incluidos los resultados de clientes que se muestran en este sitio, no garantiza resultados futuros. AutoBot es un software que coloca órdenes en tu propia cuenta de exchange; no es asesoría de inversión, fiscal ni legal. La disponibilidad de exchanges y productos depende de dónde vivas.',

    /* ── plans ── */
    'Two plans.': 'Dos planes.',
    'One engine.': 'Un solo motor.',
    'Built-in AI that adjusts': 'IA integrada que se ajusta',
    'to the market, all the time': 'al mercado, todo el tiempo',
    'Always analyzing': 'Siempre analizando',
    'Signal types': 'Tipos de señal',
    'Signal to order': 'De señal a orden',
    'Price, sentiment, news and on-chain signals flow into the built-in AI in AutoBot Pro.':
      'Las señales de precio, sentimiento, noticias y on-chain alimentan la IA integrada de AutoBot Pro.',
    'Price': 'Precio',
    'Sentiment': 'Sentimiento',
    'News': 'Noticias',
    'Side by side': 'Lado a lado',
    'Built-in AI': 'IA integrada',
    'Not included': 'No incluida',
    'Analyzes the market and adjusts continuously': 'Analiza el mercado y se ajusta continuamente',
    'Where it trades': 'Dónde opera',
    'Your Bybit or Hyperliquid account': 'Tu cuenta de Bybit o Hyperliquid',
    'Your Bybit, Hyperliquid or Binance account': 'Tu cuenta de Bybit, Hyperliquid o Binance',
    'Order speed': 'Velocidad de orden',
    'Under 50ms': 'Menos de 50 ms',
    'Under 10ms': 'Menos de 10 ms',
    'What it watches': 'Qué analiza',
    'Price and trend': 'Precio y tendencia',
    'Price and trend, social sentiment, news, on-chain flows': 'Precio y tendencia, sentimiento social, noticias, flujos on-chain',
    'Position size': 'Tamaño de posición',
    'The same on every trade': 'El mismo en cada operación',
    'Larger when signals agree, smaller when they don’t': 'Mayor cuando las señales coinciden, menor cuando no',
    'How it adapts': 'Cómo se adapta',
    'Our team reviews it periodically': 'Nuestro equipo lo revisa periódicamente',
    'Adjusts automatically as signals change': 'Se ajusta automáticamente cuando cambian las señales',
    'Support': 'Soporte',
    'Standard': 'Estándar',
    'Priority': 'Prioritario',
    'Who holds your money': 'Quién tiene tu dinero',
    'You. Funds never leave your exchange': 'Tú. Los fondos nunca salen de tu exchange',
    'Hours': 'Horario',
    'Your risk level': 'Tu nivel de riesgo',
    'You choose, 50% to 100%': 'Tú eliges, de 50% a 100%',
    '$5,000 per year': '$5,000 al año',
    '$10,000 per year': '$10,000 al año',
    'What each plan watches': 'Qué analiza cada plan',
    'Both plans': 'Ambos planes',
    'Chart patterns and momentum across every pair.': 'Patrones de gráfico y momentum en todos los pares.',
    'Social sentiment': 'Sentimiento social',
    'What traders and crypto voices are saying, as it happens.': 'Lo que dicen los traders y las voces del mundo cripto, en tiempo real.',
    'News and macro': 'Noticias y macro',
    'Headlines and events that can move the market quickly.': 'Titulares y eventos que pueden mover el mercado rápidamente.',
    'On-chain flows': 'Flujos on-chain',
    'Where large wallets are moving money on the blockchain.': 'Hacia dónde mueven dinero las grandes wallets en la blockchain.',
    '/ year': '/ año',
    'Trades 24/7 in your own exchange account': 'Opera 24/7 en tu propia cuenta de exchange',
    'Follows price and trend signals': 'Sigue señales de precio y tendencia',
    'Same position size on every trade': 'Mismo tamaño de posición en cada operación',
    'Built-in risk controls': 'Controles de riesgo integrados',
    'Client dashboard and monthly statements': 'Panel de cliente y estados de cuenta mensuales',
    'Standard support': 'Soporte estándar',
    'Start with AutoBot': 'Empieza con AutoBot',
    'Everything in AutoBot': 'Todo lo de AutoBot',
    'Built-in AI that analyzes the market around the clock': 'IA integrada que analiza el mercado a toda hora',
    'Also trades on Binance': 'También opera en Binance',
    'Faster orders, under 10ms': 'Órdenes más rápidas, menos de 10 ms',
    'Also reads social sentiment, news and on-chain flows': 'También lee sentimiento social, noticias y flujos on-chain',
    'Sizes up when signals agree, down when they don’t': 'Aumenta el tamaño cuando las señales coinciden y lo reduce cuando no',
    'Adjusts as conditions change, not on a review cycle': 'Se ajusta cuando cambian las condiciones, no en ciclos de revisión',
    'Priority support': 'Soporte prioritario',
    'Start with AutoBot Pro': 'Empieza con AutoBot Pro',
    'Risk controls include stop-losses, position size limits and a drawdown limit, applied automatically on every trade. They reduce risk but cannot prevent losses.':
      'Los controles de riesgo incluyen stop-loss, límites de tamaño de posición y un límite de drawdown, aplicados automáticamente en cada operación. Reducen el riesgo, pero no pueden evitar pérdidas.',
    'Additional signals inform position size and timing. Using more signals does not guarantee better or faster returns.':
      'Las señales adicionales orientan el tamaño de la posición y el momento de entrada. Usar más señales no garantiza retornos mejores ni más rápidos.',
    'AutoBot connects with an exchange API key that can place trades but cannot withdraw or transfer funds. You can revoke it at any time from your exchange.':
      'AutoBot se conecta con una clave API del exchange que puede colocar operaciones, pero no puede retirar ni transferir fondos. Puedes revocarla en cualquier momento desde tu exchange.',
    'Typical time from a signal to the order being sent to the exchange. Fill times depend on the exchange and market conditions.':
      'Tiempo típico desde la señal hasta que la orden se envía al exchange. Los tiempos de ejecución dependen del exchange y de las condiciones del mercado.',
    'The AI informs analysis, position size and timing within the risk limits you set. It does not guarantee returns and can be wrong.':
      'La IA orienta el análisis, el tamaño de la posición y el momento de entrada dentro de los límites de riesgo que tú defines. No garantiza retornos y puede equivocarse.',
    'Prices are per year and exclude exchange fees. Trading crypto involves substantial risk of loss. Past performance, including client results on this site, does not guarantee future results. AutoBot is not investment advice.':
      'Los precios son por año y no incluyen las comisiones del exchange. Operar cripto implica un riesgo sustancial de pérdida. El rendimiento pasado, incluidos los resultados de clientes en este sitio, no garantiza resultados futuros. AutoBot no es asesoría de inversión.',
    'Not sure which': '¿No sabes cuál',
    'fits you?': 'es para ti?',
    'See client results': 'Ver resultados de clientes',

    /* ── client results ── */
    'See how traders are': 'Mira cómo los traders',
    'growing with AutoBot.': 'crecen con AutoBot.',
    'All accounts combined': 'Todas las cuentas combinadas',
    'Invested': 'Invertido',
    'Combined gain': 'Ganancia combinada',
    'Average time': 'Tiempo promedio',
    'Every account': 'Todas las cuentas',
    'Filter by exchange': 'Filtrar por exchange',
    'All': 'Todas',
    'Sort accounts': 'Ordenar cuentas',
    'Gain': 'Ganancia',
    'Account size': 'Tamaño de cuenta',
    'Time running': 'Tiempo activo',
    'Client': 'Cliente',
    'Growth': 'Crecimiento',
    'View dashboard': 'Ver panel',
    'Owner’s account': 'Cuenta del dueño',
    'Owner': 'Dueño',
    'One account': 'Una cuenta',
    'Client account': 'Cuenta de cliente',
    'Net gain': 'Ganancia neta',
    'Past performance does not guarantee future results.': 'El rendimiento pasado no garantiza resultados futuros.',
    'High-capital account.': 'Cuenta de alto capital.',
    'Gain is the current account value plus any withdrawals, compared with the total amount invested, including any money added later.':
      'La ganancia es el valor actual de la cuenta más los retiros, comparado con el total invertido, incluido cualquier dinero agregado después.',
    'Past performance does not guarantee future results. Trading crypto involves substantial risk of loss. AutoBot is not investment advice.':
      'El rendimiento pasado no garantiza resultados futuros. Operar cripto implica un riesgo sustancial de pérdida. AutoBot no es asesoría de inversión.',
    'Results vary by account. The largest drawdown shown on an individual account (owner’s) is 11.2% from peak.':
      'Los resultados varían según la cuenta. La mayor caída en una cuenta individual (la del dueño) es de 11.2% desde su punto más alto.',
    'Largest drop from peak: 11.2%. Current drop from peak: 9.9%.': 'Mayor caída desde el máximo: 11.2%. Caída actual desde el máximo: 9.9%.',
    'Results vary with market conditions, capital, plan and the risk level each client chooses. Past performance does not guarantee future results.':
      'Los resultados varían según las condiciones del mercado, el capital, el plan y el nivel de riesgo que elige cada cliente. El rendimiento pasado no garantiza resultados futuros.',
    'Trading crypto involves substantial risk of loss. AutoBot is not investment advice.':
      'Operar cripto implica un riesgo sustancial de pérdida. AutoBot no es asesoría de inversión.',
    'Ready to see': '¿Listo para ver',
    'your own results?': 'tus propios resultados?',
    'See plans': 'Ver planes',

    /* ── client login ── */
    'Client Portal': 'Portal de clientes',
    'Welcome back': 'Bienvenido de nuevo',
    'Sign in to access your trading dashboard.': 'Inicia sesión para entrar a tu panel de trading.',
    'Email address': 'Correo electrónico',
    'you@example.com': 'tu@ejemplo.com',
    'Password': 'Contraseña',
    'Forgot password?': '¿Olvidaste tu contraseña?',
    'Access Dashboard →': 'Entrar al panel →',
    'Need access?': '¿Necesitas acceso?',
    'Get started': 'Empieza aquí',
    'Verification': 'Verificación',
    'Check your email': 'Revisa tu correo',
    'Enter the 6-digit code to continue.': 'Ingresa el código de 6 dígitos para continuar.',
    'Verification code': 'Código de verificación',
    'Verify →': 'Verificar →',
    '← Back to sign in': '← Volver a iniciar sesión',
    'Account Recovery': 'Recuperar cuenta',
    'Reset password': 'Restablecer contraseña',
    "Enter your email and we'll send a 6-digit code.": 'Ingresa tu correo y te enviaremos un código de 6 dígitos.',
    'Send Code →': 'Enviar código →',
    '6-digit code': 'Código de 6 dígitos',
    'New password': 'Nueva contraseña',
    'Min. 8 characters': 'Mín. 8 caracteres',
    'Update Password →': 'Actualizar contraseña →',
    'Please enter your email and password.': 'Ingresa tu correo y tu contraseña.',
    'Still connecting — please wait and try again.': 'Aún estamos conectando. Espera un momento e inténtalo de nuevo.',
    'Signing in…': 'Iniciando sesión…',
    'Authenticator code': 'Código del autenticador',
    'Enter the 6-digit code from your authenticator app.': 'Ingresa el código de 6 dígitos de tu app de autenticación.',
    'Incorrect email or password.': 'Correo o contraseña incorrectos.',
    'No account found with that email.': 'No encontramos una cuenta con ese correo.',
    'Incorrect password. Try again or reset it.': 'Contraseña incorrecta. Inténtalo de nuevo o restablécela.',
    'Use "Forgot password?" to set up a password.': 'Usa "¿Olvidaste tu contraseña?" para crear una contraseña.',
    'Enter the 6-digit code.': 'Ingresa el código de 6 dígitos.',
    'Invalid code.': 'Código inválido.',
    'Please enter your email.': 'Ingresa tu correo.',
    'Password must be at least 8 characters.': 'La contraseña debe tener al menos 8 caracteres.',
    'Invalid code or password.': 'Código o contraseña inválidos.'
  };

  /* Whole elements (text with links or bold inside), matched by data-i18n="id". */
  var ES_HTML = {
    'hero-sub': 'AutoBot se conecta a <strong>Bybit</strong> y <strong>Hyperliquid</strong> (y a <strong>Binance</strong> con Pro) mediante una API segura y ejecuta nuestra estrategia de trading en tu cuenta de forma automática: cada minuto de cada día, sin que tengas que hacer nada.',
    'step-plan': 'Elige <a href="plans.html" style="color:inherit">AutoBot o AutoBot Pro</a>. La estrategia ya está creada y la gestionamos nosotros: tú solo eliges qué versión la ejecuta.',
    'signup-text': '<b>¿Aún no tienes cuenta en un exchange?</b> Regístrate abajo con nuestro enlace de referido: es gratis y toma solo un par de minutos.',
    'calc-disclaimer': 'Basado en una tasa mensual fija e ilustrativa, no en un resultado real de trading. Los retornos reales varían, se componen de forma irregular y nunca están garantizados. Mira los <a href="results.html">resultados reales y verificados de clientes →</a>'
  };

  var MONTH = { Jan: 'ene', Feb: 'feb', Mar: 'mar', Apr: 'abr', May: 'may', Jun: 'jun', Jul: 'jul', Aug: 'ago', Sep: 'sep', Oct: 'oct', Nov: 'nov', Dec: 'dic' };
  var MONTH_LONG = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
  var NUM = { one: 'una', two: 'dos', three: 'tres', four: 'cuatro', five: 'cinco', six: 'seis', seven: 'siete', eight: 'ocho', nine: 'nueve', ten: 'diez', eleven: 'once', twelve: 'doce' };
  var MON = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
  function my(m, y) { return MONTH[m] + ' ' + y; }
  function months(n) { return n + (String(n) === '1' ? ' mes' : ' meses'); }
  function exch(s) { return s.replace(' and ', ' y '); }
  function num(w) { return NUM[w] || w; }
  var OWNER_NOTE = /^Manuel Avila runs his own money with AutoBot\. Started with (\$[\d,]+) in (\w{3}) (\d{4}) and added (\$[\d,]+) after (\d+) months; the gain is measured on the full (\$[\d,]+) invested\.$/;

  /* Text that carries numbers, names or dates. First match wins. */
  var RULES = [
    [new RegExp('^' + MON + ' (\\d{4})$'), function (m) { return my(m[1], m[2]); }],
    [new RegExp('^Value ' + MON + ' (\\d{4})$'), function (m) { return 'Valor ' + my(m[1], m[2]); }],
    [new RegExp('^' + MON + ' (\\d{4}) value$'), function (m) { return 'Valor ' + my(m[1], m[2]); }],
    [/^(\d+) months$/, function (m) { return months(m[1]); }],
    [new RegExp('^(\\d+) months on (.+?), running since ' + MON + ' (\\d{4})\\.(?: (.+))?$'), function (m) {
      var out = months(m[1]) + ' en ' + exch(m[2]) + ', activo desde ' + my(m[3], m[4]) + '.';
      return m[5] ? out + ' ' + translate(m[5]) : out;
    }],
    [OWNER_NOTE, function (m) {
      return 'Manuel Avila opera su propio dinero con AutoBot. Empezó con ' + m[1] + ' en ' + my(m[2], m[3]) + ' y agregó ' + m[4] + ' después de ' + months(m[5]) + '; la ganancia se mide sobre el total de ' + m[6] + ' invertidos.';
    }],
    [new RegExp('^(.+), ' + MON + ' (\\d{4}) to ' + MON + ' (\\d{4}), (\\d+) months(?:\\. (\\$[\\d,]+) to start, (\\$[\\d,]+) added after (\\d+) months)?(?:\\. (Withdrew .+))?$'), function (m) {
      var out = exch(m[1]) + ', de ' + my(m[2], m[3]) + ' a ' + my(m[4], m[5]) + ', ' + months(m[6]);
      if (m[7]) out += '. ' + m[7] + ' al inicio, ' + m[8] + ' agregados después de ' + months(m[9]);
      return m[10] ? out + '. ' + translate(m[10]) : out;
    }],
    [new RegExp('^Withdrew (\\$[\\d,]+) in ' + MON + ' (\\d{4})(; the gain counts it\\.)?$'), function (m) {
      return 'Retiró ' + m[1] + ' en ' + my(m[2], m[3]) + (m[4] ? '; la ganancia lo incluye.' : '');
    }],
    [new RegExp('^Full dashboard from ' + MON + ' (\\d{4})$'), function (m) { return 'Panel completo de ' + my(m[1], m[2]); }],
    [/^(.+) \(owner\)$/, function (m) { return m[1] + ' (dueño)'; }],
    [/^All (\w+) accounts$/, function (m) { return 'Las ' + num(m[1]) + ' cuentas'; }],
    [/^These (\w+) accounts$/, function (m) { return 'Estas ' + num(m[1]) + ' cuentas'; }],
    [/^Figures as of (\w+) (\d{1,2}), (\d{4})\. Gain includes withdrawals\. Past performance does not guarantee future results\. Trading crypto involves substantial risk of loss\. AutoBot is not investment advice\.$/, function (m) {
      return 'Cifras al ' + m[2] + ' de ' + (MONTH_LONG[m[1]] || m[1]) + ' de ' + m[3] + '. La ganancia incluye los retiros. El rendimiento pasado no garantiza resultados futuros. Operar cripto implica un riesgo sustancial de pérdida. AutoBot no es asesoría de inversión. Los testimonios están traducidos del inglés.';
    }],
    [/^Each line shows starting capital to (\w+) (\d{4}) value\. Paths between points are not shown\.$/, function (m) {
      return 'Cada línea muestra del capital inicial al valor de ' + (MONTH_LONG[m[1]] || m[1]) + ' de ' + m[2] + '. No se muestra el recorrido entre los puntos.';
    }],
    [new RegExp("^Each client's account, from starting amount to " + MON + ' (\\d{4}) value$'), function (m) { return 'La cuenta de cada cliente, del monto inicial al valor de ' + my(m[1], m[2]); }],
    [/^(.+): (\$[\d,]+) to (\$[\d,]+), \+[\d.]+%(; .+: \$[\d,]+ to \$[\d,]+, \+[\d.]+%)*\.$/, function (m) { return m[0].replace(/ to \$/g, ' a $'); }],
    [/^(.+), (\$[\d.]+[KM]) to (\$[\d.]+[KM]), plus ([\d.]+) percent\. Show details\.$/, function (m) { return m[1] + ', de ' + m[2] + ' a ' + m[3] + ', más ' + m[4] + ' por ciento. Ver detalles.'; }],
    [/^Quote (\d+): (.+)$/, function (m) { return 'Cita ' + m[1] + ': ' + m[2]; }],
    [/^Note (\d+)$/, function (m) { return 'Nota ' + m[1]; }],
    [/^(.+)'s full AutoBot dashboard$/, function (m) { return 'Panel completo de AutoBot de ' + m[1]; }],
    [new RegExp('^AutoBot client results: what .+ invested, and what their accounts held in ' + MON + ' (\\d{4}), shared with their consent\\.(?: See what fully automated crypto trading actually delivers\\.)?$'), function (m) {
      return 'Resultados de clientes de AutoBot: cuánto invirtieron y cuánto tenían sus cuentas en ' + my(m[1], m[2]) + ', compartido con su consentimiento.';
    }],
    [new RegExp('^What AutoBot clients invested, and what their accounts held in ' + MON + ' (\\d{4})\\. Shared with their consent\\.(?: See what fully automated crypto trading actually delivers\\.)?$'), function (m) {
      return 'Cuánto invirtieron los clientes de AutoBot y cuánto tenían sus cuentas en ' + my(m[1], m[2]) + '. Compartido con su consentimiento.';
    }],
    [/^Enter the 6-digit code sent to (.+)$/, function (m) { return 'Ingresa el código de 6 dígitos enviado a ' + m[1]; }]
  ];

  /* ── language choice ── */
  var KEY = 'ab_lang';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var param = (/[?&]lang=(es|en)\b/.exec(location.search) || [])[1];
  if (param) store(param);
  var lang = param || stored() || (/^es\b/i.test(navigator.language || '') ? 'es' : 'en');
  if (lang !== 'es') lang = 'en';
  document.documentElement.lang = lang;

  /* ── translation ── */
  function translate(text) {
    if (Object.prototype.hasOwnProperty.call(ES, text)) return ES[text];
    for (var i = 0; i < RULES.length; i++) {
      var m = RULES[i][0].exec(text);
      if (m) return RULES[i][1](m);
    }
    return null;
  }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1 };

  function skipped(node) {
    for (var el = node.nodeType === 1 ? node : node.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (SKIP[el.nodeName.toUpperCase()] || el.hasAttribute('data-no-i18n')) return true;
    }
    return false;
  }
  function doText(node) {
    var raw = node.data, key = norm(raw);
    if (!key) return;
    var out = translate(key);
    if (out == null || out === key) return;
    node.data = raw.match(/^\s*/)[0] + out + raw.match(/\s*$/)[0];
  }
  function doAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) { var out = translate(norm(v)); if (out != null && out !== v) el.setAttribute(ATTRS[i], out); }
    }
    if (el.nodeName === 'META' && /description|title/.test(el.getAttribute('name') || el.getAttribute('property') || '')) {
      var c = el.getAttribute('content'), t = c && translate(norm(c));
      if (t != null && t !== c) el.setAttribute('content', t);
    }
  }
  function complete(el) { return document.readyState !== 'loading' || !!el.nextSibling; }
  function doElement(el) {
    if (skipped(el)) return;
    var id = el.getAttribute('data-i18n');
    if (id) {
      if (ES_HTML[id] && !el.hasAttribute('data-i18n-done') && complete(el)) { el.innerHTML = ES_HTML[id]; el.setAttribute('data-i18n-done', ''); }
      return;
    }
    doAttrs(el);
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) doText(n);
      else if (n.nodeType === 1) doElement(n);
    }
  }
  function doTitle() { var t = document.title && translate(norm(document.title)); if (t && t !== document.title) document.title = t; }
  /* the Spanish page is its own address for search engines: point its canonical at ?lang=es */
  function doCanonical() { if (!document.querySelector) return; var c = document.querySelector('link[rel="canonical"]'); if (c && lang === 'es' && c.href.indexOf('lang=es') < 0) c.href = c.href.split('?')[0] + '?lang=es'; }
  function run() { doElement(document.documentElement); doTitle(); doCanonical(); }

  /* ── language switch: any element with data-lang-switch ── */
  function wireSwitches() {
    var other = lang === 'es' ? 'en' : 'es';
    var list = document.querySelectorAll('[data-lang-switch]');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      a.textContent = a.getAttribute('data-lang-switch') === 'long' ? (other === 'es' ? 'Español' : 'English') : other.toUpperCase();
      a.setAttribute('href', '?lang=' + other + location.hash);
      a.setAttribute('hreflang', other); a.setAttribute('lang', other);
      a.setAttribute('aria-label', other === 'es' ? 'Ver en español' : 'View in English');
      a.setAttribute('data-no-i18n', '');
    }
    var fields = document.querySelectorAll('input[name="language"]');
    for (var j = 0; j < fields.length; j++) fields[j].value = lang;
  }
  function tidyUrl() {
    if (!param || !history.replaceState) return;
    var q = location.search.replace(/([?&])lang=(es|en)(&|$)/, function (_, a, __, c) { return c ? a : ''; });
    try { history.replaceState(null, '', location.pathname + q + location.hash); } catch (e) {}
  }

  window.AutoBotLang = { lang: lang, t: function (s) { return lang === 'es' ? (translate(norm(String(s))) || s) : s; } };

  if (lang === 'es') {
    /* Translate nodes as the parser adds them (before the page's own scripts read them), and again whenever a script writes text. */
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') { if (!skipped(r.target)) doText(r.target); continue; }
        if (r.type === 'attributes') { if (!skipped(r.target)) doAttrs(r.target); continue; }
        for (var k = 0; k < r.addedNodes.length; k++) {
          var n = r.addedNodes[k];
          if (n.nodeType === 3) { if (!skipped(n)) doText(n); }
          else if (n.nodeType === 1) { doElement(n); var prev = n.previousElementSibling; if (prev && prev.hasAttribute('data-i18n')) doElement(prev); }
        }
        if (r.target.nodeType === 1 && r.target.nodeName === 'TITLE') doTitle();
      }
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    run();
  }
  function ready() { if (lang === 'es') run(); wireSwitches(); tidyUrl(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
