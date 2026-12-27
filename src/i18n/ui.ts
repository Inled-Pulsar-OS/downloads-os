/**
 * Every string the site shows, in all five languages.
 *
 * English is the reference dictionary: the other languages are typed against
 * it, so a missing key fails `astro build` instead of rendering empty text.
 */

export const languages = ['en', 'es', 'fr', 'it', 'de'] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = 'en';
export const otherLanguages = languages.filter((l) => l !== defaultLang) as Exclude<Lang, 'en'>[];

export const languageNames: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch'
};

export const htmlLang: Record<Lang, string> = {
  en: 'en',
  es: 'es',
  fr: 'fr',
  it: 'it',
  de: 'de'
};

const en = {
  meta: {
    downloadsTitle: 'Downloads — Pulsar OS',
    downloadsDescription: 'Download older (pre-2.0) Pulsar OS builds and verify them in your browser.',
    recoveryTitle: 'Recovery — Pulsar OS',
    recoveryDescription: 'Recovery images for Pulsar OS. Download and verify them in your browser.',
    flashTitle: 'How to Flash — Pulsar OS',
    flashDescription: 'How to write Pulsar OS to a USB drive and boot from it, step by step.'
  },
  nav: {
    downloads: 'Downloads',
    recovery: 'Recovery',
    flash: 'USB guide',
    discord: 'Join us on Discord',
    telegram: 'Join us on Telegram',
    language: 'Language',
    brand: 'Pulsar OS home'
  },
  footer: 'Pulsar OS · Downloads and recovery',
  index: {
    eyebrow: 'Old versions · pre-2.0',
    title: 'Pulsar OS downloads.',
    lead: 'These are older Pulsar OS versions, published before 2.0, which is not released yet. Pick an edition and the image that fits your computer. Then verify the file and read the flashing guide before you write it to a USB drive.'
  },
  recovery: {
    eyebrow: 'Internet Recovery',
    title: 'Recover your system.',
    lead: 'Recovery images you can boot over the network to restore Pulsar OS. Download one and verify it once it arrives.'
  },
  notice: {
    title: 'Do NOT download: GitHub Actions build pipeline testing in progress',
    body: 'These Pulsar OS 2.0 preview builds MUST NOT be downloaded. We are actively testing our GitHub Actions build pipeline with new changes and internal iterations — these images are NOT ready for any use.',
    bodyRecovery: 'These Pulsar OS 2.0 preview recovery images MUST NOT be downloaded. We are actively testing our GitHub Actions build pipeline with new changes.',
    archive:
      'All the builds listed here are older, pre-2.0 versions, and they are downloaded from <a href="https://archive.org/download/pulsaros-os-isos" target="_blank" rel="noopener">archive.org/download/pulsaros-os-isos</a>. Using old ISOs is not recommended.',
    follow: 'Want to follow 2.0 progress? Join us here:',
    followRecovery: 'For 2.0 updates, join us here:',
    discord: 'Discord &rarr; link.inled.es/discord',
    telegram: 'Telegram &rarr; link.inled.es/telegram'
  },
  sections: {
    chooseEdition: 'Choose an edition',
    chooseDownload: 'Choose and download',
    chooseRecovery: 'Recovery images',
    checkDownload: 'Always check your download',
    sizesIsos: 'Sizes and checksums come from isos.json',
    sizesReleases: 'Sizes and checksums come from releases.json'
  },
  dino: {
    label: 'Play while you wait',
    title: 'Chrome Dino game — press space to start'
  },
  verifier: {
    title: "Check that your file isn't corrupted",
    lead: 'Pick the image you downloaded, then choose the file. It only takes a moment.',
    leadRecovery: 'Pick the recovery image you downloaded, then choose the file.',
    privacyStrong: "Don't worry about privacy or bandwidth.",
    privacyBody:
      'Your file is never uploaded to the internet, nothing is sent to us, and no extra bandwidth is used. The SHA-256 checksum is calculated entirely inside your browser.',
    step1: 'Choose the image you downloaded',
    step2: 'Select the file from your downloads',
    dropTitle: 'Click here and choose your downloaded file',
    dropSub: 'You can also drag and drop the file onto this box.',
    change: 'Change'
  },
  runtime: {
    editionsAvailable: '{n} editions available',
    sizeUnknown: 'Size unknown',
    oldBuild: 'Old version',
    notPublished: 'not published yet',
    downloadIso: 'Download ISO',
    downloadDisabled: 'Download disabled (pipeline testing)',
    downloadRecovery: 'Download recovery',
    howToFlash: 'How to flash this →',
    noIsoImages: 'No ISO images have been published for this version yet.',
    noRecoveryImages: 'No recovery images have been published for this version yet.',
    noChecksum: 'No checksum published for this build',
    verifyFailed: 'Could not verify file',
    matchTitle: 'Checksum matched',
    matchDetail: '{file} matches the official checksum ({want}).',
    mismatchTitle: 'Checksum mismatch',
    mismatchDetail:
      'The file differs from what we publish. Try downloading it again — it may have been corrupted during transfer.',
    loadFailed: 'Could not load the release list ({message}). Please reload the page.',
    iso: 'ISO',
    recovery: 'Recovery',
    boot: 'boot'
  },
  modal: {
    kicker: 'Early build · pre-2.0',
    title: 'Please read before you download',
    body: 'You are downloading an early Pulsar OS build, published before 2.0. A lot has changed and improved since then, so the experience will not represent Pulsar OS today.',
    li1: '<strong>Read the USB guide first.</strong> Follow <a href="{flash}" target="_blank" rel="noopener">the flashing instructions</a> before writing the image.',
    li2: '<strong>Write the image in DD / raw mode.</strong> In Rufus choose <em>DD image mode</em>, not ISO mode.',
    li3: '<strong>balenaEtcher may fail</strong> with these images. If it does, use Rufus or <code>dd</code> instead.',
    li4: '<strong>Verify the download.</strong> Use the SHA-256 checker at the bottom of this page. It runs entirely in your browser.',
    cancel: 'Cancel',
    skip: 'Skip wait &amp; download',
    countdown: 'Starting your download automatically in {n} second.',
    countdownPlural: 'Starting your download automatically in {n} seconds.',
    starting: 'Starting your download…'
  },
  flash: {
    eyebrow: 'Getting started',
    title: 'How to flash and boot Pulsar OS.',
    lead: 'Everything you need to put Pulsar OS on a USB drive and start using it — no technical knowledge required.',
    needTitle: 'What you need',
    needHead: 'Before you begin',
    needBody:
      'A USB drive of <strong>at least 8 GB</strong> (the contents will be erased), the Pulsar OS file you downloaded, and one of the apps below depending on your operating system.',
    pickOs: 'Pick your operating system',
    winTag: 'Windows',
    winDesc:
      '<strong>Rufus</strong> is a free, lightweight app for Windows that creates bootable USB drives in a few clicks.',
    winSteps: [
      {
        title: 'Download and open Rufus',
        body: 'Get it from <a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a> — no installation needed, just run the file.'
      },
      {
        title: 'Plug in your USB drive',
        body: 'Rufus will detect it automatically. Make sure the right device is selected under "Device".'
      },
      {
        title: 'Select your Pulsar OS file',
        body: 'Click "SELECT" and find the ISO or recovery file you downloaded.'
      },
      {
        title: 'Start flashing',
        body: 'Leave all other settings as they are and click "START". Wait for it to finish — this may take a few minutes.'
      }
    ],
    linuxTag: 'Linux',
    linuxDesc:
      '<strong>GNOME Disks</strong> comes pre-installed on most Linux distributions with a graphical desktop.',
    linuxSteps: [
      {
        title: 'Open GNOME Disks',
        body: 'Search for "Disks" in your app launcher, or type <code>gnome-disks</code> in a terminal.'
      },
      {
        title: 'Select your USB drive',
        body: 'Click on the USB drive in the left sidebar. Be careful to pick the right one.'
      },
      {
        title: 'Restore the image',
        body: 'Click the menu button (three dots) in the top-right corner and choose "Restore Disk Image…". Select your Pulsar OS file and confirm.'
      },
      {
        title: 'Wait for it to finish',
        body: 'The process takes a few minutes. Once done, safely eject the USB drive.'
      }
    ],
    macTag: 'macOS',
    macDesc:
      '<strong>balenaEtcher</strong> is a free app for macOS that makes flashing USB drives simple and safe.',
    macSteps: [
      {
        title: 'Download and open balenaEtcher',
        body: 'Get it from <a href="https://etcher.balena.io" target="_blank" rel="noopener">etcher.balena.io</a>. On macOS you may need to right-click → Open the first time to bypass Gatekeeper.'
      },
      {
        title: 'Select your Pulsar OS file',
        body: 'Click "Flash from file" and choose the ISO or recovery file you downloaded.'
      },
      {
        title: 'Pick your USB drive',
        body: 'Click "Select target" and choose your USB drive. Confirm the selection.'
      },
      {
        title: 'Flash!',
        body: 'Click "Flash!" and wait. You may be asked for your Mac password. Once done, close the app and eject the USB.'
      }
    ],
    bootTitle: 'Boot from the USB',
    bootLead: "Now that your USB is ready, here's how to start your computer from it.",
    bootSteps: [
      {
        title: 'Plug in the USB drive',
        body: 'Keep it plugged in and restart your computer.'
      },
      {
        title: 'Open the boot menu',
        body: 'As soon as your computer starts (before the operating system loads), press the key that opens the boot menu. This is usually <strong>F12</strong>, <strong>F2</strong>, <strong>Esc</strong>, or <strong>F10</strong> — it depends on your computer brand. See the section below to find the right key for your model.'
      },
      {
        title: 'Select your USB drive',
        body: 'In the boot menu, use the arrow keys to highlight your USB drive and press Enter. It may appear as the brand name of your USB (like "SanDisk" or "Kingston") or as "USB HDD".'
      },
      {
        title: 'Start Pulsar OS in live mode',
        body: "Pulsar OS will load from the USB. You'll see a welcome screen — choose \"Try Pulsar OS\" or \"Live mode\" to explore without changing anything on your computer. If you like it, you can install it later from within the live session."
      }
    ],
    liveTitle: 'What is live mode?',
    liveBody:
      "Live mode lets you run Pulsar OS directly from the USB drive without installing anything. Your files and settings stay on the USB, and your computer's hard drive is not touched. It's a safe way to try Pulsar OS before deciding.",
    aiTitle: 'Find your boot menu key',
    aiDesc: "Not sure which key to press? Type your computer model below and we'll look it up for you.",
    aiPlaceholder: 'e.g. Dell Inspiron 15, Lenovo ThinkPad X1, HP Pavilion...',
    aiButton: 'Look it up',
    aiHint: 'Opens a Google search with the answer for your specific model.',
    aiQuery: 'how to access boot menu on {model} step by step'
  }
};

