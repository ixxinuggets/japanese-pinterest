import { JapanesePin } from '../types';

export const JAPANESE_PINS: JapanesePin[] = [
  {
    id: 'hiroshima-bomba-atomica-1945',
    accessionNumber: 'JP-POL-01',
    title: 'La bomba atómica de Hiroshima (6 de agosto de 1945)',
    japaneseTitle: '広島市への原子爆弾投下',
    romaji: 'Hiroshima-shi e no Genshi Bakudan Tōka',
    category: 'Política y Sociedad',
    era: 'Shōwa (1926–1989)',
    region: 'Hiroshima y Chūgoku',
    year: '6 de agosto de 1945',
    numericYear: 1945,
    location: 'Hiroshima, Prefectura de Hiroshima',
    authorOrMaker: 'Decisión militar de EE. UU. · Testimonios Hibakusha',
    mediumOrType: 'Fotografía documental de archivo de 1945',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/pol_hiroshima_1945_archive_1797595076602.jpg',
    svgVariant: 'itsukushima',
    summary:
      'El primer ataque nuclear de la historia destruyó el 69 % de los edificios de Hiroshima, causó unas 140.000 muertes en 1945 y precipitó el fin de la guerra.',
    historicalContext: [
      'Tras el rechazo del ultimátum de la Declaración de Potsdam de julio de 1945 y la negativa del gobierno militar japonés a rendirse incondicionalmente, el presidente estadounidense Harry S. Truman autorizó el uso del arma desarrollada en secreto por el Proyecto Manhattan. A las 08:15 de la mañana del 6 de agosto de 1945, el bombardero B-29 Enola Gay lanzó la bomba de uranio "Little Boy" sobre el centro de Hiroshima, detonando a 600 metros de altitud sobre el Hospital Shima.',
      'La bola de fuego alcanzó miles de grados centígrados y la onda expansiva arrasó instantáneamente todo en un radio de dos kilómetros: entre 70.000 y 80.000 personas murieron en el acto y la cifra ascendió a unas 140.000 al cierre de 1945 debido a quemaduras y radiación aguda, además de los efectos a largo plazo sufridos durante décadas por los supervivientes (hibakusha).',
      'Tres días después, el 9 de agosto, una segunda bomba cayó sobre Nagasaki coincidiendo con la entrada soviética en Manchuria. Políticamente, el desastre de Hiroshima marcó el nacimiento de la era atómica y llevó a que Japón adoptara más tarde los Tres Principios Antinucleares (no poseer, no fabricar y no permitir armas nucleares en su territorio), impulsados por la organización hibakusha Nihon Hidankyō, galardonada con el Premio Nobel de la Paz en 2024.'
    ],
    curatorialNote:
      'Las sombras de personas y escaleras quedaron impresas literalmente por la radiación térmica sobre los escalones de piedra del Banco Sumitomo en Hiroshima.',
    archivalDetails: [
      { label: 'Fecha y hora exacta', value: '6 de agosto de 1945 a las 08:15:17 h' },
      { label: 'Arma y potencia', value: 'Bomba de uranio-235 "Little Boy" (~15 kilotones)' },
      { label: 'Impacto humano', value: '~140.000 víctimas en 1945 (sobre ~350.000 hab.)' },
      { label: 'Consecuencia política', value: 'Fin de la II Guerra Mundial y Tres Principios Antinucleares' }
    ],
    externalResources: [
      {
        title: 'Bombardeos atómicos de Hiroshima y Nagasaki',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Bombardeos_at%C3%B3micos_de_Hiroshima_y_Nagasaki',
        description: 'Cronología política y militar completa, cifras verificadas y consecuencias.',
        language: 'ES'
      },
      {
        title: 'Archivo del Museo Memorial de la Paz de Hiroshima',
        source: 'Hiroshima Peace Memorial Museum',
        url: 'https://hpmmuseum.jp/?lang=eng',
        description: 'Base de datos con objetos reales, fotografías de agosto de 1945 y testimonios hibakusha.',
        language: 'EN'
      },
      {
        title: 'Fotografías históricas de agosto de 1945 en Wikimedia',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Atomic_bombing_of_Hiroshima',
        description: 'Placas reales tomadas tras el bombardeo por fotógrafos japoneses y aliados.',
        language: 'EN'
      },
      {
        title: 'Nihon Hidankyō (Premio Nobel de la Paz 2024)',
        source: 'The Nobel Prize',
        url: 'https://www.nobelprize.org/prizes/peace/2024/nihon-hidankyo/facts/',
        description: 'Historia del movimiento político y pacifista de supervivientes de Hiroshima y Nagasaki.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'rendicion-1945-gyokuon-hoso',
    accessionNumber: 'JP-POL-02',
    title: '15 de agosto de 1945: la emisión por radio que puso fin a la guerra',
    japaneseTitle: '玉音放送と日本の降伏',
    romaji: 'Gyokuon-hōsō to Nihon no Kōfuku',
    category: 'Política y Sociedad',
    era: 'Shōwa (1926–1989)',
    region: 'Tokio y Kantō',
    year: '15 ago – 2 sep 1945',
    numericYear: 1945,
    location: 'Tokio y Bahía de Tokio (USS Missouri)',
    authorOrMaker: 'Emperador Hirohito & Gabinete Suzuki',
    mediumOrType: 'Fotografía periodística de agosto de 1945',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/pol_1945_postwar_tokyo_radio_1797595078466.jpg',
    svgVariant: 'samurai_portrait',
    summary:
      'Por primera vez en la historia, la población japonesa escuchó la voz del emperador por radio anunciando la aceptación de la Declaración de Potsdam tras Hiroshima.',
    historicalContext: [
      'Tras los bombardeos de Hiroshima y Nagasaki y la ofensiva soviética en Manchuria, el Consejo Supremo de Guerra japonés quedó dividido en un empate político entre continuar la guerra o rendirse. En la madrugada del 10 y el 14 de agosto de 1945, el emperador Hirohito intervino directamente rompiendo el empate a favor de aceptar los términos aliados.',
      'La noche del 14 de agosto, un grupo de oficiales del ejército intentó dar un golpe de Estado (el Incidente Kyūjō) asaltando el Palacio Imperial para destruir los discos de vinilo grabados con el discurso de rendición. El golpe fracasó y a las 12:00 del mediodía del 15 de agosto de 1945 se emitió el Gyokuon-hōsō ("Transmisión de la Voz de Jade") en toda la nación.',
      'El 2 de septiembre de 1945, el ministro de Exteriores Mamoru Shigemitsu firmó el Acta de Rendición formal a bordo del acorazado USS Missouri en la bahía de Tokio, dando paso a la ocupación aliada encabezada por el general Douglas MacArthur.'
    ],
    curatorialNote:
      'El discurso estaba redactado en japonés cortesano clásico, por lo que muchos ciudadanos solo comprendieron el anuncio cuando el locutor lo explicó después.',
    archivalDetails: [
      { label: 'Emisión radiofónica', value: '15 de agosto de 1945, 12:00 h (NHK)' },
      { label: 'Firma oficial', value: '2 de septiembre de 1945 en el USS Missouri' },
      { label: 'Crisis interna', value: 'Intento de golpe militar Kyūjō la noche previa' },
      { label: 'Consecuencia', value: 'Fin de la II Guerra Mundial e inicio de la ocupación' }
    ],
    externalResources: [
      {
        title: 'Gyokuon-hōsō: el discurso de rendición de 1945',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Gyokuon-h%C5%8Ds%C5%8D',
        description: 'Texto completo, intento de golpe de Estado y reacción popular.',
        language: 'ES'
      },
      {
        title: 'Rendición de Japón y firma en la bahía de Tokio',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Rendici%C3%B3n_de_Jap%C3%B3n',
        description: 'Detalles diplomáticos de agosto y septiembre de 1945.',
        language: 'ES'
      },
      {
        title: 'Fotografías de 1945 en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Surrender_of_Japan',
        description: 'Imágenes reales de la firma en el USS Missouri y las calles de Tokio.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'constitucion-1947-dieta-nacional',
    accessionNumber: 'JP-POL-03',
    title: 'La Constitución de 1947 y el Artículo 9: democracia y renuncia a la guerra',
    japaneseTitle: '日本国憲法と国会議事堂',
    romaji: 'Nihonkoku Kenpō to Kokkai Gijidō',
    category: 'Política y Sociedad',
    era: 'Shōwa (1926–1989)',
    region: 'Tokio y Kantō',
    year: 'Promulgada 1946 · En vigor 1947',
    numericYear: 1947,
    location: 'Dieta Nacional, Nagatachō, Tokio',
    authorOrMaker: 'Dieta Nacional de Japón (1947)',
    mediumOrType: 'Fotografía arquitectónica de la sede parlamentaria',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/pol_national_diet_tokyo_1797595077195.jpg',
    svgVariant: 'tokyo_station',
    summary:
      'En vigor desde el 3 de mayo de 1947, trasladó la soberanía del emperador al pueblo, instauró el sufragio femenino y no ha sido enmendada ni una sola vez.',
    historicalContext: [
      'Finalizada la guerra, la Constitución Meiji de 1889 fue sustituida por una nueva carta magna redactada durante la ocupación aliada y debatida en la Dieta Nacional (inaugurada en 1936 en Nagatachō). En abril de 1946 las mujeres japonesas votaron por primera vez en unas elecciones generales, eligiendo a 39 diputadas al Parlamento.',
      'Entró en vigor el 3 de mayo de 1947 convirtiendo al emperador en un símbolo del Estado sin poder político y reconociendo derechos civiles plenos, libertad de prensa, igualdad ante la ley y autonomía parlamentaria.',
      'Su cláusula más célebre y debatida es el Artículo 9, por el cual el pueblo japonés "renuncia para siempre a la guerra como derecho soberano de la nación". A día de hoy sigue siendo una de las constituciones más longevas del mundo sin haber sufrido jamás una enmienda formal.'
    ],
    curatorialNote:
      'Desde 1947 no se ha modificado ni una sola palabra del texto constitucional, pese a los debates políticos periódicos sobre el Artículo 9.',
    archivalDetails: [
      { label: 'Entrada en vigor', value: '3 de mayo de 1947 (Día de la Constitución)' },
      { label: 'Hito electoral', value: 'Sufragio femenino ejercido en abril de 1946' },
      { label: 'Artículo 9', value: 'Renuncia constitucional a la guerra' },
      { label: 'Sede legislativa', value: 'Edificio de la Dieta Nacional (Nagatachō, Tokio)' }
    ],
    externalResources: [
      {
        title: 'Constitución de Japón de 1947',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Constituci%C3%B3n_de_Jap%C3%B3n',
        description: 'Análisis del Artículo 9, soberanía popular y reformas de posguerra.',
        language: 'ES'
      },
      {
        title: 'Historia del edificio de la Dieta Nacional',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Edificio_de_la_Dieta_Nacional',
        description: 'Construcción entre 1920 y 1936 exclusivamente con materiales japoneses.',
        language: 'ES'
      },
      {
        title: 'Nacimiento de la Constitución (Biblioteca Nacional)',
        source: 'National Diet Library',
        url: 'https://www.ndl.go.jp/constitution/e/index.html',
        description: 'Documentos originales digitalizados de 1946–1947.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'protestas-anpo-1960',
    accessionNumber: 'JP-POL-04',
    title: 'Las Protestas Anpo (1960): millones de ciudadanos frente al Parlamento',
    japaneseTitle: '1960年安保闘争',
    romaji: 'Sen-kyūhyaku-rokujū-nen Anpo Tōsō',
    category: 'Política y Sociedad',
    era: 'Shōwa (1926–1989)',
    region: 'Tokio y Kantō',
    year: 'Mayo – Junio de 1960',
    numericYear: 1960,
    location: 'Exterior de la Dieta Nacional, Tokio',
    authorOrMaker: 'Movimientos cívicos, sindicatos y estudiantes Zengakuren',
    mediumOrType: 'Fotoperiodismo histórico de 1960',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/pol_anpo_1960_diet_protest_1797595078635.jpg',
    svgVariant: 'tokyo_station',
    summary:
      'La mayor movilización política de la historia moderna de Japón contra la renovación del tratado militar con EE. UU., que forzó la dimisión del primer ministro Kishi.',
    historicalContext: [
      'En mayo de 1960, el gobierno conservador del primer ministro Nobusuke Kishi forzó la ratificación parlamentaria del revisado Tratado de Seguridad y Cooperación Mutua entre Estados Unidos y Japón (abreviado Anpo), expulsando a la oposición del hemiciclo mediante policía en una sesión de medianoche.',
      'La maniobra desató la mayor ola de movilizaciones cívicas de la historia contemporánea japonesa: cientos de miles de personas —sindicatos, estudiantes universitarios, profesores, amas de casa y comerciantes— rodearon la Dieta Nacional durante semanas, acompañadas por huelgas generales de millones de trabajadores en todo el país.',
      'Aunque el tratado entró en vigor automáticamente el 19 de junio de 1960, la presión callejera obligó a cancelar la visita oficial del presidente estadounidense Dwight D. Eisenhower y forzó la dimisión de Kishi en julio. Su sucesor, Hayato Ikeda, giró la política nacional hacia el consenso y el "Plan de Duplicación de Ingresos".'
    ],
    curatorialNote:
      'Las protestas de 1960 consolidaron el activismo cívico japonés y redirigieron al país hacia el crecimiento económico de los años sesenta.',
    archivalDetails: [
      { label: 'Clímax político', value: 'Mayo y junio de 1960 en Nagatachō, Tokio' },
      { label: 'Participación', value: 'Huelgas generales de ~5,6 millones de personas' },
      { label: 'Consecuencia', value: 'Dimisión del primer ministro Nobusuke Kishi' },
      { label: 'Giro político', value: 'Plan económico de Hayato Ikeda (1960)' }
    ],
    externalResources: [
      {
        title: 'Protestas Anpo de 1960: historia política',
        source: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Anpo_protests',
        description: 'Crónica detallada de las sesiones parlamentarias, las marchas y sus consecuencias.',
        language: 'EN'
      },
      {
        title: 'Tratado de Seguridad entre EE. UU. y Japón',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Tratado_de_Seguridad_y_Cooperaci%C3%B3n_Mutua_entre_Estados_Unidos_y_Jap%C3%B3n',
        description: 'Contenido del acuerdo de 1951 y su polémica renovación de 1960.',
        language: 'ES'
      },
      {
        title: 'Archivo fotográfico de 1960 en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Anpo_protests',
        description: 'Fotografías de prensa reales de las manifestaciones en Tokio.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'restauracion-meiji-1868',
    accessionNumber: 'JP-POL-05',
    title: 'La Restauración Meiji (1868): abolición del shogunato y Estado moderno',
    japaneseTitle: '明治維新と五箇条の御誓文',
    romaji: 'Meiji Ishin to Gokajō no Goseimon',
    category: 'Política y Sociedad',
    era: 'Meiji & Taishō (1868–1926)',
    region: 'Tokio y Kantō',
    year: '1868 – Constitución de 1889',
    numericYear: 1868,
    location: 'Palacio Imperial de Tokio (antiguo Castillo Edo)',
    authorOrMaker: 'Emperador Meiji y estadistas de Satsuma-Chōshū',
    mediumOrType: 'Fotografía archivística de época Meiji',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/pol_meiji_palace_1868_1797595078801.jpg',
    svgVariant: 'kinkakuji',
    summary:
      'En pocos años, Japón disolvió los dominios feudales samuráis, trasladó la capital de Kioto a Tokio y creó un Parlamento y sistema educativo nacional.',
    historicalContext: [
      'En enero de 1868, tras la renuncia del último shōgun Tokugawa Yoshinobu y la guerra civil Boshin, el joven emperador Meiji promulgó la Carta de Juramento de cinco artículos prometiendo asambleas deliberativas y la abolición de "las malas costumbres del pasado". La corte se trasladó al antiguo castillo del shōgun en Edo, rebautizada como Tokio ("Capital del Este").',
      'Entre 1869 y 1877 el nuevo gobierno central ejecutó una de las transformaciones políticas más rápidas de la historia mundial: abolió los más de 260 feudos han sustituyéndolos por prefecturas modernas, eliminó el sistema de castas legales, disolvió los privilegios militares samuráis e instauró el servicio militar universal y la educación pública obligatoria.',
      'El proceso culminó políticamente en 1889 con la Constitución del Imperio del Japón, el primer sistema parlamentario constitucional de Asia Oriental, que sentó las bases de la industrialización y el poder estatal japonés del siglo XX.'
    ],
    curatorialNote:
      'La rebelión de Satsuma de 1877 encabezada por Saigō Takamori fue el último alzamiento armado samurái contra el nuevo Estado central.',
    archivalDetails: [
      { label: 'Inicio político', value: '3 de enero de 1868 (Carta de Juramento en abril)' },
      { label: 'Reforma territorial', value: 'Abolición de feudos por prefecturas (1871)' },
      { label: 'Carta Magna', value: 'Constitución Meiji promulgada en 1889' },
      { label: 'Cambio de sede', value: 'Traslado imperial de Kioto a Tokio (1868)' }
    ],
    externalResources: [
      {
        title: 'Restauración Meiji: causas y reformas políticas',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Restauraci%C3%B3n_Meiji',
        description: 'Análisis del fin del shogunato, la Guerra Boshin y las reformas estatales.',
        language: 'ES'
      },
      {
        title: 'Fotografías históricas de Nijūbashi y el Palacio Imperial',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Nijubashi',
        description: 'Archivo visual del siglo XIX en Tokio.',
        language: 'EN'
      },
      {
        title: 'Constitución del Imperio del Japón (1889)',
        source: 'Britannica',
        url: 'https://www.britannica.com/event/Meiji-Restoration',
        description: 'Contexto político, diplomático y social de la era Meiji.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'barcos-negros-uraga-1853',
    accessionNumber: 'JP-POL-06',
    title: 'Los Barcos Negros en Uraga (1853): fin político del aislamiento Sakoku',
    japaneseTitle: '黒船来航と日米和親条約',
    romaji: 'Kurofune Raikō to Nichibei Washin Jōyaku',
    category: 'Política y Sociedad',
    era: 'Edo (1603–1868)',
    region: 'Tokio y Kantō',
    year: '1853 – 1854',
    numericYear: 1853,
    location: 'Bahía de Uraga y Yokohama (Kanagawa)',
    authorOrMaker: 'Comodoro Matthew C. Perry y Shogunato Tokugawa',
    mediumOrType: 'Fotografía marítima histórica del siglo XIX',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/pol_uraga_1853_kurofune_1797595077922.jpg',
    svgVariant: 'ukiyoe',
    summary:
      'La llegada de buques de vapor armados en 1853 obligó al shogunato a firmar tratados de apertura tras 220 años de aislamiento, desencadenando su caída política.',
    historicalContext: [
      'Desde la década de 1630, el shogunato Tokugawa mantuvo la política exterior de sakoku ("país cerrado"), prohibiendo la entrada de extranjeros y limitando el comercio exterior únicamente a comerciantes neerlandeses y chinos en el enclave de Dejima (Nagasaki).',
      'El 8 de julio de 1853, cuatro buques de guerra estadounidenses —dos de ellos fragatas de vapor negras nunca vistas en la bahía de Edo— al mando del comodoro Matthew Perry fondearon frente a Uraga exigiendo la apertura de puertos diplomáticos y comerciales. Incapaz de igualar su potencia de fuego, el shogunato rompió el consenso político interno y firmó en 1854 la Convención de Kanagawa.',
      'La firma posterior de los llamados "Tratados Desiguales" de 1858 desató una profunda crisis de legitimidad contra los Tokugawa bajo el lema político Sonnō jōi ("Reverenciar al Emperador, expulsar a los bárbaros"), precipitando en solo quince años el fin del régimen feudal.'
    ],
    curatorialNote:
      'Por primera vez en dos siglos, el shōgun tuvo que consultar por escrito la opinión de todos los señores feudales (daimyō), evidenciando su debilidad política.',
    archivalDetails: [
      { label: 'Desembarco inicial', value: '8 de julio de 1853 en la bahía de Uraga' },
      { label: 'Acuerdo clave', value: 'Tratado de Kanagawa (31 de marzo de 1854)' },
      { label: 'Fin del régimen', value: 'Abrió 220 años de aislamiento sakoku' },
      { label: 'Puerto resultante', value: 'Apertura de Shimoda, Hakodate y luego Yokohama' }
    ],
    externalResources: [
      {
        title: 'Barcos Negros (Kurofune) y Tratado de Kanagawa',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Barcos_Negros',
        description: 'Detalles de la expedición de Perry en 1853 y la crisis del shogunato.',
        language: 'ES'
      },
      {
        title: 'Historia del aislamiento Sakoku en Japón',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Sakoku',
        description: 'Cómo funcionó el control fronterizo de 1633 a 1853.',
        language: 'ES'
      },
      {
        title: 'Archivo fotográfico de Yokohama en el siglo XIX',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Yokohama_in_the_19th_century',
        description: 'Primeras imágenes portuarias tras la apertura comercial.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'hiroshima-genbaku-reconstruccion',
    accessionNumber: 'JP-REAL-07',
    title: 'Hiroshima después de 1945: Cúpula Genbaku, tranvías y árboles hibakujumoku',
    japaneseTitle: '広島平和記念碑と復興',
    romaji: 'Hiroshima Heiwa Kinenhi to Fukkō',
    category: 'Hechos Reales',
    era: 'Shōwa (1926–1989)',
    region: 'Hiroshima y Chūgoku',
    year: '1945 – Actualidad',
    numericYear: 1946,
    location: 'Parque Memorial de la Paz, Hiroshima',
    authorOrMaker: 'Arq. Jan Letzel (1915) · Reconstrucción ciudadana',
    mediumOrType: 'Fotografía documental arquitectónica actual',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_hiroshima_genbaku_dome_1797594797421.jpg',
    svgVariant: 'itsukushima',
    summary:
      'Pese al pronóstico de que nada crecería en 75 años, los tranvías volvieron a circular a los 3 días y 160 árboles rebrotaron junto a la Cúpula preservada.',
    historicalContext: [
      'Aunque los ingenieros y autoridades temieron inicialmente que Hiroshima quedara inhabitable durante décadas tras el bombardeo del 6 de agosto de 1945, la reconstrucción ciudadana comenzó de inmediato. Solo 72 horas después de la detonación, el 9 de agosto de 1945, trabajadores y vecinos lograron reparar parte del tendido eléctrico y reabrir el primer tramo de tranvía.',
      'En otoño e invierno rebrotaron alrededor de 160 árboles dentro de un radio de dos kilómetros del hipocentro —conocidos como hibakujumoku ("árboles supervivientes a la bomba")—, entre ellos sauces, eucaliptos, ginkgos y cerezos que siguen vivos hoy debidamente catalogados.',
      'La ciudad decidió conservar intactas las ruinas del Salón de Promoción Industrial (Cúpula Genbaku) como monumento permanente a la paz (Patrimonio UNESCO desde 1996), rodeadas por el Parque Memorial proyectado por el arquitecto Kenzō Tange.'
    ],
    curatorialNote:
      'Dos de los tranvías históricos que sobrevivieron al bombardeo de 1945 siguen circulando ocasionalmente por las calles de Hiroshima.',
    archivalDetails: [
      { label: 'Reactivación urbana', value: 'Tranvías operativos el 9 de agosto de 1945' },
      { label: 'Árboles vivos', value: '~160 árboles hibakujumoku catalogados en la ciudad' },
      { label: 'Diseño del parque', value: 'Arquitecto Kenzō Tange (inaugurado 1955)' },
      { label: 'Reconocimiento', value: 'Patrimonio de la Humanidad UNESCO (1996)' }
    ],
    externalResources: [
      {
        title: 'Monumentos de la Paz de Hiroshima (Genbaku Dome)',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Monumento_de_la_Paz_de_Hiroshima',
        description: 'Historia del edificio de 1915, los debates ciudadanos y la conservación.',
        language: 'ES'
      },
      {
        title: 'Árboles Hibakujumoku supervivientes de 1945',
        source: 'UNITAR / Green Legacy Hiroshima',
        url: 'https://unitar.org/sustainable-development-goals/peace/our-portfolio/green-legacy-hiroshima',
        description: 'Proyecto internacional que distribuye semillas reales de los árboles supervivientes.',
        language: 'EN'
      },
      {
        title: 'Expediente oficial UNESCO de Hiroshima',
        source: 'UNESCO World Heritage',
        url: 'https://whc.unesco.org/es/list/775',
        description: 'Criterios históricos y protección internacional del Memorial de la Paz.',
        language: 'ES'
      }
    ]
  },
  {
    id: 'shibuya-scramble-crossing',
    accessionNumber: 'JP-REAL-02',
    title: 'El cruce de Shibuya: 3.000 personas por ciclo verde',
    japaneseTitle: '渋谷スクランブル交差点',
    romaji: 'Shibuya Sukuranburu Kōsaten',
    category: 'Vida Urbana',
    era: 'Japón Actual',
    region: 'Tokio y Kantō',
    year: 'Desde 1973 · Actualidad',
    numericYear: 1973,
    location: 'Shibuya, Tokio',
    authorOrMaker: 'Urbanismo Metropolitano de Tokio',
    mediumOrType: 'Fotografía documental de vida urbana',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_shibuya_crossing_tokyo_1797594543325.jpg',
    svgVariant: 'tokyo_station',
    summary:
      'El paso peatonal más transitado del mundo: hasta 3.000 personas cruzan simultáneamente sin colisionar cada vez que cambia el semáforo.',
    historicalContext: [
      'Situado frente a la salida Hachikō de la estación de Shibuya, este cruce diagonal (scramble crossing) se estableció en 1973 para absorber el flujo masivo de viajeros que convergían desde varias líneas ferroviarias y grandes almacenes.',
      'En horas punta, entre 2.500 y 3.000 peatones cruzan a la vez en todas direcciones durante los 45 segundos de luz verde, superando el medio millón de personas al día. A pesar de la densidad, la coordinación visual y el respeto tácito por la trayectoria ajena permiten que la multitud fluya casi sin rozarse.',
      'Lo que comenzó como una solución práctica de ingeniería vial para evitar cuellos de botella en las aceras se transformó en un fenómeno social y en el icono urbano más fotografiado del Japón contemporáneo.'
    ],
    curatorialNote:
      'El sistema de semáforos detiene simultáneamente todo el tráfico rodado de las cinco vías que confluyen en la plaza.',
    archivalDetails: [
      { label: 'Flujo estimado', value: 'Hasta 3.000 personas por ciclo · ~500.000 diarias' },
      { label: 'Inauguración', value: '1973 como cruce diagonal integral' },
      { label: 'Ubicación exacta', value: 'Frente a la estación JR Shibuya, Tokio' },
      { label: 'Fenómeno', value: 'Auto-organización peatonal sin barreras físicas' }
    ],
    externalResources: [
      {
        title: 'Cruce de Shibuya: datos y funcionamiento real',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Cruce_de_Shibuya',
        description: 'Historia del cruce desde 1973, cifras de tráfico peatonal y cultura urbana.',
        language: 'ES'
      },
      {
        title: 'Galería de fotografías reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Shibuya_Crossing',
        description: 'Fotografías documentales libres tomadas desde distintos ángulos y épocas.',
        language: 'EN'
      },
      {
        title: 'Guía de Shibuya y su desarrollo urbano',
        source: 'Japan-Guide',
        url: 'https://www.japan-guide.com/e/e3007.html',
        description: 'Contexto comercial y ferroviario del distrito de Shibuya.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'hachiko-historia-real',
    accessionNumber: 'JP-REAL-03',
    title: 'Hachikō: la historia real de los nueve años de espera',
    japaneseTitle: '忠犬ハチ公',
    romaji: 'Chūken Hachikō',
    category: 'Hechos Reales',
    era: 'Shōwa (1926–1989)',
    region: 'Tokio y Kantō',
    year: '1924 – 1935',
    numericYear: 1925,
    location: 'Estación de Shibuya, Tokio',
    authorOrMaker: 'Hidesaburō Ueno & escultor Takeshi Andō',
    mediumOrType: 'Fotografía urbana documental',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_hachiko_statue_shibuya_1797594545588.jpg',
    svgVariant: 'samurai_portrait',
    summary:
      'El perro akita que esperó cada tarde durante casi diez años frente a la estación de Shibuya tras la muerte súbita de su dueño en 1925.',
    historicalContext: [
      'En 1924, el profesor de ingeniería agrícola Hidesaburō Ueno adoptó a Hachikō, un cachorro de raza akita nacido en Ōdate. Cada mañana el perro acompañaba al profesor hasta la estación de Shibuya y regresaba puntual a las cinco de la tarde para recibirlo.',
      'El 21 de mayo de 1925, Ueno sufrió una hemorragia cerebral mortal mientras impartía clase en la Universidad Imperial de Tokio. Desde aquel día, y durante 9 años, 9 meses y 15 días consecutivos hasta su propia muerte en marzo de 1935, Hachikō acudió cada tarde a la estación a esperar el tren.',
      'Su caso conmovió al país cuando un reportaje del diario Asahi Shimbun en 1932 reveló su historia. La estatua original de 1934 fue fundida por necesidad de metal durante la Segunda Guerra Mundial, y en 1948 Takeshi Andō —hijo del escultor original— realizó la escultura actual, convertida en el punto de encuentro más famoso de Tokio.'
    ],
    curatorialNote:
      'El cuerpo disecado de Hachikō se conserva realmente en el Museo Nacional de Naturaleza y Ciencia de Ueno, Tokio.',
    archivalDetails: [
      { label: 'Nacimiento y muerte', value: '10 de noviembre de 1923 – 8 de marzo de 1935' },
      { label: 'Tiempo de espera', value: 'Casi 10 años continuados en la estación' },
      { label: 'Causa de su dueño', value: 'Fallecimiento del Prof. Hidesaburō Ueno (1925)' },
      { label: 'Conservación', value: 'Museo Nacional de Naturaleza y Ciencia (Ueno)' }
    ],
    externalResources: [
      {
        title: 'Hachikō: biografía real verificada',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Hachik%C5%8D',
        description: 'Fechas exactas, fotografías de época de Hachikō en vida y legado cultural.',
        language: 'ES'
      },
      {
        title: 'Fotografías históricas de Hachikō en Wikimedia',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Hachik%C5%8D',
        description: 'Imágenes reales de 1934 y de la estatua en distintas décadas.',
        language: 'EN'
      },
      {
        title: 'Museo Nacional de Naturaleza y Ciencia de Tokio',
        source: 'National Museum of Nature and Science',
        url: 'https://www.kahaku.go.jp/english/',
        description: 'Institución donde reposan los restos preservados de Hachikō.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'aeropuerto-kansai-isla-artificial',
    accessionNumber: 'JP-REAL-04',
    title: 'Aeropuerto de Kansai: isla artificial antisísmica en la bahía de Osaka',
    japaneseTitle: '関西国際空港の人工島',
    romaji: 'Kansai Kokusai Kūkō no Jinkōtō',
    category: 'Ingeniería',
    era: 'Japón Actual',
    region: 'Kioto y Kansai',
    year: 'Inaugurado en 1994',
    numericYear: 1994,
    location: 'Bahía de Osaka, Prefectura de Osaka',
    authorOrMaker: 'Renzo Piano & Ingeniería Civil Marítima',
    mediumOrType: 'Fotografía aérea documental',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_kansai_airport_island_1797594798349.jpg',
    svgVariant: 'tokyo_station',
    summary:
      'Construido en medio del mar con 180 millones de m³ de roca; soportó sin daños el terremoto de Kobe de 1995 y ajusta su altura con gatos hidráulicos.',
    historicalContext: [
      'Ante la falta de espacio llano alrededor de Osaka y las protestas vecinales por el ruido nocturno, Japón decidió construir en 1987 un aeropuerto completo en medio de la bahía de Osaka, a 5 km de la costa y sobre aguas de 18 metros de profundidad. Para formar la primera isla artificial de 4 km de largo se vertieron más de 180 millones de metros cúbicos de roca excavada de tres montañas.',
      'El 17 de enero de 1995, apenas cuatro meses después de inaugurarse, el devastador terremoto de Kobe (magnitud 6,9) sacudió la región a solo 20 kilómetros del aeropuerto: la isla artificial no sufrió ni un solo vidrio roto ni daños en las pistas gracias a sus juntas flexibles y columnas cimentadas sobre capas comprimidas.',
      'Debido a que la arcilla blanda del fondo marino se asienta gradualmente, la terminal de 1,7 kilómetros proyectada por Renzo Piano descansa sobre 900 columnas equipadas con gatos hidráulicos reales que permiten elevar y nivelar el edificio milímetro a milímetro.'
    ],
    curatorialNote:
      'Cada una de las 900 columnas de la terminal incorpora placas metálicas intercambiables para corregir los desniveles del lecho marino.',
    archivalDetails: [
      { label: 'Inauguración real', value: '4 de septiembre de 1994 (Isla I)' },
      { label: 'Superficie artificial', value: '4 km × 1,25 km (ampliada con Isla II en 2007)' },
      { label: 'Prueba sísmica', value: 'Terremoto de Kobe 1995 sin daños estructurales' },
      { label: 'Nivelación activa', value: '900 pilares con sistema de gatos hidráulicos' }
    ],
    externalResources: [
      {
        title: 'Aeropuerto Internacional de Kansai: ingeniería e historia',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Aeropuerto_Internacional_de_Kansai',
        description: 'Detalles de la isla artificial, hundimiento controlado y el terremoto de 1995.',
        language: 'ES'
      },
      {
        title: 'Fotografías aéreas reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Kansai_International_Airport',
        description: 'Vistas reales de las islas artificiales y el puente Sky Gate.',
        language: 'EN'
      },
      {
        title: 'Proyecto arquitectónico de la terminal (Renzo Piano)',
        source: 'RPBW Architects',
        url: 'https://www.rpbw.com/project/kansai-international-airport-terminal',
        description: 'Planos estructurales y diseño aerodinámico de la cubierta de 1,7 km.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'macacos-nieve-jigokudani',
    accessionNumber: 'JP-REAL-05',
    title: 'Macacos de Jigokudani: adaptación real a aguas termales',
    japaneseTitle: '地獄谷野猿公苑のニホンザル',
    romaji: 'Jigokudani Yaen-kōen no Nihonzaru',
    category: 'Naturaleza y Ciencia',
    era: 'Japón Actual',
    region: 'Norte, Alpes y Nara',
    year: 'Documentado desde 1963',
    numericYear: 1963,
    location: 'Yamanouchi, Prefectura de Nagano',
    authorOrMaker: 'Comportamiento animal observado en campo',
    mediumOrType: 'Fotografía documental de fauna silvestre',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_snow_monkeys_jigokudani_1797594545900.jpg',
    svgVariant: 'kinkakuji',
    summary:
      'En los Alpes Japoneses, los macacos salvajes aprendieron en 1963 a sumergirse en manantiales volcánicos para reducir su estrés térmico invernal.',
    historicalContext: [
      'A 850 metros de altitud en el valle de Jigokudani ("Valle del Infierno"), las temperaturas invernales descienden por debajo de -10 °C y la nieve cubre el terreno durante cuatro meses al año. En 1963, una joven hembra de macaco japonés (Macaca fuscata) comenzó a entrar en un estanque termal al aire libre cercano a una posada ryokan tras recuperar comida caída en el agua.',
      'El comportamiento se transmitió por aprendizaje social al resto de la tropa. Ante los problemas de higiene, los responsables del parque inaugurado en 1964 construyeron una poza geotérmica natural exclusiva para los monos, convirtiéndose en un caso célebre de etología.',
      'Estudios científicos publicados por la Universidad de Kioto demostraron que los baños termales no solo conservan calor corporal, sino que reducen drásticamente los niveles de cortisol (hormona del estrés) durante el duro invierno.'
    ],
    curatorialNote:
      'Son los primates no humanos que viven en el hábitat natural más septentrional y frío del planeta.',
    archivalDetails: [
      { label: 'Especie', value: 'Macaco japonés (Macaca fuscata)' },
      { label: 'Inicio observado', value: 'Invierno de 1963 (aprendizaje cultural)' },
      { label: 'Temperatura del agua', value: 'Manantial natural entre 40 °C y 42 °C' },
      { label: 'Estudio científico', value: 'Instituto de Investigación de Primates (Kioto)' }
    ],
    externalResources: [
      {
        title: 'Parque de Monos de Jigokudani',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Parque_de_monos_de_Jigokudani',
        description: 'Historia del parque desde 1964 y ecología de los macacos de nieve.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Jigokudani_Monkey_Park',
        description: 'Archivo fotográfico de campo en todas las estaciones del año.',
        language: 'EN'
      },
      {
        title: 'Sitio oficial de Jigokudani Yaen-koen',
        source: 'Jigokudani Park',
        url: 'https://en.jigokudani-yaenkoen.co.jp/',
        description: 'Información real de conservación, cámaras y condiciones meteorológicas.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'gcans-catedral-subterranea',
    accessionNumber: 'JP-REAL-06',
    title: 'G-Cans: la catedral subterránea antinundaciones bajo Tokio',
    japaneseTitle: '首都圏外郭放水路',
    romaji: 'Shutoken Gaikaku Hōsuiro',
    category: 'Ingeniería',
    era: 'Japón Actual',
    region: 'Tokio y Kantō',
    year: '1992 – 2006',
    numericYear: 2006,
    location: 'Kasukabe, Prefectura de Saitama',
    authorOrMaker: 'Ministerio de Tierra, Infraestructura y Transporte',
    mediumOrType: 'Fotografía documental de ingeniería hidráulica',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_gcans_tokyo_underground_1797594546315.jpg',
    svgVariant: 'suirokaku',
    summary:
      'El mayor sistema de desvío de crecidas del mundo: 59 pilares de 500 toneladas bajo tierra protegen el norte de Tokio frente a tifones.',
    historicalContext: [
      'La cuenca baja del norte del área metropolitana de Tokio sufrió inundaciones devastadoras durante décadas cada temporada de tifones y lluvias monzónicas. Para evitar que los ríos locales se desbordaran sobre zonas densamente pobladas, Japón excavó entre 1992 y 2006 un túnel de 6,3 kilómetros a 50 metros de profundidad.',
      'Su cámara de regulación de presión —conocida popularmente como el "Partenón Subterráneo"— mide 177 metros de largo, 78 de ancho y 18 de alto, sostenida por 59 pilares de hormigón de 500 toneladas cada uno que evitan que la presión del agua freática haga flotar la estructura vacía.',
      'Cuando las aguas alcanzan niveles críticos, cuatro turbinas derivadas de motores de avión bombean hasta 200 toneladas de agua por segundo hacia el río Edo, reduciendo los daños por inundación en más de un 80 %.'
    ],
    curatorialNote:
      'Desde su puesta en marcha ha mitigado crecidas reales en más de 140 episodios de tifones y lluvias torrenciales.',
    archivalDetails: [
      { label: 'Construcción', value: '1992 – 2006 (Inversión aprox. 2.000 M USD)' },
      { label: 'Capacidad de bombeo', value: '200 m³ por segundo (una piscina olímpica cada 12 s)' },
      { label: 'Pilares del tanque', value: '59 columnas de hormigón de 500 toneladas' },
      { label: 'Profundidad', value: 'Túneles de conexión a 50 metros bajo tierra' }
    ],
    externalResources: [
      {
        title: 'Canal de Descarga Subterráneo G-Cans',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Canal_de_Descarga_Subterr%C3%A1neo_del_%C3%81rea_Metropolitana_Exterior',
        description: 'Detalles técnicos de los 5 silos gigantes y el sistema de bombeo hacia el río Edo.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales de G-Cans en Wikimedia',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Metropolitan_Area_Outer_Underground_Discharge_Channel',
        description: 'Imágenes reales del interior durante inspecciones en seco.',
        language: 'EN'
      },
      {
        title: 'Web oficial del proyecto G-Cans',
        source: 'Edogawa River Office',
        url: 'https://www.ktr.mlit.go.jp/edogawa/gaikaku/',
        description: 'Datos reales de activaciones recientes ante tifones en Japón.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'trenes-rurales-hokkaido-nieve',
    accessionNumber: 'JP-REAL-07',
    title: 'Ferrocarril rural en Hokkaidō: servicio social bajo nevadas récord',
    japaneseTitle: '北海道のローカル線と冬期運行',
    romaji: 'Hokkaidō no Rōkaru-sen to Tōki Unkō',
    category: 'Hechos Reales',
    era: 'Japón Actual',
    region: 'Norte, Alpes y Nara',
    year: 'Caso real hasta 2016 · Red JR',
    numericYear: 2016,
    location: 'Hokkaidō (línea Sekihoku / Shirataki)',
    authorOrMaker: 'JR Hokkaido y comunidades rurales',
    mediumOrType: 'Fotografía documental ferroviaria invernal',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_hokkaido_snow_train_1797594796559.jpg',
    svgVariant: 'shinkansen',
    summary:
      'El caso real de la estación Kyū-Shirataki en Hokkaidō, mantenida abierta por JR Hokkaido hasta marzo de 2016 para que una sola alumna pudiera ir al instituto.',
    historicalContext: [
      'En las regiones más remotas del norte de Japón, donde el invierno acumula varios metros de nieve y la población ha envejecido rápidamente, muchas líneas ferroviarias rurales sobreviven con déficit económico por su función social esencial.',
      'El caso más célebre ocurrió en la pequeña estación de Kyū-Shirataki (Hokkaidō): ante el descenso de pasajeros, JR Hokkaido planeó clausurar el apeadero, pero descubrió que una estudiante de secundaria rural dependía diariamente de ese tren para asistir a clase. La compañía mantuvo la parada activa y ajustada al horario escolar hasta el día exacto de su graduación en marzo de 2016.',
      'A su vez, las islas del norte de Japón registran algunas de las mayores nevadas urbanas del planeta (Aomori y Sapporo), lo que exige quitanieves ferroviarios nocturnos y sistemas geotérmicos bajo calzadas.'
    ],
    curatorialNote:
      'El último día de servicio en marzo de 2016 coincidió exactamente con el fin del curso escolar de la estudiante.',
    archivalDetails: [
      { label: 'Región', value: 'Norte de Hokkaidō (clima subártico nevado)' },
      { label: 'Hecho documentado', value: 'Parada mantenida hasta graduación escolar (2016)' },
      { label: 'Desafío real', value: 'Operación diaria con nevadas de más de 4 metros' },
      { label: 'Operador', value: 'Hokkaido Railway Company (JR Hokkaido)' }
    ],
    externalResources: [
      {
        title: 'Estación Kyū-Shirataki: datos reales y cronología',
        source: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Ky%C5%AB-Shirataki_Station',
        description: 'Historia verificada de la estación rural en Engaru, Hokkaidō, hasta 2016.',
        language: 'EN'
      },
      {
        title: 'Fotografías reales de estaciones nevadas en Hokkaidō',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Ky%C5%AB-Shirataki_Station',
        description: 'Fotografías documentales del andén de madera y los trenes locales.',
        language: 'EN'
      },
      {
        title: 'Informe periodístico sobre el caso real en Japón',
        source: 'BBC / Archivos de prensa',
        url: 'https://www.bbc.com/news/world-asia-35275452',
        description: 'Verificación de la noticia y contexto del despoblamiento rural en Japón.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'konbini-red-logistica-24h',
    accessionNumber: 'JP-REAL-08',
    title: 'Konbini: 55.000 tiendas 24h que sostienen barrios y emergencias',
    japaneseTitle: 'コンビニエンスストアと防災拠点',
    romaji: 'Konbini to Bōsai Kyoten',
    category: 'Vida Urbana',
    era: 'Japón Actual',
    region: 'Tokio y Kantō',
    year: 'Desde 1974 · Actualidad',
    numericYear: 1974,
    location: 'Todo Japón (primer 7-Eleven en Toyosu, 1974)',
    authorOrMaker: 'Infraestructura vecinal y logística en tiempo real',
    mediumOrType: 'Fotografía callejera documental nocturna',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_konbini_tokyo_evening_1797594797903.jpg',
    svgVariant: 'edo_soba',
    summary:
      'Abastecidos hasta 3 veces al día con predicción climática, los konbini actúan también como oficinas municipales, cajeros y refugios tras desastres.',
    historicalContext: [
      'Desde la apertura del primer 7-Eleven japonés en Toyosu (Tokio) en mayo de 1974, las tiendas de conveniencia (konbini) evolucionaron hasta superar los 55.000 establecimientos en todo el país, integrados en la rutina diaria de hogares pequeños y jornadas laborales urbanas.',
      'Su cadena logística funciona con precisión milimétrica: los camiones refrigerados reponen comida fresca hasta tres veces al día según la hora, el barrio y la previsión meteorológica del día siguiente. En ellos se pagan facturas de luz, impuestos locales, envíos de paquetería ta-q-bin y se imprimen certificados oficiales con el carné My Number.',
      'Además, los gobiernos prefecturales tienen convenios legales firmados con las cadenas para que, en caso de terremoto o tifón grave, sus establecimientos funcionen como estaciones de ayuda de emergencia con agua, baños y suministro prioritario.'
    ],
    curatorialNote:
      'Tras el terremoto de 2011, los konbini fueron de los primeros puntos de suministro civil en reabrir mediante envíos en helicóptero y rutas alternativas.',
    archivalDetails: [
      { label: 'Red nacional', value: 'Más de 55.000 establecimientos en Japón' },
      { label: 'Primer hito', value: '15 de mayo de 1974 (Toyosu, Tokio)' },
      { label: 'Logística diaria', value: 'Hasta 3 entregas diarias con control de temperatura' },
      { label: 'Rol civil', value: 'Convenios oficiales de asistencia ante catástrofes' }
    ],
    externalResources: [
      {
        title: 'Tiendas de conveniencia (Konbini) en Japón',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Tienda_de_conveniencia',
        description: 'Historia del modelo japonés desde 1974 y servicios públicos integrados.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Convenience_stores_in_Japan',
        description: 'Galería documental de establecimientos urbanos y rurales.',
        language: 'EN'
      },
      {
        title: 'El papel de los konbini tras terremotos',
        source: 'Nippon.com',
        url: 'https://www.nippon.com/es/',
        description: 'Reportajes sobre logística de emergencia y sociedad cotidiana japonesa.',
        language: 'ES'
      }
    ]
  },
  {
    id: 'kurobe-dam-obra-alpina',
    accessionNumber: 'JP-REAL-09',
    title: 'Presa de Kurobe (1963): la obra alpina que electrificó el Japón de posguerra',
    japaneseTitle: '黒部ダムと関電トンネル',
    romaji: 'Kurobe Damu to Kanden Tonneru',
    category: 'Ingeniería',
    era: 'Shōwa (1926–1989)',
    region: 'Norte, Alpes y Nara',
    year: '1956 – 1963',
    numericYear: 1963,
    location: 'Tateyama, Prefectura de Toyama',
    authorOrMaker: 'Kansai Electric Power (10 millones de jornadas)',
    mediumOrType: 'Fotografía documental de alta montaña',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_kurobe_dam_alps_1797594799212.jpg',
    svgVariant: 'kintaikyo',
    summary:
      'Con 186 metros de altura en los Alpes Japoneses, costó 7 años de perforación extrema para acabar con los apagones industriales de Osaka y Kioto.',
    historicalContext: [
      'A mediados de los años cincuenta, la región industrial de Kansai (Osaka, Kioto, Kobe) sufría cortes eléctricos continuos que frenaban su recuperación económica. Para aprovechar el caudal salvaje del desfiladero de Kurobe, a 1.454 metros de altitud en los Alpes del Norte, se diseñó la presa en arco más alta de Japón: 186 metros de alto y 492 de coronación.',
      'Como no existían carreteras hasta el cañón, fue necesario perforar un túnel de 5,4 kilómetros bajo el monte Akazawadake. Durante la excavación, los obreros toparon con una falla geológica de granito triturado que liberó torrentes de agua helada a alta presión durante siete meses, amenazando con cancelar el proyecto.',
      'Tras 10 millones de jornadas de trabajo humano y la pérdida real de 171 trabajadores —homenajeados en un monumento junto a la presa—, Kurobe entró en servicio en 1963, resolviendo la crisis energética del oeste japonés.'
    ],
    curatorialNote:
      'Hoy las antiguas galerías de obra forman parte de la famosa ruta alpina Tateyama-Kurobe con autobuses eléctricos.',
    archivalDetails: [
      { label: 'Altura de presa', value: '186 metros (la mayor de Japón)' },
      { label: 'Periodo de obra', value: '1956 – junio de 1963' },
      { label: 'Mano de obra', value: 'Más de 10 millones de jornadas acumuladas' },
      { label: 'Hito geológico', value: 'Superación de la falla de agua glacial del túnel' }
    ],
    externalResources: [
      {
        title: 'Presa de Kurobe: datos técnicos e historia real',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Presa_de_Kurobe',
        description: 'Dimensiones reales, perforación del túnel Kanden y producción hidroeléctrica.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales de la Presa de Kurobe',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Kurobe_Dam',
        description: 'Imágenes de la descarga de agua y el cañón de Toyama.',
        language: 'EN'
      },
      {
        title: 'Sitio oficial de Kurobe Dam',
        source: 'Kansai Electric Power',
        url: 'https://www.kurobe-dam.com/en/',
        description: 'Archivo histórico de la construcción entre 1956 y 1963.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'toyosu-tsukiji-subasta-atun',
    accessionNumber: 'JP-REAL-10',
    title: 'Tsukiji y Toyosu: la subasta de las 5:30 a.m. que abastece a Tokio',
    japaneseTitle: '豊洲市場のマグロ競り',
    romaji: 'Toyosu Shijō no Maguro Seri',
    category: 'Vida Urbana',
    era: 'Japón Actual',
    region: 'Tokio y Kantō',
    year: '1935 – Traslado a Toyosu 2018',
    numericYear: 2018,
    location: 'Toyosu (antes Tsukiji), Tokio',
    authorOrMaker: 'Mercado Central Metropolitano de Tokio',
    mediumOrType: 'Fotografía periodística documental',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_toyosu_fish_auction_1797594798680.jpg',
    svgVariant: 'edo_soba',
    summary:
      'Cada madrugada se subastan miles de toneladas de pescado fresco mediante lenguaje de señas manuales antes de que abra la ciudad.',
    historicalContext: [
      'Desde la apertura del mercado mayorista de Tsukiji en 1935 —heredero del antiguo mercado pesquero de Nihonbashi del siglo XVII— y su traslado en octubre de 2018 a las instalaciones climatizadas de Toyosu, la subasta matinal de atún rojo constituye el corazón logístico de la alimentación en Tokio.',
      'A las 04:30 de la madrugada, los compradores autorizados (nakagai) recorren las filas de atunes congelados y frescos con linternas y ganchos para examinar la textura, grasa y color en un corte practicado cerca de la cola. A las 05:30 en punto suena la campana y los subastadores cantan precios en fracciones de segundo mientras los postores responden con señales codificadas de dedos.',
      'En cuestión de horas, el pescado adjudicado en esa nave ya se encuentra en pescaderías, supermercados y barras de todo el área metropolitana con trazabilidad completa.'
    ],
    curatorialNote:
      'El sistema de señales con los dedos (teyari) permite pujar silenciosamente en medio del ruido de varios subastadores simultáneos.',
    archivalDetails: [
      { label: 'Horario real', value: 'Inspección 04:30 h · Subasta principal 05:30 h' },
      { label: 'Volumen diario', value: 'Más de 1.500 toneladas de productos marinos' },
      { label: 'Traslado histórico', value: 'De Tsukiji (1935–2018) a Toyosu (2018–actual)' },
      { label: 'Método de puja', value: 'Lenguaje manual tradicional teyari' }
    ],
    externalResources: [
      {
        title: 'Mercado de pescado de Tsukiji y traslado a Toyosu',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Mercado_de_pescado_de_Tsukiji',
        description: 'Historia desde el siglo XVII hasta la apertura de Toyosu en 2018.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales de la subasta en Wikimedia',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Toyosu_Market',
        description: 'Documentación gráfica real de naves, subastadores y logística.',
        language: 'EN'
      },
      {
        title: 'Información oficial del Mercado de Toyosu',
        source: 'Tokyo Metropolitan Central Wholesale Market',
        url: 'https://www.shijou.metro.tokyo.lg.jp/english/toyosu/',
        description: 'Datos reales de comercio, higiene y visitas de observación.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'maquinas-expendedoras-emergencias',
    accessionNumber: 'JP-REAL-11',
    title: 'Jidōhanbaiki: millones de máquinas y red de emergencia sísmica',
    japaneseTitle: '自動販売機と災害支援',
    romaji: 'Jidōhanbaiki to Saigai Shien',
    category: 'Vida Urbana',
    era: 'Japón Actual',
    region: 'Tokio y Kantō',
    year: 'Desde 1960 · Red activa',
    numericYear: 1995,
    location: 'Todo Japón (calles residenciales y estaciones)',
    authorOrMaker: 'Infraestructura comercial y protección civil',
    mediumOrType: 'Fotografía urbana cotidiana al atardecer',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/real_vending_machines_sakura_1797594545540.jpg',
    svgVariant: 'edo_soba',
    summary:
      'Japón cuenta con más de 2,2 millones de máquinas expendedoras activas 24h; miles se desbloquean gratis automáticamente tras un terremoto.',
    historicalContext: [
      'Con una de las tasas de criminalidad callejera más bajas del mundo y un coste elevado del suelo comercial, las máquinas expendedoras (jidōhanbaiki) se convirtieron desde los años sesenta en un elemento cotidiano de barrios residenciales, andenes y caminos rurales.',
      'Ofrecen bebidas frías en verano y latas calientes de café o té en invierno en un mismo aparato. Pero su función menos conocida fuera del país es de protección civil: tras el terremoto de Kobe de 1995 y el de Tōhoku en 2011, los fabricantes desarrollaron las llamadas "máquinas de apoyo ante desastres".',
      'Conectadas al sistema nacional de alerta sísmica J-Alert o equipadas con baterías internas, liberan gratuitamente agua y bebidas cuando se produce un gran sismo o corte eléctrico, e incluso muestran el código postal exacto de la calle para orientar a servicios de emergencia.'
    ],
    curatorialNote:
      'Muchas máquinas urbanas incluyen placas metálicas con la dirección exacta del punto para que cualquier ciudadano pueda llamar a una ambulancia sin desorientarse.',
    archivalDetails: [
      { label: 'Parque instalado', value: 'Más de 2,2 millones de unidades de bebidas en Japón' },
      { label: 'Función sísmica', value: 'Liberación gratuita de agua tras alertas graves' },
      { label: 'Orientación urbana', value: 'Dirección postal exacta impresa en cada máquina' },
      { label: 'Temperatura dual', value: 'Bebidas frías y calientes simultáneas (desde 1973)' }
    ],
    externalResources: [
      {
        title: 'Cultura y datos de las máquinas expendedoras en Japón',
        source: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Vending_machines_in_Japan',
        description: 'Estadísticas reales, máquinas de desastres y evolución desde el periodo Meiji.',
        language: 'EN'
      },
      {
        title: 'Fotografías reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Vending_machines_in_Japan',
        description: 'Documentación real en ciudades y aldeas de Japón.',
        language: 'EN'
      },
      {
        title: '¿Por qué hay tantas máquinas expendedoras en Japón?',
        source: 'Nippon.com',
        url: 'https://www.nippon.com/es/',
        description: 'Análisis social sobre seguridad ciudadana, logística y ayuda en desastres.',
        language: 'ES'
      }
    ]
  },
  {
    id: 'ciervos-nara-convivencia',
    accessionNumber: 'JP-REAL-12',
    title: 'Los ciervos de Nara: fauna silvestre protegida desde el siglo VIII',
    japaneseTitle: '奈良公園の鹿と共存',
    romaji: 'Nara-kōen no Shika to Kyōzon',
    category: 'Naturaleza y Ciencia',
    era: 'Japón Actual',
    region: 'Norte, Alpes y Nara',
    year: 'Protegidos desde 710 · 1957',
    numericYear: 1957,
    location: 'Parque de Nara, Prefectura de Nara',
    authorOrMaker: 'Convivencia histórica y Monumento Natural',
    mediumOrType: 'Fotografía documental de naturaleza urbana',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/real_nara_deer_park_1797594546039.jpg',
    svgVariant: 'itsukushima',
    summary:
      'Más de 1.200 ciervos sika salvajes viven libremente por calles y parques de Nara desde hace trece siglos, declarados Tesoro Nacional Natural.',
    historicalContext: [
      'Según las crónicas de fundación del santuario Kasuga-taisha en el año 768, el dios Takemikazuchi llegó a Nara montado en un ciervo blanco. Desde entonces, durante siglos matar a un ciervo de Nara estuvo castigado con la pena capital hasta el siglo XVII, garantizando la supervivencia de una población silvestre única en plena ciudad.',
      'En 1957, el gobierno japonés declaró oficialmente a los ciervos de Nara como "Monumento Natural" protegido por ley. Hoy más de 1.200 ejemplares deambulan libremente por el parque de 660 hectáreas e incluso aprenden a detenerse y cruzar por los pasos de cebra.',
      'Un análisis genético reciente publicado en 2023 confirmó que los ciervos de Nara conservan un linaje único separado genéticamente de las poblaciones vecinas desde hace más de mil años gracias a esa protección humana continua.'
    ],
    curatorialNote:
      'Las famosas "reverencias" que hacen los ciervos antes de recibir galletas shika-senbei fueron estudiadas como un comportamiento aprendido específico de Nara.',
    archivalDetails: [
      { label: 'Población actual', value: 'Más de 1.200 ciervos sika silvestres censados' },
      { label: 'Estatus legal', value: 'Monumento Natural Nacional de Japón (1957)' },
      { label: 'Hallazgo genético', value: 'Linaje aislado protegido durante ~1.000 años' },
      { label: 'Alimentación', value: 'Galletas shika-senbei sin plástico (salvado y harina)' }
    ],
    externalResources: [
      {
        title: 'Parque de Nara y la protección de sus ciervos',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Parque_de_Nara',
        description: 'Historia desde el siglo VIII, censos anuales y convivencia urbana.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales en Wikimedia Commons',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Cervus_nippon_in_Nara_Park',
        description: 'Galería documental de ciervos en el parque y calles de Nara.',
        language: 'EN'
      },
      {
        title: 'Nara Deer Preservation Foundation',
        source: 'Fundación de Preservación de Nara',
        url: 'https://naradeer.com/en/',
        description: 'Datos reales de censos veterinarios y conservación del hábitat.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'shinkansen-1964-puntualidad',
    accessionNumber: 'JP-REAL-13',
    title: 'Shinkansen 1964: cero víctimas mortales y puntualidad en segundos',
    japaneseTitle: '東海道新幹線と安全神話',
    romaji: 'Tōkaidō Shinkansen to Anzen Shinwa',
    category: 'Ingeniería',
    era: 'Shōwa (1926–1989)',
    region: 'Tokio y Kantō',
    year: '1 de octubre de 1964',
    numericYear: 1964,
    location: 'Corredor Tokio – Osaka (Shizuoka)',
    authorOrMaker: 'Hideo Shima & Ferrocarriles Nacionales (JNR)',
    mediumOrType: 'Fotografía documental ferroviaria de época',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/shinkansen_1964_sakura_1797594227618.jpg',
    svgVariant: 'shinkansen',
    summary:
      'Inaugurado 10 días antes de los Juegos de Tokio 1964, el tren bala mantiene una puntualidad media inferior a 30 segundos y cero fallecidos en marcha.',
    historicalContext: [
      'En 1959 Japón comenzó a construir la primera línea ferroviaria de alta velocidad del mundo cuando gran parte de la opinión internacional daba el ferrocarril por obsoleto frente al automóvil y la aviación. El ingeniero Hideo Shima diseñó vías exclusivas sin un solo paso a nivel y un ancho estándar para operar a 210 km/h.',
      'Inaugurado el 1 de octubre de 1964, el Tōkaidō Shinkansen redujo el trayecto Tokio-Osaka de 6 horas y media a 4 horas (hoy 2 horas y 21 minutos). Desde entonces ha transportado más de 6.000 millones de pasajeros sin registrar jamás un accidente mortal por colisión o descarrilamiento de tren en servicio.',
      'Durante el gran terremoto de Tōhoku de 2011 (magnitud 9,0), el sistema automático UrEDAS detectó las ondas sísmicas primarias segundos antes del temblor principal y frenó todos los trenes en marcha, evitando descarrilamientos graves.'
    ],
    curatorialNote:
      'En las terminales de Tokio, el equipo de limpieza Tessei desinfecta y prepara un tren completo de 16 vagones en solo 7 minutos reales.',
    archivalDetails: [
      { label: 'Inauguración real', value: '1 de octubre de 1964 (Era Shōwa 39)' },
      { label: 'Desviación media', value: 'Menos de 0,5 minutos por tren al año' },
      { label: 'Seguridad sísmica', value: 'Frenado automático UrEDAS en milisegundos' },
      { label: 'Récord histórico', value: 'Más de 60 años sin víctimas en colisión' }
    ],
    externalResources: [
      {
        title: 'Shinkansen: historia real, datos y récords',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Shinkansen',
        description: 'Cifras oficiales de seguridad, terremotos de 2004 y 2011 y evolución técnica.',
        language: 'ES'
      },
      {
        title: 'Fotografías históricas del Shinkansen Serie 0',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Shinkansen_0_series',
        description: 'Imágenes reales de 1964 y unidades conservadas en museos.',
        language: 'EN'
      },
      {
        title: 'SCMAGLEV and Railway Park',
        source: 'JR Central',
        url: 'https://museum.jr-central.co.jp/en/',
        description: 'Documentación oficial ferroviaria en Nagoya.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'shinbashira-ingenieria-antisismica',
    accessionNumber: 'JP-REAL-14',
    title: 'Del pilar Shinbashira a la Tokyo Skytree: ingeniería antisísmica real',
    japaneseTitle: '五重塔の心柱と耐震工学',
    romaji: 'Gojū-no-tō no Shinbashira',
    category: 'Ingeniería',
    era: 'Meiji & Taishō (1868–1926)',
    region: 'Kioto y Kansai',
    year: 'Siglo VII – Aplicado en 2012',
    numericYear: 1895,
    location: 'Kioto y Tokio (Tokyo Skytree)',
    authorOrMaker: 'Carpintería miyadaiku e ingeniería moderna',
    mediumOrType: 'Fotografía a la albúmina de época Meiji',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/temple_kiyomizu_sakura_1797594226264.jpg',
    svgVariant: 'kiyomizu',
    summary:
      'Las pagodas japonesas nunca colapsan por terremotos gracias a un pilar central suspendido que inspiró en 2012 los amortiguadores de la Tokyo Skytree.',
    historicalContext: [
      'A pesar de sufrir algunos de los terremotos más violentos del planeta, prácticamente ninguna pagoda tradicional japonesa de cinco pisos se ha derrumbado por un sismo en más de mil años. El secreto no reside en una rigidez absoluta, sino en el shinbashira: una viga central de madera de ciprés que cuelga libremente como un péndulo sin fijarse rígidamente a los pisos.',
      'Cuando llega una onda sísmica, cada nivel de madera oscila a un ritmo distinto y choca suavemente contra la masa del pilar central, disipando la energía cinética en sentido contrario al movimiento del edificio.',
      'Este principio físico real fue estudiado por los ingenieros de Nikken Sekkei para construir la torre Tokyo Skytree (634 m, inaugurada en 2012): su núcleo central de hormigón actúa como un shinbashira moderno independiente que reduce en un 50 % la vibración durante grandes terremotos.'
    ],
    curatorialNote:
      'La pagoda de cinco pisos de Hōryū-ji (siglo VII) sigue en pie intacta tras cientos de terremotos documentados.',
    archivalDetails: [
      { label: 'Principio físico', value: 'Amortiguador de masa sintonizado (shinbashira)' },
      { label: 'Aplicación moderna', value: 'Tokyo Skytree (634 m, 2012)' },
      { label: 'Resistencia probada', value: 'Soportó el sismo de magnitud 9,0 en 2011 durante su obra' },
      { label: 'Fotografía', value: 'Copia a la albúmina Meiji de Kioto (c. 1895)' }
    ],
    externalResources: [
      {
        title: 'Shinbashira: cómo resisten los terremotos las pagodas',
        source: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Shinbashira',
        description: 'Explicación física de la amortiguación sísmica y su uso en rascacielos.',
        language: 'EN'
      },
      {
        title: 'Tokyo Skytree y su diseño inspirado en pagodas',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Tokyo_Skytree',
        description: 'Detalles de construcción y comportamiento real en el terremoto de 2011.',
        language: 'ES'
      },
      {
        title: 'Fotografías históricas de pagodas de Kioto',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Five-storied_pagodas_in_Japan',
        description: 'Registro fotográfico real de pagodas históricas en Japón.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'puente-kintaikyo-crecidas',
    accessionNumber: 'JP-REAL-15',
    title: 'Puente Kintaikyo: ingeniería de 1673 contra crecidas fluviales',
    japaneseTitle: '錦帯橋の木組技術',
    romaji: 'Kintaikyō no Kigumi Gijutsu',
    category: 'Ingeniería',
    era: 'Edo (1603–1868)',
    region: 'Hiroshima y Chūgoku',
    year: '1673 (reconstruido 1953 / 2004)',
    numericYear: 1673,
    location: 'Iwakuni, Prefectura de Yamaguchi',
    authorOrMaker: 'Kikkawa Hiroyoshi y carpinteros locales',
    mediumOrType: 'Fotografía documental arquitectónica',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/kintaikyo_wooden_bridge_1797594227999.jpg',
    svgVariant: 'kintaikyo',
    summary:
      'Construido en 1673 tras perder varios puentes por riadas: sus arcos distribuyen la carga por compresión sin depender de pilares en el cauce profundo.',
    historicalContext: [
      'Durante el siglo XVII, las crecidas torrenciales del río Nishiki destruían sistemáticamente cada puente construido para unir el castillo de Iwakuni con la ciudad. En 1673 se aplicó una solución radical: lanzar tres grandes arcos centrales de 35 metros de luz apoyados sobre islas artificiales de piedra reforzadas con mortero y plomo.',
      'El tablero curvo funciona como una estructura de celosía comprimida: cuanto mayor es el peso de los transeúntes arriba, más firmemente se encajan las vigas de cedro, ciprés y roble entre sí mediante carpintería kigumi.',
      'El puente resistió crecidas durante 276 años seguidos hasta que el violento tifón Kijia de 1950 arrastró sus pilares de piedra. Fue reconstruido fielmente con los planos originales de Edo en 1953 y renovado por tramos entre 2001 y 2004.'
    ],
    curatorialNote:
      'Los planos de mantenimiento siguen un ciclo real de sustitución de maderas cada pocas décadas para conservar la estructura indefinidamente.',
    archivalDetails: [
      { label: 'Longitud real', value: '193,3 metros en cinco tramos arqueados' },
      { label: 'Supervivencia', value: '276 años en pie antes del tifón de 1950' },
      { label: 'Maderas usadas', value: 'Hinoki, cedro japonés, pino rojo y zelkova' },
      { label: 'Ubicación', value: 'Río Nishiki, Iwakuni (Yamaguchi)' }
    ],
    externalResources: [
      {
        title: 'Puente Kintaikyo: historia real y reconstrucciones',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Puente_Kintai',
        description: 'Crónica del tifón de 1950, medidas reales y técnica de arcos sin clavos.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales del Puente Kintaikyo',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Kintai_Bridge',
        description: 'Fotografías documentales históricas y actuales de Iwakuni.',
        language: 'EN'
      },
      {
        title: 'Información oficial de Iwakuni',
        source: 'Japan-Guide',
        url: 'https://www.japan-guide.com/e/e6177.html',
        description: 'Contexto del castillo y conservación del puente.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'machiya-jinrikisha-meiji',
    accessionNumber: 'JP-REAL-16',
    title: 'Jinrikisha y las calles Machiya: movilidad y urbanismo Meiji (1888)',
    japaneseTitle: '明治の京都町家と人力車',
    romaji: 'Meiji no Kyōto Machiya to Jinrikisha',
    category: 'Vida Urbana',
    era: 'Meiji & Taishō (1868–1926)',
    region: 'Kioto y Kansai',
    year: 'c. 1888',
    numericYear: 1888,
    location: 'Kioto, Japón',
    authorOrMaker: 'Archivo documental del siglo XIX',
    mediumOrType: 'Fotografía documental de época Meiji',
    aspectRatio: '4/3',
    imageUrl: '/src/assets/images/meiji_machiya_street_1797594226563.jpg',
    svgVariant: 'machiya',
    summary:
      'El jinrikisha se inventó en Tokio en 1869 al suprimirse las restricciones de tránsito feudales, creando una industria urbana de más de 100.000 carros.',
    historicalContext: [
      'Hasta la Restauración Meiji de 1868, el transporte sobre ruedas dentro de las ciudades estaba fuertemente restringido por el shogunato Tokugawa y reservado a nobles o mercancías. En 1869, tres emprendedores japoneses (Izumi Yōsuke, Suzuki Tokuji y Takayama Kōsuke) patentaron el jinrikisha ("vehículo impulsado por fuerza humana").',
      'En menos de una década, más de 100.000 jinrikisha circulaban por Tokio y Kioto, convirtiéndose en el taxi cotidiano real de Japón antes de la expansión del tranvía eléctrico y el automóvil.',
      'La fotografía documenta al mismo tiempo la arquitectura fiscal real de las casas machiya: como los impuestos municipales se calculaban por los metros de fachada que daban a la calle, los comerciantes construían fachadas estrechas y viviendas profundas hacia el interior.'
    ],
    curatorialNote:
      'La palabra inglesa "rickshaw" procede directamente de la pronunciación japonesa de jinrikisha (人力車).',
    archivalDetails: [
      { label: 'Invención real', value: '1869 en Nihonbashi, Tokio' },
      { label: 'Flota en 1875', value: 'Más de 100.000 vehículos registrados en Japón' },
      { label: 'Impuesto urbano', value: 'Tributación según anchura de fachada machiya' },
      { label: 'Registro', value: 'Fotografía documental en Kioto hacia 1888' }
    ],
    externalResources: [
      {
        title: 'Historia real del Jinrikisha (Rickshaw)',
        source: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Rickshaw',
        description: 'Patente de 1869 en Tokio y expansión por toda Asia.',
        language: 'EN'
      },
      {
        title: 'Casas Machiya: historia urbana e impuestos',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Machiya',
        description: 'Por qué tenían fachadas estrechas y patios interiores de ventilación.',
        language: 'ES'
      },
      {
        title: 'Archivo fotográfico histórico de Japón',
        source: 'Nagasaki University Library',
        url: 'https://oldphoto.lb.nagasaki-u.ac.jp/en/',
        description: 'Colección real digitalizada de fotografías del Japón Meiji.',
        language: 'EN'
      }
    ]
  },
  {
    id: 'sumida-cerezos-proteccion-riadas',
    accessionNumber: 'JP-REAL-17',
    title: 'Los cerezos de Yoshimune (1717): ingeniería fluvial disfrazada de fiesta',
    japaneseTitle: '享保の桜植樹と墨田区',
    romaji: 'Kyōhō no Sakura Shokuju',
    category: 'Hechos Reales',
    era: 'Edo (1603–1868)',
    region: 'Tokio y Kantō',
    year: '1717 – Actualidad',
    numericYear: 1717,
    location: 'Río Sumida y Asukayama, Tokio',
    authorOrMaker: 'Reforma civil de Tokugawa Yoshimune',
    mediumOrType: 'Fotografía documental de tradición viva',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/wagashi_sakura_tea_1797594226207.jpg',
    svgVariant: 'wagashi',
    summary:
      'En 1717 el shōgun plantó cerezos en los diques de Edo por un motivo práctico real: que las pisadas de la gente al pasear compactaran la tierra contra riadas.',
    historicalContext: [
      'Aunque hoy el hanami parece una tradición puramente poética, la plantación masiva de cerezos en parques públicos de Tokio tuvo un ingenioso motivo de obra pública. Hacia 1717, los diques de tierra del río Sumida cedían con frecuencia ante las inundaciones.',
      'El octavo shōgun, Tokugawa Yoshimune, ordenó plantar cientos de cerezos a lo largo de los terraplenes del Sumida y en la colina de Asukayama. Sabía que en primavera miles de ciudadanos acudirían a pasear y hacer pícnics bajo los árboles, y el pisoteo constante de sus zuecos de madera compactaría la tierra arcillosa de los diques gratuitamente, fortaleciéndolos contra las crecidas.',
      'Ese mismo año, el guarda del templo Chōmei-ji recogió las hojas caídas de esos nuevos árboles para crear el primer sakura mochi real que aún se vende en Tokio hoy.'
    ],
    curatorialNote:
      'Hoy la Agencia Meteorológica de Japón publica cada año desde 1953 el mapa oficial de floración (Sakura Zensen), seguido en directo por todo el país.',
    archivalDetails: [
      { label: 'Año de plantación', value: '1717 (Era Kyōhō en Edo)' },
      { label: 'Objetivo hidráulico', value: 'Compactación peatonal de diques fluviales' },
      { label: 'Producto nacido', value: 'Sakura Mochi de Chōmei-ji (activo desde 1717)' },
      { label: 'Medición actual', value: 'Pronóstico oficial Sakura Zensen desde 1953' }
    ],
    externalResources: [
      {
        title: 'Parque Sumida y el proyecto de Yoshimune',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Hanami',
        description: 'Cómo el shogunato extendió el hanami a la población de Edo.',
        language: 'ES'
      },
      {
        title: 'Chōmei-ji Sakuramochi (negocio vivo desde 1717)',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Sakuramochi',
        description: 'Historia real de la tienda fundada hace más de 300 años en Tokio.',
        language: 'ES'
      },
      {
        title: 'Pronóstico oficial de cerezos en Japón',
        source: 'Japan Meteorological Agency / JNTO',
        url: 'https://www.japan.travel/es/es/see-and-do/cherry-blossom-forecast/',
        description: 'Seguimiento científico anual de la floración en las 47 prefecturas.',
        language: 'ES'
      }
    ]
  },
  {
    id: 'nihonbashi-kilometro-cero',
    accessionNumber: 'JP-REAL-18',
    title: 'Nihonbashi: el Kilómetro Cero real de todas las carreteras de Japón',
    japaneseTitle: '日本橋と日本国道路元標',
    romaji: 'Nihonbashi to Nippon-koku Dōro Genpyō',
    category: 'Hechos Reales',
    era: 'Edo (1603–1868)',
    region: 'Tokio y Kantō',
    year: '1603 – Placa actual 1911',
    numericYear: 1603,
    location: 'Chūō, Tokio',
    authorOrMaker: 'Red vial Gokaidō y puente actual de granito',
    mediumOrType: 'Estampa histórica de archivo de 1830',
    aspectRatio: '3/4',
    imageUrl: '/src/assets/images/ukiyoe_sakura_edo_1797594225392.jpg',
    svgVariant: 'ukiyoe',
    summary:
      'Desde 1603, todas las distancias oficiales de carreteras nacionales en Japón se miden a partir de la placa de bronce incrustada en el puente de Nihonbashi.',
    historicalContext: [
      'En 1603, nada más unificar el país, Tokugawa Ieyasu fijó el puente de madera de Nihonbashi como punto de partida oficial de las Cinco Rutas (Gokaidō), la gran red de caminos terrestres vigilados por postas que unía Edo con Kioto y el resto de provincias.',
      'Aunque el antiguo puente de madera de la época de las estampas ukiyo-e fue sustituido en 1911 por el puente de doble arco de piedra actual, el estatus legal del lugar nunca cambió: en el centro de su calzada sigue incrustada la placa oficial Nippon-koku Dōro Genpyō.',
      'Todas las señales de distancia hacia Tokio en las autopistas nacionales japonesas actuales se calculan con exactitud geográfica hasta ese punto exacto del puente.'
    ],
    curatorialNote:
      'El primer texto impreso sobre la placa original de bronce de 1911 fue caligrafiado por el primer ministro Tokugawa Yoshinobu.',
    archivalDetails: [
      { label: 'Designación inicial', value: '1603 como origen de las 5 rutas Gokaidō' },
      { label: 'Puente actual', value: 'Granito de dos arcos inaugurado en 1911' },
      { label: 'Marcador vial', value: 'Nippon-koku Dōro Genpyō (Kilómetro 0 oficial)' },
      { label: 'Documento visual', value: 'Vista histórica del puente de madera hacia 1830' }
    ],
    externalResources: [
      {
        title: 'Nihonbashi: historia del puente y el Kilómetro Cero',
        source: 'Wikipedia',
        url: 'https://es.wikipedia.org/wiki/Nihonbashi',
        description: 'Origen de 1603, las cinco rutas Gokaidō y el puente de piedra de 1911.',
        language: 'ES'
      },
      {
        title: 'Fotografías reales actuales e históricas de Nihonbashi',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/Category:Nihonbashi_(bridge)',
        description: 'Imágenes reales del marcador de bronce y del puente en Tokio.',
        language: 'EN'
      },
      {
        title: 'Historia de las cinco rutas imperiales Gokaidō',
        source: 'Britannica',
        url: 'https://www.britannica.com/topic/Gokaido',
        description: 'Sistema real de postas y comunicaciones que vertebró Japón.',
        language: 'EN'
      }
    ]
  }
];