export type Dict = typeof en;

const es: Dict = {
  meta: {
    downloadsTitle: 'Descargas — Pulsar OS',
    downloadsDescription: 'Descarga versiones antiguas (anteriores a la 2.0) de Pulsar OS y verifícalas en tu navegador.',
    recoveryTitle: 'Recuperación — Pulsar OS',
    recoveryDescription: 'Imágenes de recuperación de Pulsar OS. Descárgalas y verifícalas en tu navegador.',
    flashTitle: 'Cómo grabarlo — Pulsar OS',
    flashDescription: 'Cómo escribir Pulsar OS en un USB y arrancar desde él, paso a paso.'
  },
  nav: {
    downloads: 'Descargas',
    recovery: 'Recuperación',
    flash: 'Guía USB',
    discord: 'Únete a nuestro Discord',
    telegram: 'Únete a nuestro Telegram',
    language: 'Idioma',
    brand: 'Pulsar OS — inicio'
  },
  footer: 'Pulsar OS · Descargas y recuperación',
  index: {
    eyebrow: 'Versiones antiguas · pre-2.0',
    title: 'Descargas de Pulsar OS.',
    lead: 'Son versiones antiguas de Pulsar OS, anteriores a la 2.0, que aún no está publicada. Elige una edición y la imagen que encaje con tu ordenador. Después verifica el archivo y lee la guía de grabación antes de escribirlo en un USB.'
  },
  recovery: {
    eyebrow: 'Recuperación por internet',
    title: 'Recupera tu sistema.',
    lead: 'Imágenes de recuperación que puedes arrancar por red para restaurar Pulsar OS. Descarga una y verifícala cuando llegue.'
  },
  notice: {
    title: 'NO DESCARGAR: estamos probando el pipeline de construcción en GitHub Actions',
    body: 'Estas compilaciones preview de Pulsar OS 2.0 NO deben descargarse. Estamos probando el pipeline de construcción en GitHub Actions con cambios nuevos e iteraciones internas; no están listas para su uso.',
    bodyRecovery: 'Estas imágenes de recuperación preview de Pulsar OS 2.0 NO deben descargarse. Estamos probando el pipeline de construcción en GitHub Actions con cambios nuevos.',
    archive:
      'Todas las compilaciones de esta página son versiones antiguas, anteriores a la 2.0, y se descargan desde <a href="https://archive.org/download/pulsaros-os-isos" target="_blank" rel="noopener">archive.org/download/pulsaros-os-isos</a>. No se recomienda usar ISOs antiguas.',
    follow: '¿Quieres seguir el avance de la 2.0? Únete aquí:',
    followRecovery: 'Para novedades sobre la 2.0, únete aquí:',
    discord: 'Discord &rarr; link.inled.es/discord',
    telegram: 'Telegram &rarr; link.inled.es/telegram'
  },
  sections: {
    chooseEdition: 'Elige una edición',
    chooseDownload: 'Elige y descarga',
    chooseRecovery: 'Imágenes de recuperación',
    checkDownload: 'Comprueba siempre tu descarga',
    sizesIsos: 'Los tamaños y checksums vienen de isos.json',
    sizesReleases: 'Los tamaños y checksums vienen de releases.json'
  },
  dino: {
    label: 'Juega mientras esperas',
    title: 'Juego del dinosaurio de Chrome — pulsa espacio para empezar'
  },
  verifier: {
    title: 'Comprueba que tu archivo no está dañado',
    lead: 'Elige la imagen que descargaste y luego selecciona el archivo. Solo tarda un momento.',
    leadRecovery: 'Elige la imagen de recuperación que descargaste y luego selecciona el archivo.',
    privacyStrong: 'No te preocupes por la privacidad ni el ancho de banda.',
    privacyBody:
      'Tu archivo nunca se sube a internet, no se nos envía nada y no se gasta ancho de banda extra. El checksum SHA-256 se calcula por completo dentro de tu navegador.',
    step1: 'Elige la imagen que descargaste',
    step2: 'Selecciona el archivo de tus descargas',
    dropTitle: 'Haz clic aquí y elige el archivo que descargaste',
    dropSub: 'También puedes arrastrar y soltar el archivo en esta caja.',
    change: 'Cambiar'
  },
  runtime: {
    editionsAvailable: '{n} ediciones disponibles',
    sizeUnknown: 'Tamaño desconocido',
    oldBuild: 'Versión antigua',
    notPublished: 'aún no publicado',
    downloadIso: 'Descargar ISO',
    downloadDisabled: 'Descarga deshabilitada (pruebas de pipeline)',
    downloadRecovery: 'Descargar recuperación',
    howToFlash: 'Cómo grabarla →',
    noIsoImages: 'Todavía no hay imágenes ISO publicadas para esta versión.',
    noRecoveryImages: 'Todavía no hay imágenes de recuperación publicadas para esta versión.',
    noChecksum: 'No hay checksum publicado para esta compilación',
    verifyFailed: 'No se pudo verificar el archivo',
    matchTitle: 'Checksum correcto',
    matchDetail: '{file} coincide con el checksum oficial ({want}).',
    mismatchTitle: 'Checksum incorrecto',
    mismatchDetail:
      'El archivo no coincide con lo que publicamos. Vuelve a descargarlo: puede haberse corrompido durante la transferencia.',
    loadFailed: 'No se pudo cargar la lista de versiones ({message}). Recarga la página.',
    iso: 'ISO',
    recovery: 'Recuperación',
    boot: 'arranque'
  },
  modal: {
    kicker: 'Compilación antigua · pre-2.0',
    title: 'Lee esto antes de descargar',
    body: 'Estás descargando una compilación antigua de Pulsar OS, publicada antes de la 2.0. Muchas cosas han cambiado y mejorado desde entonces, así que la experiencia no representará al Pulsar OS actual.',
    li1: '<strong>Lee antes la guía del USB.</strong> Sigue <a href="{flash}" target="_blank" rel="noopener">las instrucciones de grabación</a> antes de escribir la imagen.',
    li2: '<strong>Escribe la imagen en modo DD / raw.</strong> En Rufus elige <em>modo imagen DD</em>, no modo ISO.',
    li3: '<strong>balenaEtcher puede fallar</strong> con estas imágenes. Si te pasa, usa Rufus o <code>dd</code>.',
    li4: '<strong>Verifica la descarga.</strong> Usa el comprobador SHA-256 del final de esta página. Se ejecuta entero en tu navegador.',
    cancel: 'Cancelar',
    skip: 'Saltar espera y descargar',
    countdown: 'La descarga empezará automáticamente en {n} segundo.',
    countdownPlural: 'La descarga empezará automáticamente en {n} segundos.',
    starting: 'Empezando la descarga…'
  },
  flash: {
    eyebrow: 'Primeros pasos',
    title: 'Cómo grabar y arrancar Pulsar OS.',
    lead: 'Todo lo necesario para poner Pulsar OS en un USB y empezar a usarlo, sin conocimientos técnicos.',
    needTitle: 'Lo que necesitas',
    needHead: 'Antes de empezar',
    needBody:
      'Un USB de <strong>al menos 8 GB</strong> (se borrará su contenido), el archivo de Pulsar OS que descargaste y una de las aplicaciones de abajo según tu sistema operativo.',
    pickOs: 'Elige tu sistema operativo',
    winTag: 'Windows',
    winDesc:
      '<strong>Rufus</strong> es una aplicación gratuita y ligera para Windows que crea USB de arranque en unos clics.',
    winSteps: [
      {
        title: 'Descarga y abre Rufus',
        body: 'Consíguelo en <a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a>: no hay que instalar nada, solo ejecutar el archivo.'
      },
      {
        title: 'Conecta tu USB',
        body: 'Rufus lo detectará automáticamente. Comprueba que está seleccionado el dispositivo correcto en «Dispositivo».'
      },
      {
        title: 'Selecciona tu archivo de Pulsar OS',
        body: 'Pulsa «SELECT» y busca el ISO o el archivo de recuperación que descargaste.'
      },
      {
        title: 'Empieza a grabar',
        body: 'Deja el resto de ajustes como están y pulsa «START». Espera a que termine; puede tardar unos minutos.'
      }
    ],
    linuxTag: 'Linux',
    linuxDesc:
      '<strong>GNOME Disks</strong> viene preinstalado en la mayoría de distribuciones Linux con escritorio gráfico.',
    linuxSteps: [
      {
        title: 'Abre GNOME Disks',
        body: 'Busca «Discos» en el lanzador de aplicaciones, o escribe <code>gnome-disks</code> en una terminal.'
      },
      {
        title: 'Selecciona tu USB',
        body: 'Pulsa sobre el USB en la barra lateral izquierda. Ten cuidado de elegir el correcto.'
      },
      {
        title: 'Restaura la imagen',
        body: 'Pulsa el botón de menú (tres puntos) arriba a la derecha y elige «Restaurar imagen de disco…». Selecciona tu archivo de Pulsar OS y confirma.'
      },
      {
        title: 'Espera a que termine',
        body: 'El proceso tarda unos minutos. Cuando acabe, expulsa el USB de forma segura.'
      }
    ],
    macTag: 'macOS',
    macDesc:
      '<strong>balenaEtcher</strong> es una aplicación gratuita para macOS que hace que grabar USB sea sencillo y seguro.',
    macSteps: [
      {
        title: 'Descarga y abre balenaEtcher',
        body: 'Consíguelo en <a href="https://etcher.balena.io" target="_blank" rel="noopener">etcher.balena.io</a>. En macOS puede que la primera vez tengas que hacer clic derecho → Abrir para saltarte Gatekeeper.'
      },
      {
        title: 'Selecciona tu archivo de Pulsar OS',
        body: 'Pulsa «Flash from file» y elige el ISO o el archivo de recuperación que descargaste.'
      },
      {
        title: 'Elige tu USB',
        body: 'Pulsa «Select target» y elige tu USB. Confirma la selección.'
      },
      {
        title: '¡Graba!',
        body: 'Pulsa «Flash!» y espera. Puede que te pida la contraseña del Mac. Cuando acabe, cierra la aplicación y expulsa el USB.'
      }
    ],
    bootTitle: 'Arranca desde el USB',
    bootLead: 'Ya tienes el USB listo. Así se arranca el ordenador desde él.',
    bootSteps: [
      {
        title: 'Conecta el USB',
        body: 'Déjalo conectado y reinicia el ordenador.'
      },
      {
        title: 'Abre el menú de arranque',
        body: 'En cuanto arranque el ordenador (antes de que cargue el sistema operativo), pulsa la tecla que abre el menú de arranque. Normalmente es <strong>F12</strong>, <strong>F2</strong>, <strong>Esc</strong> o <strong>F10</strong>, según la marca. Mira la sección de abajo para encontrar la tecla de tu modelo.'
      },
      {
        title: 'Selecciona tu USB',
        body: 'En el menú de arranque, usa las flechas para resaltar tu USB y pulsa Intro. Puede aparecer con la marca del USB (como «SanDisk» o «Kingston») o como «USB HDD».'
      },
      {
        title: 'Inicia Pulsar OS en modo live',
        body: 'Pulsar OS se cargará desde el USB. Verás una pantalla de bienvenida: elige «Probar Pulsar OS» o «Modo live» para explorarlo sin cambiar nada en tu ordenador. Si te gusta, podrás instalarlo después desde la propia sesión live.'
      }
    ],
    liveTitle: '¿Qué es el modo live?',
    liveBody:
      'El modo live te permite usar Pulsar OS directamente desde el USB sin instalar nada. Tus archivos y ajustes se quedan en el USB y el disco duro del ordenador no se toca. Es una forma segura de probar Pulsar OS antes de decidirte.',
    aiTitle: 'Encuentra la tecla de tu menú de arranque',
    aiDesc: '¿No sabes qué tecla pulsar? Escribe el modelo de tu ordenador y lo buscamos por ti.',
    aiPlaceholder: 'p. ej. Dell Inspiron 15, Lenovo ThinkPad X1, HP Pavilion...',
    aiButton: 'Buscar',
    aiHint: 'Abre una búsqueda de Google con la respuesta para tu modelo concreto.',
    aiQuery: 'cómo acceder al menú de arranque en {model} paso a paso'
  }
};

const fr: Dict = {
  meta: {
    downloadsTitle: 'Téléchargements — Pulsar OS',
    downloadsDescription: 'Téléchargez d’anciennes versions (antérieures à la 2.0) de Pulsar OS et vérifiez-les dans votre navigateur.',
    recoveryTitle: 'Récupération — Pulsar OS',
    recoveryDescription: 'Images de récupération de Pulsar OS. Téléchargez-les et vérifiez-les dans votre navigateur.',
    flashTitle: 'Comment flasher — Pulsar OS',
    flashDescription: "Comment écrire Pulsar OS sur une clé USB et démarrer dessus, étape par étape."
  },
  nav: {
    downloads: 'Téléchargements',
    recovery: 'Récupération',
    flash: 'Guide USB',
    discord: 'Rejoignez-nous sur Discord',
    telegram: 'Rejoignez-nous sur Telegram',
    language: 'Langue',
    brand: 'Pulsar OS — accueil'
  },
  footer: 'Pulsar OS · Téléchargements et récupération',
  index: {
    eyebrow: 'Versions anciennes · pré-2.0',
    title: 'Téléchargements de Pulsar OS.',
    lead: "Ce sont d’anciennes versions de Pulsar OS, antérieures à la 2.0, qui n’est pas encore publiée. Choisissez une édition et l'image adaptée à votre ordinateur. Vérifiez ensuite le fichier et lisez le guide de flashage avant de l'écrire sur une clé USB."
  },
  recovery: {
    eyebrow: 'Récupération par Internet',
    title: 'Récupérez votre système.',
    lead: 'Images de récupération amorçables par le réseau pour restaurer Pulsar OS. Téléchargez-en une et vérifiez-la une fois reçue.'
  },
  notice: {
    title: 'NE PAS TÉLÉCHARGER : tests du pipeline de compilation GitHub Actions en cours',
    body: 'Ces versions preview de Pulsar OS 2.0 NE DOIVENT PAS être téléchargées. Nous testons actuellement notre pipeline de compilation dans GitHub Actions avec de nouveaux changements — elles ne sont pas prêtes à être utilisées.',
    bodyRecovery: 'Ces images de récupération preview de Pulsar OS 2.0 NE DOIVENT PAS être téléchargées. Nous testons actuellement notre pipeline de compilation dans GitHub Actions.',
    archive:
      'Toutes les versions listées ici sont anciennes, antérieures à la 2.0, et se téléchargent depuis <a href="https://archive.org/download/pulsaros-os-isos" target="_blank" rel="noopener">archive.org/download/pulsaros-os-isos</a>. L’utilisation d’anciennes ISO n’est pas recommandée.',
    follow: 'Vous voulez suivre l’avancée de la 2.0 ? Rejoignez-nous ici :',
    followRecovery: 'Pour les nouvelles de la 2.0, rejoignez-nous ici :',
    discord: 'Discord &rarr; link.inled.es/discord',
    telegram: 'Telegram &rarr; link.inled.es/telegram'
  },
  sections: {
    chooseEdition: 'Choisissez une édition',
    chooseDownload: 'Choisissez et téléchargez',
    chooseRecovery: 'Images de récupération',
    checkDownload: 'Vérifiez toujours votre téléchargement',
    sizesIsos: 'Tailles et sommes de contrôle depuis isos.json',
    sizesReleases: 'Tailles et sommes de contrôle depuis releases.json'
  },
  dino: {
    label: 'Jouez en attendant',
    title: 'Jeu du dinosaure Chrome — appuyez sur espace pour commencer'
  },
  verifier: {
    title: "Vérifiez que votre fichier n'est pas corrompu",
    lead: "Choisissez l'image téléchargée, puis sélectionnez le fichier. Cela ne prend qu'un instant.",
    leadRecovery: "Choisissez l'image de récupération téléchargée, puis sélectionnez le fichier.",
    privacyStrong: 'Aucun souci de confidentialité ni de bande passante.',
    privacyBody:
      "Votre fichier n'est jamais envoyé sur Internet, rien ne nous est transmis et aucune bande passante supplémentaire n'est utilisée. La somme SHA-256 est calculée entièrement dans votre navigateur.",
    step1: "Choisissez l'image téléchargée",
    step2: 'Sélectionnez le fichier dans vos téléchargements',
    dropTitle: 'Cliquez ici et choisissez le fichier téléchargé',
    dropSub: 'Vous pouvez aussi glisser-déposer le fichier sur cette zone.',
    change: 'Changer'
  },
  runtime: {
    editionsAvailable: '{n} éditions disponibles',
    sizeUnknown: 'Taille inconnue',
    oldBuild: 'Version ancienne',
    notPublished: 'pas encore publiée',
    downloadIso: "Télécharger l'ISO",
    downloadDisabled: 'Téléchargement désactivé (tests du pipeline)',
    downloadRecovery: 'Télécharger la récupération',
    howToFlash: 'Comment la flasher →',
    noIsoImages: "Aucune image ISO n'a encore été publiée pour cette version.",
    noRecoveryImages: "Aucune image de récupération n'a encore été publiée pour cette version.",
    noChecksum: 'Aucune somme de contrôle publiée pour cette version',
    verifyFailed: 'Impossible de vérifier le fichier',
    matchTitle: 'Somme de contrôle correcte',
    matchDetail: '{file} correspond à la somme de contrôle officielle ({want}).',
    mismatchTitle: 'Somme de contrôle incorrecte',
    mismatchDetail:
      'Le fichier diffère de celui que nous publions. Réessayez le téléchargement : il a pu être corrompu pendant le transfert.',
    loadFailed: 'Impossible de charger la liste des versions ({message}). Rechargez la page.',
    iso: 'ISO',
    recovery: 'Récupération',
    boot: 'démarrage'
  },
  modal: {
    kicker: 'Version ancienne · pré-2.0',
    title: 'À lire avant de télécharger',
    body: "Vous téléchargez une version ancienne de Pulsar OS, publiée avant la 2.0. Beaucoup de choses ont changé et se sont améliorées depuis, l'expérience ne représentera donc pas Pulsar OS aujourd'hui.",
    li1: '<strong>Lisez d’abord le guide USB.</strong> Suivez <a href="{flash}" target="_blank" rel="noopener">les instructions de flashage</a> avant d’écrire l’image.',
    li2: '<strong>Écrivez l’image en mode DD / brut.</strong> Dans Rufus, choisissez <em>mode image DD</em>, pas le mode ISO.',
    li3: '<strong>balenaEtcher peut échouer</strong> avec ces images. Si cela arrive, utilisez Rufus ou <code>dd</code>.',
    li4: '<strong>Vérifiez le téléchargement.</strong> Utilisez le vérificateur SHA-256 en bas de cette page. Il s’exécute entièrement dans votre navigateur.',
    cancel: 'Annuler',
    skip: 'Passer l’attente et télécharger',
    countdown: 'Votre téléchargement démarre automatiquement dans {n} seconde.',
    countdownPlural: 'Votre téléchargement démarre automatiquement dans {n} secondes.',
    starting: 'Démarrage du téléchargement…'
  },
  flash: {
    eyebrow: 'Premiers pas',
    title: 'Comment flasher et démarrer Pulsar OS.',
    lead: "Tout ce qu'il faut pour mettre Pulsar OS sur une clé USB et commencer à l'utiliser, sans connaissances techniques.",
    needTitle: 'Ce qu’il vous faut',
    needHead: 'Avant de commencer',
    needBody:
      "Une clé USB de <strong>8 Go minimum</strong> (son contenu sera effacé), le fichier Pulsar OS téléchargé et l'une des applications ci-dessous selon votre système.",
    pickOs: 'Choisissez votre système',
    winTag: 'Windows',
    winDesc:
      '<strong>Rufus</strong> est une application gratuite et légère pour Windows qui crée des clés USB amorçables en quelques clics.',
    winSteps: [
      {
        title: 'Téléchargez et ouvrez Rufus',
        body: 'Procurez-vous-le sur <a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a> : aucune installation, exécutez simplement le fichier.'
      },
      {
        title: 'Branchez votre clé USB',
        body: 'Rufus la détectera automatiquement. Vérifiez que le bon périphérique est sélectionné dans « Périphérique ».'
      },
      {
        title: 'Sélectionnez votre fichier Pulsar OS',
        body: 'Cliquez sur « SELECT » et choisissez l’ISO ou le fichier de récupération téléchargé.'
      },
      {
        title: 'Lancez le flashage',
        body: 'Laissez les autres réglages tels quels et cliquez sur « START ». Attendez la fin : cela peut prendre quelques minutes.'
      }
    ],
    linuxTag: 'Linux',
    linuxDesc:
      '<strong>GNOME Disks</strong> est préinstallé sur la plupart des distributions Linux avec un bureau graphique.',
    linuxSteps: [
      {
        title: 'Ouvrez GNOME Disks',
        body: 'Cherchez « Disques » dans le lanceur d’applications, ou tapez <code>gnome-disks</code> dans un terminal.'
      },
      {
        title: 'Sélectionnez votre clé USB',
        body: 'Cliquez sur la clé USB dans la barre latérale gauche. Faites attention à choisir la bonne.'
      },
      {
        title: 'Restaurez l’image',
        body: 'Cliquez sur le bouton de menu (trois points) en haut à droite et choisissez « Restaurer l’image disque… ». Sélectionnez votre fichier Pulsar OS et confirmez.'
      },
      {
        title: 'Attendez la fin',
        body: 'L’opération prend quelques minutes. Une fois terminée, éjectez proprement la clé USB.'
      }
    ],
    macTag: 'macOS',
    macDesc:
      '<strong>balenaEtcher</strong> est une application gratuite pour macOS qui rend le flashage des clés USB simple et sûr.',
    macSteps: [
      {
        title: 'Téléchargez et ouvrez balenaEtcher',
        body: 'Procurez-vous-le sur <a href="https://etcher.balena.io" target="_blank" rel="noopener">etcher.balena.io</a>. Sous macOS, il faudra peut-être faire un clic droit → Ouvrir la première fois pour contourner Gatekeeper.'
      },
      {
        title: 'Sélectionnez votre fichier Pulsar OS',
        body: 'Cliquez sur « Flash from file » et choisissez l’ISO ou le fichier de récupération téléchargé.'
      },
      {
        title: 'Choisissez votre clé USB',
        body: 'Cliquez sur « Select target » et choisissez votre clé USB. Confirmez la sélection.'
      },
      {
        title: 'Flashez !',
        body: 'Cliquez sur « Flash! » et attendez. Votre mot de passe Mac peut être demandé. Une fois terminé, fermez l’application et éjectez la clé.'
      }
    ],
    bootTitle: 'Démarrer depuis la clé USB',
    bootLead: 'Votre clé est prête : voici comment démarrer l’ordinateur dessus.',
    bootSteps: [
      {
        title: 'Branchez la clé USB',
        body: 'Laissez-la branchée et redémarrez l’ordinateur.'
      },
      {
        title: 'Ouvrez le menu de démarrage',
        body: 'Dès que l’ordinateur démarre (avant le chargement du système), appuyez sur la touche du menu de démarrage. C’est généralement <strong>F12</strong>, <strong>F2</strong>, <strong>Échap</strong> ou <strong>F10</strong>, selon la marque. Voir la section ci-dessous pour la touche de votre modèle.'
      },
      {
        title: 'Sélectionnez votre clé USB',
        body: 'Dans le menu de démarrage, utilisez les flèches pour surligner votre clé USB et appuyez sur Entrée. Elle peut apparaître sous la marque de la clé (comme « SanDisk » ou « Kingston ») ou comme « USB HDD ».'
      },
      {
        title: 'Lancez Pulsar OS en mode live',
        body: 'Pulsar OS se chargera depuis la clé. Un écran d’accueil apparaît : choisissez « Essayer Pulsar OS » ou « Mode live » pour explorer sans rien modifier sur votre ordinateur. Si cela vous plaît, vous pourrez l’installer ensuite depuis la session live.'
      }
    ],
    liveTitle: 'Qu’est-ce que le mode live ?',
    liveBody:
      'Le mode live permet d’utiliser Pulsar OS directement depuis la clé USB sans rien installer. Vos fichiers et réglages restent sur la clé et le disque dur de l’ordinateur n’est pas touché. C’est un moyen sûr d’essayer Pulsar OS avant de vous décider.',
    aiTitle: 'Trouvez la touche de votre menu de démarrage',
    aiDesc: 'Vous ne savez pas quelle touche presser ? Indiquez le modèle de votre ordinateur et nous cherchons pour vous.',
    aiPlaceholder: 'ex. Dell Inspiron 15, Lenovo ThinkPad X1, HP Pavilion...',
    aiButton: 'Rechercher',
    aiHint: 'Ouvre une recherche Google avec la réponse pour votre modèle.',
    aiQuery: 'comment accéder au menu de démarrage sur {model} étape par étape'
  }
};

const it: Dict = {
  meta: {
    downloadsTitle: 'Download — Pulsar OS',
    downloadsDescription: 'Scarica vecchie build (precedenti alla 2.0) di Pulsar OS e verificale nel browser.',
    recoveryTitle: 'Ripristino — Pulsar OS',
    recoveryDescription: 'Immagini di ripristino per Pulsar OS. Scaricale e verificale nel browser.',
    flashTitle: 'Come scrivere la USB — Pulsar OS',
    flashDescription: 'Come scrivere Pulsar OS su una chiavetta USB e avviarlo, passo per passo.'
  },
  nav: {
    downloads: 'Download',
    recovery: 'Ripristino',
    flash: 'Guida USB',
    discord: 'Unisciti a noi su Discord',
    telegram: 'Unisciti a noi su Telegram',
    language: 'Lingua',
    brand: 'Pulsar OS — home'
  },
  footer: 'Pulsar OS · Download e ripristino',
  index: {
    eyebrow: 'Versioni vecchie · pre-2.0',
    title: 'Download di Pulsar OS.',
    lead: "Sono versioni vecchie di Pulsar OS, precedenti alla 2.0, che non è ancora pubblicata. Scegli un'edizione e l'immagine adatta al tuo computer. Poi verifica il file e leggi la guida alla scrittura prima di metterlo su una chiavetta USB."
  },
  recovery: {
    eyebrow: 'Ripristino via internet',
    title: 'Ripristina il sistema.',
    lead: 'Immagini di ripristino avviabili dalla rete per riportare in piedi Pulsar OS. Scaricane una e verificala quando arriva.'
  },
  notice: {
    title: 'NON SCARICARE: test della pipeline di build su GitHub Actions in corso',
    body: 'Queste build preview di Pulsar OS 2.0 NON devono essere scaricate. Stiamo testando la nostra pipeline di compilazione su GitHub Actions con nuove modifiche e test interni — non sono pronte per l’uso.',
    bodyRecovery: 'Queste immagini di ripristino preview di Pulsar OS 2.0 NON devono essere scaricate. Stiamo testando la pipeline di compilazione su GitHub Actions.',
    archive:
      'Tutte le build elencate qui sono versioni vecchie, precedenti alla 2.0, e si scaricano da <a href="https://archive.org/download/pulsaros-os-isos" target="_blank" rel="noopener">archive.org/download/pulsaros-os-isos</a>. L’uso delle vecchie ISO non è consigliato.',
    follow: 'Vuoi seguire lo sviluppo della 2.0? Unisciti qui:',
    followRecovery: 'Per le novità sulla 2.0, unisciti qui:',
    discord: 'Discord &rarr; link.inled.es/discord',
    telegram: 'Telegram &rarr; link.inled.es/telegram'
  },
  sections: {
    chooseEdition: 'Scegli un’edizione',
    chooseDownload: 'Scegli e scarica',
    chooseRecovery: 'Immagini di ripristino',
    checkDownload: 'Verifica sempre il download',
    sizesIsos: 'Dimensioni e checksum arrivano da isos.json',
    sizesReleases: 'Dimensioni e checksum arrivano da releases.json'
  },
  dino: {
    label: 'Gioca mentre aspetti',
    title: 'Gioco del dinosauro di Chrome — premi spazio per iniziare'
  },
  verifier: {
    title: 'Verifica che il file non sia danneggiato',
    lead: "Scegli l'immagine che hai scaricato, poi seleziona il file. Ci vuole un attimo.",
    leadRecovery: "Scegli l'immagine di ripristino che hai scaricato, poi seleziona il file.",
    privacyStrong: 'Nessun problema di privacy o di banda.',
    privacyBody:
      'Il file non viene mai caricato su internet, non ci viene inviato nulla e non si consuma banda extra. Il checksum SHA-256 viene calcolato interamente nel tuo browser.',
    step1: "Scegli l'immagine che hai scaricato",
    step2: 'Seleziona il file dai tuoi download',
    dropTitle: 'Clicca qui e scegli il file scaricato',
    dropSub: 'Puoi anche trascinare il file in questa casella.',
    change: 'Cambia'
  },
  runtime: {
    editionsAvailable: '{n} edizioni disponibili',
    sizeUnknown: 'Dimensione sconosciuta',
    oldBuild: 'Versione vecchia',
    notPublished: 'non ancora pubblicato',
    downloadIso: 'Scarica ISO',
    downloadDisabled: 'Download disabilitato (test pipeline)',
    downloadRecovery: 'Scarica ripristino',
    howToFlash: 'Come scriverla →',
    noIsoImages: 'Non sono ancora state pubblicate immagini ISO per questa versione.',
    noRecoveryImages: 'Non sono ancora state pubblicate immagini di ripristino per questa versione.',
    noChecksum: 'Nessun checksum pubblicato per questa build',
    verifyFailed: 'Impossibile verificare il file',
    matchTitle: 'Checksum corretto',
    matchDetail: '{file} corrisponde al checksum ufficiale ({want}).',
    mismatchTitle: 'Checksum non corrispondente',
    mismatchDetail:
      'Il file è diverso da quello che pubblichiamo. Prova a scaricarlo di nuovo: potrebbe essersi corrotto durante il trasferimento.',
    loadFailed: "Impossibile caricare l'elenco delle versioni ({message}). Ricarica la pagina.",
    iso: 'ISO',
    recovery: 'Ripristino',
    boot: 'avvio'
  },
  modal: {
    kicker: 'Build vecchia · pre-2.0',
    title: 'Leggi prima di scaricare',
    body: "Stai scaricando una build vecchia di Pulsar OS, pubblicata prima della 2.0. Da allora molte cose sono cambiate e migliorate, quindi l'esperienza non rappresenterà il Pulsar OS di oggi.",
    li1: '<strong>Leggi prima la guida USB.</strong> Segui <a href="{flash}" target="_blank" rel="noopener">le istruzioni di scrittura</a> prima di scrivere l’immagine.',
    li2: '<strong>Scrivi l’immagine in modalità DD / raw.</strong> In Rufus scegli <em>modalità immagine DD</em>, non la modalità ISO.',
    li3: '<strong>balenaEtcher potrebbe fallire</strong> con queste immagini. Se succede, usa Rufus o <code>dd</code>.',
    li4: '<strong>Verifica il download.</strong> Usa il verificatore SHA-256 in fondo a questa pagina. Funziona interamente nel browser.',
    cancel: 'Annulla',
    skip: 'Salta l’attesa e scarica',
    countdown: 'Il download inizierà automaticamente tra {n} secondo.',
    countdownPlural: 'Il download inizierà automaticamente tra {n} secondi.',
    starting: 'Avvio del download…'
  },
  flash: {
    eyebrow: 'Per iniziare',
    title: 'Come scrivere e avviare Pulsar OS.',
    lead: 'Tutto il necessario per mettere Pulsar OS su una chiavetta USB e iniziare a usarlo, senza conoscenze tecniche.',
    needTitle: 'Cosa ti serve',
    needHead: 'Prima di iniziare',
    needBody:
      'Una chiavetta USB da <strong>almeno 8 GB</strong> (il contenuto verrà cancellato), il file di Pulsar OS che hai scaricato e una delle app qui sotto in base al tuo sistema operativo.',
    pickOs: 'Scegli il tuo sistema operativo',
    winTag: 'Windows',
    winDesc:
      '<strong>Rufus</strong> è un’app gratuita e leggera per Windows che crea chiavette avviabili in pochi clic.',
    winSteps: [
      {
        title: 'Scarica e apri Rufus',
        body: 'Prendilo da <a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a>: non serve installarlo, basta eseguire il file.'
      },
      {
        title: 'Collega la chiavetta USB',
        body: 'Rufus la rileverà automaticamente. Controlla che sia selezionato il dispositivo giusto in «Dispositivo».'
      },
      {
        title: 'Seleziona il file di Pulsar OS',
        body: 'Clicca «SELECT» e trova l’ISO o il file di ripristino che hai scaricato.'
      },
      {
        title: 'Avvia la scrittura',
        body: 'Lascia le altre impostazioni come sono e clicca «START». Aspetta che finisca: può richiedere qualche minuto.'
      }
    ],
    linuxTag: 'Linux',
    linuxDesc:
      '<strong>GNOME Disks</strong> è preinstallato sulla maggior parte delle distribuzioni Linux con desktop grafico.',
    linuxSteps: [
      {
        title: 'Apri GNOME Disks',
        body: 'Cerca «Dischi» nel launcher delle applicazioni, oppure digita <code>gnome-disks</code> in un terminale.'
      },
      {
        title: 'Seleziona la chiavetta USB',
        body: 'Clicca sulla chiavetta nella barra laterale sinistra. Fai attenzione a scegliere quella giusta.'
      },
      {
        title: 'Ripristina l’immagine',
        body: 'Clicca il pulsante di menu (tre puntini) in alto a destra e scegli «Ripristina immagine disco…». Seleziona il file di Pulsar OS e conferma.'
      },
      {
        title: 'Aspetta che finisca',
        body: 'Il processo richiede qualche minuto. Al termine espelli la chiavetta in modo sicuro.'
      }
    ],
    macTag: 'macOS',
    macDesc:
      '<strong>balenaEtcher</strong> è un’app gratuita per macOS che rende la scrittura delle chiavette semplice e sicura.',
    macSteps: [
      {
        title: 'Scarica e apri balenaEtcher',
        body: 'Prendilo da <a href="https://etcher.balena.io" target="_blank" rel="noopener">etcher.balena.io</a>. Su macOS la prima volta potresti dover fare clic destro → Apri per aggirare Gatekeeper.'
      },
      {
        title: 'Seleziona il file di Pulsar OS',
        body: 'Clicca «Flash from file» e scegli l’ISO o il file di ripristino che hai scaricato.'
      },
      {
        title: 'Scegli la chiavetta USB',
        body: 'Clicca «Select target» e scegli la tua chiavetta. Conferma la selezione.'
      },
      {
        title: 'Scrivi!',
        body: 'Clicca «Flash!» e aspetta. Potrebbe chiederti la password del Mac. Al termine chiudi l’app ed espelli la USB.'
      }
    ],
    bootTitle: 'Avvia dalla USB',
    bootLead: 'La chiavetta è pronta: ecco come avviare il computer da lì.',
    bootSteps: [
      {
        title: 'Collega la chiavetta USB',
        body: 'Lasciala collegata e riavvia il computer.'
      },
      {
        title: 'Apri il menu di avvio',
        body: 'Appena il computer si accende (prima che carichi il sistema operativo), premi il tasto che apre il menu di avvio. Di solito è <strong>F12</strong>, <strong>F2</strong>, <strong>Esc</strong> o <strong>F10</strong>, a seconda della marca. Vedi la sezione qui sotto per il tasto del tuo modello.'
      },
      {
        title: 'Seleziona la chiavetta USB',
        body: 'Nel menu di avvio usa le frecce per evidenziare la chiavetta e premi Invio. Potrebbe apparire con la marca della USB (come «SanDisk» o «Kingston») oppure come «USB HDD».'
      },
      {
        title: 'Avvia Pulsar OS in modalità live',
        body: 'Pulsar OS si caricherà dalla USB. Vedrai una schermata di benvenuto: scegli «Prova Pulsar OS» o «Modalità live» per esplorare senza modificare nulla sul computer. Se ti piace, potrai installarlo in seguito dalla sessione live.'
      }
    ],
    liveTitle: 'Cos’è la modalità live?',
    liveBody:
      'La modalità live ti permette di usare Pulsar OS direttamente dalla chiavetta USB senza installare nulla. I tuoi file e le impostazioni restano sulla USB e il disco del computer non viene toccato. È un modo sicuro per provare Pulsar OS prima di decidere.',
    aiTitle: 'Trova il tasto del menu di avvio',
    aiDesc: 'Non sai quale tasto premere? Scrivi il modello del computer qui sotto e lo cerchiamo per te.',
    aiPlaceholder: 'es. Dell Inspiron 15, Lenovo ThinkPad X1, HP Pavilion...',
    aiButton: 'Cerca',
    aiHint: 'Apre una ricerca Google con la risposta per il tuo modello.',
    aiQuery: 'come accedere al menu di avvio su {model} passo per passo'
  }
};

const de: Dict = {
  meta: {
    downloadsTitle: 'Downloads — Pulsar OS',
    downloadsDescription: 'Alte Pulsar-OS-Builds (vor 2.0) herunterladen und im Browser prüfen.',
    recoveryTitle: 'Wiederherstellung — Pulsar OS',
    recoveryDescription: 'Wiederherstellungsabbilder für Pulsar OS. Herunterladen und im Browser prüfen.',
    flashTitle: 'USB schreiben — Pulsar OS',
    flashDescription: 'Pulsar OS Schritt für Schritt auf einen USB-Stick schreiben und davon starten.'
  },
  nav: {
    downloads: 'Downloads',
    recovery: 'Wiederherstellung',
    flash: 'USB-Anleitung',
    discord: 'Tritt unserem Discord bei',
    telegram: 'Tritt unserem Telegram bei',
    language: 'Sprache',
    brand: 'Pulsar OS — Startseite'
  },
  footer: 'Pulsar OS · Downloads und Wiederherstellung',
  index: {
    eyebrow: 'Alte Versionen · vor 2.0',
    title: 'Pulsar-OS-Downloads.',
    lead: 'Das sind alte Pulsar-OS-Versionen vor 2.0, die noch nicht veröffentlicht ist. Wähle eine Edition und das Abbild, das zu deinem Rechner passt. Prüfe danach die Datei und lies die Anleitung, bevor du sie auf einen USB-Stick schreibst.'
  },
  recovery: {
    eyebrow: 'Wiederherstellung über das Netz',
    title: 'Stell dein System wieder her.',
    lead: 'Wiederherstellungsabbilder, die du über das Netzwerk starten kannst, um Pulsar OS zurückzuholen. Lade eines herunter und prüfe es danach.'
  },
  notice: {
    title: 'NICHT herunterladen: GitHub-Actions-Build-Pipeline wird getestet',
    body: 'Diese Pulsar OS 2.0 Preview-Builds dürfen NICHT heruntergeladen werden. Wir testen derzeit unsere Build-Pipeline in GitHub Actions mit neuen Änderungen und internen Tests — diese Abbilder sind nicht einsatzbereit.',
    bodyRecovery: 'Diese Pulsar OS 2.0 Preview-Wiederherstellungsabbilder dürfen NICHT heruntergeladen werden. Wir testen derzeit unsere Build-Pipeline in GitHub Actions.',
    archive:
      'Alle hier aufgeführten Builds sind alte Versionen vor 2.0 und werden von <a href="https://archive.org/download/pulsaros-os-isos" target="_blank" rel="noopener">archive.org/download/pulsaros-os-isos</a> heruntergeladen. Von der Nutzung alter ISOs wird abgeraten.',
    follow: 'Du möchtest den Fortschritt von 2.0 verfolgen? Komm hier dazu:',
    followRecovery: 'Für Neuigkeiten zu 2.0 komm hier dazu:',
    discord: 'Discord &rarr; link.inled.es/discord',
    telegram: 'Telegram &rarr; link.inled.es/telegram'
  },
  sections: {
    chooseEdition: 'Edition wählen',
    chooseDownload: 'Wählen und herunterladen',
    chooseRecovery: 'Wiederherstellungsabbilder',
    checkDownload: 'Prüfe immer deinen Download',
    sizesIsos: 'Größen und Prüfsummen stammen aus isos.json',
    sizesReleases: 'Größen und Prüfsummen stammen aus releases.json'
  },
  dino: {
    label: 'Spiel, während du wartest',
    title: 'Chrome-Dino-Spiel — Leertaste zum Starten'
  },
  verifier: {
    title: 'Prüfe, ob deine Datei beschädigt ist',
    lead: 'Wähle das heruntergeladene Abbild und dann die Datei. Es dauert nur einen Moment.',
    leadRecovery: 'Wähle das heruntergeladene Wiederherstellungsabbild und dann die Datei.',
    privacyStrong: 'Keine Sorge um Privatsphäre oder Datenvolumen.',
    privacyBody:
      'Deine Datei wird nie ins Internet hochgeladen, es wird nichts an uns gesendet und es wird kein zusätzliches Datenvolumen verbraucht. Die SHA-256-Prüfsumme wird vollständig in deinem Browser berechnet.',
    step1: 'Wähle das heruntergeladene Abbild',
    step2: 'Wähle die Datei aus deinen Downloads',
    dropTitle: 'Hier klicken und die heruntergeladene Datei wählen',
    dropSub: 'Du kannst die Datei auch in dieses Feld ziehen.',
    change: 'Ändern'
  },
  runtime: {
    editionsAvailable: '{n} Editionen verfügbar',
    sizeUnknown: 'Größe unbekannt',
    oldBuild: 'Alte Version',
    notPublished: 'noch nicht veröffentlicht',
    downloadIso: 'ISO herunterladen',
    downloadDisabled: 'Download deaktiviert (Pipeline-Tests)',
    downloadRecovery: 'Wiederherstellung herunterladen',
    howToFlash: 'So schreibst du sie →',
    noIsoImages: 'Für diese Version wurden noch keine ISO-Abbilder veröffentlicht.',
    noRecoveryImages: 'Für diese Version wurden noch keine Wiederherstellungsabbilder veröffentlicht.',
    noChecksum: 'Für diesen Build wurde keine Prüfsumme veröffentlicht',
    verifyFailed: 'Datei konnte nicht geprüft werden',
    matchTitle: 'Prüfsumme stimmt',
    matchDetail: '{file} stimmt mit der offiziellen Prüfsumme überein ({want}).',
    mismatchTitle: 'Prüfsumme stimmt nicht',
    mismatchDetail:
      'Die Datei weicht von der veröffentlichten ab. Lade sie erneut herunter – bei der Übertragung kann sie beschädigt worden sein.',
    loadFailed: 'Die Versionsliste konnte nicht geladen werden ({message}). Bitte lade die Seite neu.',
    iso: 'ISO',
    recovery: 'Wiederherstellung',
    boot: 'Start'
  },
  modal: {
    kicker: 'Alter Build · vor 2.0',
    title: 'Bitte vor dem Download lesen',
    body: 'Du lädst einen alten Pulsar-OS-Build herunter, der vor 2.0 veröffentlicht wurde. Seitdem hat sich viel geändert und verbessert, das Erlebnis entspricht also nicht dem heutigen Pulsar OS.',
    li1: '<strong>Lies zuerst die USB-Anleitung.</strong> Folge <a href="{flash}" target="_blank" rel="noopener">den Schreibanweisungen</a>, bevor du das Abbild schreibst.',
    li2: '<strong>Schreibe das Abbild im DD-/Raw-Modus.</strong> Wähle in Rufus den <em>DD-Abbildmodus</em>, nicht den ISO-Modus.',
    li3: '<strong>balenaEtcher kann fehlschlagen</strong> bei diesen Abbildern. Nutze dann Rufus oder <code>dd</code>.',
    li4: '<strong>Prüfe den Download.</strong> Nutze den SHA-256-Prüfer unten auf dieser Seite. Er läuft vollständig in deinem Browser.',
    cancel: 'Abbrechen',
    skip: 'Warten überspringen und herunterladen',
    countdown: 'Dein Download startet automatisch in {n} Sekunde.',
    countdownPlural: 'Dein Download startet automatisch in {n} Sekunden.',
    starting: 'Download wird gestartet…'
  },
  flash: {
    eyebrow: 'Erste Schritte',
    title: 'Pulsar OS schreiben und starten.',
    lead: 'Alles, was du brauchst, um Pulsar OS auf einen USB-Stick zu bringen und zu nutzen – ohne technische Vorkenntnisse.',
    needTitle: 'Was du brauchst',
    needHead: 'Bevor du beginnst',
    needBody:
      'Einen USB-Stick mit <strong>mindestens 8 GB</strong> (der Inhalt wird gelöscht), die heruntergeladene Pulsar-OS-Datei und je nach Betriebssystem eine der Apps unten.',
    pickOs: 'Wähle dein Betriebssystem',
    winTag: 'Windows',
    winDesc:
      '<strong>Rufus</strong> ist eine kostenlose, schlanke App für Windows, die startfähige USB-Sticks in wenigen Klicks erstellt.',
    winSteps: [
      {
        title: 'Rufus herunterladen und öffnen',
        body: 'Hol es dir von <a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a> – keine Installation nötig, einfach die Datei starten.'
      },
      {
        title: 'USB-Stick anstecken',
        body: 'Rufus erkennt ihn automatisch. Prüfe, dass unter „Gerät“ das richtige Laufwerk gewählt ist.'
      },
      {
        title: 'Pulsar-OS-Datei wählen',
        body: 'Klicke auf „SELECT“ und wähle die heruntergeladene ISO- oder Wiederherstellungsdatei.'
      },
      {
        title: 'Schreiben starten',
        body: 'Lass alle anderen Einstellungen unverändert und klicke auf „START“. Warte, bis es fertig ist – das kann einige Minuten dauern.'
      }
    ],
    linuxTag: 'Linux',
    linuxDesc:
      '<strong>GNOME Disks</strong> ist auf den meisten Linux-Distributionen mit grafischem Desktop vorinstalliert.',
    linuxSteps: [
      {
        title: 'GNOME Disks öffnen',
        body: 'Suche im App-Menü nach „Laufwerke“ oder gib <code>gnome-disks</code> im Terminal ein.'
      },
      {
        title: 'USB-Stick auswählen',
        body: 'Klicke in der linken Seitenleiste auf den USB-Stick. Achte darauf, den richtigen zu wählen.'
      },
      {
        title: 'Abbild wiederherstellen',
        body: 'Klicke oben rechts auf das Menü (drei Punkte) und wähle „Laufwerksabbild wiederherstellen…“. Wähle deine Pulsar-OS-Datei und bestätige.'
      },
      {
        title: 'Warten, bis es fertig ist',
        body: 'Der Vorgang dauert einige Minuten. Wirf den USB-Stick danach sicher aus.'
      }
    ],
    macTag: 'macOS',
    macDesc:
      '<strong>balenaEtcher</strong> ist eine kostenlose App für macOS, die das Schreiben von USB-Sticks einfach und sicher macht.',
    macSteps: [
      {
        title: 'balenaEtcher herunterladen und öffnen',
        body: 'Hol es dir von <a href="https://etcher.balena.io" target="_blank" rel="noopener">etcher.balena.io</a>. Unter macOS musst du beim ersten Mal eventuell rechtsklicken → Öffnen, um Gatekeeper zu umgehen.'
      },
      {
        title: 'Pulsar-OS-Datei wählen',
        body: 'Klicke auf „Flash from file“ und wähle die heruntergeladene ISO- oder Wiederherstellungsdatei.'
      },
      {
        title: 'USB-Stick auswählen',
        body: 'Klicke auf „Select target“ und wähle deinen USB-Stick. Bestätige die Auswahl.'
      },
      {
        title: 'Schreiben!',
        body: 'Klicke auf „Flash!“ und warte. Eventuell wird dein Mac-Passwort verlangt. Schließe danach die App und wirf den USB-Stick aus.'
      }
    ],
    bootTitle: 'Vom USB-Stick starten',
    bootLead: 'Dein USB-Stick ist bereit – so startest du den Rechner davon.',
    bootSteps: [
      {
        title: 'USB-Stick anstecken',
        body: 'Lass ihn stecken und starte den Rechner neu.'
      },
      {
        title: 'Bootmenü öffnen',
        body: 'Sobald der Rechner startet (bevor das Betriebssystem lädt), drücke die Taste für das Bootmenü. Meist ist das <strong>F12</strong>, <strong>F2</strong>, <strong>Esc</strong> oder <strong>F10</strong> – je nach Hersteller. Im Abschnitt unten findest du die Taste für dein Modell.'
      },
      {
        title: 'USB-Stick auswählen',
        body: 'Wähle im Bootmenü mit den Pfeiltasten deinen USB-Stick und drücke Enter. Er erscheint oft unter dem Markennamen (z. B. „SanDisk“ oder „Kingston“) oder als „USB HDD“.'
      },
      {
        title: 'Pulsar OS im Live-Modus starten',
        body: 'Pulsar OS lädt vom USB-Stick. Du siehst einen Willkommensbildschirm – wähle „Pulsar OS testen“ oder „Live-Modus“, um alles auszuprobieren, ohne etwas am Rechner zu ändern. Wenn es dir gefällt, kannst du es später aus der Live-Sitzung installieren.'
      }
    ],
    liveTitle: 'Was ist der Live-Modus?',
    liveBody:
      'Im Live-Modus läuft Pulsar OS direkt vom USB-Stick, ohne etwas zu installieren. Deine Dateien und Einstellungen bleiben auf dem Stick und die Festplatte des Rechners wird nicht angefasst. So kannst du Pulsar OS gefahrlos ausprobieren.',
    aiTitle: 'Finde die Taste für dein Bootmenü',
    aiDesc: 'Du weißt nicht, welche Taste du drücken musst? Gib unten dein Modell ein, wir suchen es für dich.',
    aiPlaceholder: 'z. B. Dell Inspiron 15, Lenovo ThinkPad X1, HP Pavilion...',
    aiButton: 'Suchen',
    aiHint: 'Öffnet eine Google-Suche mit der Antwort für dein Modell.',
    aiQuery: 'wie öffne ich das bootmenü bei {model} schritt für schritt'
  }
};

const dicts: Record<Lang, Dict> = { en, es, fr, it, de };

export function getDict(lang: Lang): Dict {
  return dicts[lang] ?? dicts.en;
}

export function interpolate(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match
  );
}

/** Prefix a root-relative path with the language prefix. English stays clean. */
export function localePath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** Strip a leading locale prefix from a URL pathname. */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(es|fr|it|de)(\/.*)?$/);
  if (!match) return pathname;
  const rest = match[2] || '/';
  return rest === '' ? '/' : rest;
}
