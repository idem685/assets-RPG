// Textos en español del catálogo (descripción, línea de tiempo, capas y etiquetas de sliders) por id de efecto.
// Se carga antes de app.js; lo usan la interfaz y engine/prompt.js para los prompts en español. Si falta algo, se usa el inglés.
window.PXFX_ES = {
 "fireball": {
  "desc": "Una bola de fuego con estela estalla en arcos brillantes y chispas, y deja grietas que se desvanecen al impactar.",
  "timeline": [
   "carga: la bola se hincha y luego se encoge de golpe",
   "lanzamiento: un impulso rápido y después acelera hacia el pilar; la cola se alarga con la velocidad y caen brasas",
   "impacto: destello blanco incandescente con rayos en estrella",
   "el anillo de arcos sale disparado y luego se desplaza; las chispas vuelan rápido y después se frenan (arrastre) y caen; las rocas rebotan",
   "las bocanadas de humo suben y se disipan; las grietas de quemadura se desvanecen en el suelo"
  ],
  "layers": [
   "núcleo: orbe blanco incandescente dentro de un halo naranja, vibra levemente cada 2 frames",
   "cola: 12 manchas de resplandor que se encogen con oscilación irregular; la punta se desvanece a rojo profundo",
   "lenguas de fuego: 3 líneas finas que se curvan hacia atrás, con largo parpadeante",
   "destello de impacto: halo grande más 8 líneas de rayos en estrella, colapsa en 0.15 s",
   "anillo de arcos: un anillo orientado en la dirección de vuelo, se adelgaza a medida que crece",
   "chispas: 20 estelas con gravedad; escombros: 8 rocas de pocos polígonos (low-poly)",
   "humo: 6 bocanadas que suben y se desvanecen con transparencia de tramado Bayer",
   "suelo: charcos de luz de fuego en el suelo, calcomanía (decal) de grieta brillante después del impacto"
  ],
  "params": {
   "tailLength": "largo de la cola",
   "sparks": "cantidad de chispas",
   "debris": "cantidad de escombros",
   "ringSize": "tamaño del anillo de arcos"
  }
 },
 "plasma-bolt": {
  "desc": "Una flecha brillante vuela con rayos azules y chispas diminutas detrás.",
  "timeline": [
   "carga: un punto de plasma aparece con sobreimpulso (overshoot), 3 arcos cortos crepitan y las chispas entran en espiral; en los últimos 0.08 s se encoge de golpe",
   "lanzamiento: un impulso rápido (12% del recorrido en 0.2 s) y después aceleración ease-in hacia el pilar; cuanto más rápido va, más se estiran la cabeza, el halo y los filamentos (los filamentos se vuelven a quebrar cada 0.1 s); las chispas se desprenden detrás y se frenan por arrastre",
   "impacto: destello blanco con 4 rayos en estrella, más grande en los dos primeros frames, que colapsa en 0.16 s; los filamentos se comprimen hacia el punto de contacto en 0.15 s",
   "los arcos verticales en la cara del pilar alcanzan su largo completo en 0.08 s (leve sobreimpulso), luego se estrechan en una sola línea y se apagan con ease-in; un anillo de choque orientado hacia el vuelo se expande con ease-out-expo y se adelgaza a medida que crece",
   "las chispas blanco azuladas salen disparadas hacia atrás, pierden velocidad por arrastre y caen por gravedad, dejando estelas cortas; la luz del suelo se apaga"
  ],
  "layers": [
   "cabeza: cono de luz blanco afilado con un punto blanco incandescente dentro de un halo azul pálido; el largo se estira de 0.55x a 1.5x con la velocidad",
   "filamentos: 6 polilíneas dentadas desde la punta, que se abomban 0.12–0.42 a mitad de camino, de 1.6–2.4 de largo y se estiran con la velocidad, más finos y tenues hacia la cola",
   "líneas de velocidad: 3 líneas rectas azules tenues cerca del eje; el largo sigue a la velocidad (hasta unas 2.4)",
   "chispas de estela: 10 motas de un píxel soltadas por donde pasó el dardo, que se desplazan hacia atrás con arrastre, se hunden y se desvanecen",
   "impacto: 4 rayos en estrella, abanico de arcos verticales, anillo de choque orientado hacia el vuelo, resplandor de contacto en la cara del pilar, 14 estelas de chispas con arrastre y gravedad"
  ],
  "params": {
   "strands": "filamentos de rayo",
   "trailLength": "largo de la estela",
   "impactArcs": "arcos de impacto",
   "sparks": "cantidad de chispas"
  }
 },
 "ice-shard": {
  "desc": "Un grupo de hielo afilado vuela hacia adelante, desprendiendo trocitos de hielo y escarcha.",
  "timeline": [
   "formación: el dardo brota de un punto con ~15% de sobreimpulso, las motas de escarcha entran en espiral y el cuerpo retrocede 0.25; las cuatro aletas se abren de golpe en la liberación",
   "lanzamiento: un impulso rápido y después aceleración ease-in hacia el muñeco; gira más rápido y la estela de escarcha se alarga con la velocidad, desprendiendo trozos que dan vueltas y motas de escarcha",
   "impacto: destello blanco azulado pálido, más grande en los dos primeros frames, que colapsa en 0.15 s; un anillo de escarcha orientado hacia el vuelo sale disparado con ease-out-expo, se frena y se adelgaza",
   "el dardo se rompe en 12 fragmentos: salen disparados hacia atrás y hacia arriba, pierden velocidad horizontal por arrastre, caen, rebotan una vez y se deslizan hasta detenerse, girando cada vez más lento, y luego se encogen hasta desaparecer en 0.35 s; una mancha de escarcha se extiende rápido y después se desvanece"
  ],
  "layers": [
   "cuerpo: bipirámide de hielo sólido (1.4 de largo, 0.34 de ancho) más cuatro aletas de 0.9 x 0.17 inclinadas hacia adentro en el frente y abiertas en la parte trasera",
   "el hielo usa una rampa de color fría y sólida de 5 pasos, bordes más oscuros y brillos casi blancos",
   "punta: un destello blanco de cuatro puntas con brazos de 2 px",
   "estela: 6 trocitos de hielo que dan vueltas y 20 motas de escarcha soltados por donde pasó el dardo, que se desplazan con arrastre; la estela de escarcha se estira de 0.6 a 2.0 con la velocidad",
   "escombros: 12 fragmentos que dan vueltas con arrastre y gravedad, un rebote y luego reposo; 3 bocanadas de escarcha blanca se hinchan rápido y se desvanecen con tramado"
  ],
  "params": {
   "shards": "cantidad de fragmentos",
   "fins": "aletas",
   "spin": "velocidad de giro",
   "ringSize": "tamaño del anillo de escarcha"
  }
 },
 "arcane-missile": {
  "desc": "Tres cristales mágicos giran entre sí mientras vuelan, dejando formas brillantes como estela.",
  "timeline": [
   "reunión: tres cristales violetas se agrupan en el inicio en un giro cerrado que acelera cada vez más y retroceden 0.12",
   "liberación: los cristales se separan de golpe formando una hélice de radio 0.28 (unos 20% de sobreimpulso) con un impulso rápido hacia adelante",
   "los cristales orbitan entre sí mientras aceleran con ease-in, y la órbita también se acelera (de 1 a 4 vueltas/s aproximadamente); las estelas punteadas en hélice se estiran con la velocidad y van brotando runas pequeñas en el camino",
   "en los últimos 0.15 s los tres convergen en un mismo punto de contacto",
   "impacto: destello violeta blanco, más grande en los dos primeros frames; un anillo sale disparado con ease-out-expo, se frena y se adelgaza; 7 runas macizas aparecen, vuelan rápido hacia afuera, luego flotan, parpadean y se encogen hasta desaparecer; las chispas se frenan por arrastre; las estelas se desvanecen desde la cola"
  ],
  "layers": [
   "cristales: 3 bipirámides violetas sólidas (0.32 x 0.15) orientadas según la tangente de la hélice, con un destello blanco de cuatro puntas en cada extremo",
   "estelas en hélice: líneas finas de 18 segmentos que cubren los últimos 0.7 s de cada trayectoria, de brillante a tenue, y se estiran de forma natural a medida que aceleran; salpicadas de puntos blancos que se reordenan cada 2 frames",
   "runas: tarjetas de glifos macizos de 5x5 (de unos 0.2) que brotan de las estelas y flotan hacia arriba en vuelo; 7 estallan en el impacto",
   "chispas de impacto: 10 estelas cortas violeta blanco, rápidas al salir y luego frenadas por el arrastre",
   "suelo: una luz violeta sigue al enjambre; un charco de resplandor que se desvanece en el impacto"
  ],
  "params": {
   "missiles": "cantidad de misiles",
   "helixRadius": "radio de la hélice",
   "orbitSpeed": "velocidad orbital",
   "runes": "runas de impacto"
  }
 },
 "continuous-beam": {
  "desc": "Un rayo constante tiene luz arremolinándose a su alrededor y chispas donde impacta.",
  "timeline": [
   "carga: dos anillos pequeños aparecen frente al cristal rojo sobre su pedestal (con sobreimpulso) y la punta del cristal se ilumina",
   "disparo: un destello blanco en la fuente; la cabeza del rayo arranca de golpe y acelera hacia el pilar (llega en 0.23 s); al llegar, el punto de impacto es el más grande y brillante y el rayo el más grueso, y se estabiliza en 0.3 s",
   "sostenimiento: núcleo fino blanco incandescente dentro de una vaina roja, con 3 hilos rojos en espiral a su alrededor; picos en 1.0, 1.65 y 2.25 s: el rayo se engrosa y se ilumina de inmediato y luego vuelve suavemente (decaimiento cúbico), los hilos se aceleran y después se frenan, un anillo estalla desde el punto de impacto con ease-out-expo y las chispas salen con más fuerza",
   "detención: la cola del rayo se retrae del cristal al pilar con un ease-in que acelera, los hilos se acortan con ella y los anillos de la fuente colapsan; un último destello en el impacto cuando llega la cola",
   "el resplandor del impacto y las últimas chispas se desvanecen"
  ],
  "layers": [
   "fuente: un cristal rojo que flota sobre un pedestal de piedra (0.4 x 0.4 x 0.74), apuntando al objetivo, con dos anillos verticales de radio 0.12 / 0.2 delante",
   "rayo: vaina roja de 0.22 de ancho (intensidad 0.55) más un núcleo blanco incandescente de 0.07 de ancho; el ancho parpadea levemente por frame y crece hasta un 60% en un pico",
   "hilos: 3 hélices finas de radio 0.1 (unas 1.6 vueltas por unidad) que rotan hacia adelante a lo largo del rayo, más anchas y rápidas durante un pico",
   "impacto: punto blanco incandescente, anillo pequeño y anillos de pico en la cara del pilar; 14 chispas en un ciclo de 0.5 s salen hacia arriba y hacia atrás, se frenan por arrastre y caen por gravedad",
   "suelo: 8 charcos de luz roja superpuestos a lo largo del rayo"
  ],
  "params": {
   "beamWidth": "ancho del haz",
   "threads": "hilos",
   "threadSpin": "giro de los hilos",
   "sparks": "cantidad de chispas"
  }
 },
 "pulse-beam": {
  "desc": "Bolas brillantes se encienden a lo largo de un rayo mientras anillos avanzan.",
  "timeline": [
   "inicio: tres anillos concéntricos pequeños aparecen frente al cristal (con sobreimpulso); un rayo fino arranca desde la punta y acelera hacia el muñeco",
   "sostenimiento: una bola cada 0.3 s (alternando grandes y pequeñas; las grandes en 0.1, 0.7, 1.3 s...), cada una sale de golpe de la boca del emisor, se suaviza y luego acelera hacia el muñeco (llega en 0.5 s), estirándose en una estela corta cuando va rápido; un par de anillos verticales aparece cada 0.45 s y viaja por el rayo de la misma manera; cada disparo hace destellar los anillos de la fuente e impulsa hacia adelante el flujo de segmentos",
   "impacto: cada bola que llega hace saltar el anillo de impacto de inmediato, que luego se estabiliza con decaimiento cúbico; las bolas grandes (0.6, 1.2, 1.8, 2.4, 3.0 s) además disparan un anillo de choque que se expande con ease-out-expo y se adelgaza a medida que crece",
   "detención: cesa la emisión, la cola del rayo se retrae hacia el muñeco con ease-in, los anillos de la fuente colapsan y las bolas y anillos restantes terminan su recorrido y desaparecen",
   "el anillo de impacto y las motas ascendentes se desvanecen"
  ],
  "layers": [
   "fuente: un cristal verde azulado que flota sobre un pedestal de piedra, con tres anillos concéntricos de radio 0.08 / 0.14 / 0.2 que parpadean por turnos y destellan todos juntos en cada disparo",
   "rayo: un núcleo de 0.03 de ancho más segmentos brillantes de 0.12 de largo cada 0.3 unidades, que fluyen hacia adelante a una base de 3 unidades/s y se impulsan en cada disparo",
   "bolas: las grandes son un orbe blanco incandescente de radio 0.12 dentro de un halo verde azulado de 0.3; las pequeñas, de 0.08 en 0.2; a velocidad dejan una estela detrás",
   "anillos: anillos finos blancos y verde azulados de radio 0.22 orientados hacia el vuelo, en pares separados por 0.12, que aparecen desde cero en la boca del emisor",
   "impacto: un anillo de radio 0.25 frente al muñeco (se hincha en cada llegada y luego se estabiliza), anillos de choque de las bolas grandes y 10 motas que suben rápido y después se frenan"
  ],
  "params": {
   "beamWidth": "ancho del rayo",
   "ballSize": "tamaño de la bola",
   "ringSize": "tamaño del anillo",
   "motes": "motas ascendentes"
  }
 },
 "charged-beam": {
  "desc": "La luz se concentra antes de que se dispare una ráfaga constante, con destellos y anillos donde impacta.",
  "timeline": [
   "carga: el punto de enfoque frente al cristal se hincha, 20 chispas entran en espiral con ease-in, cada vez más rápido, 3 arcos lo orbitan acelerando y se cierran, el cristal acelera su giro y la luz dorada en el suelo se intensifica",
   "compresión: en los últimos 0.2 s antes del disparo, el enfoque se reduce a la mitad con ease-in y los arcos se cierran al máximo",
   "disparo: destello blanco en el enfoque (más grande en los dos primeros frames); un anillo estalla con ease-out-expo; la gruesa cabeza del rayo acelera con ease-in y golpea el pilar en 0.12 s",
   "sostenimiento: rayo de tres capas (halo / dorado / núcleo blanco); un abultamiento sale del enfoque cada 0.12 s y acelera a lo largo del rayo, de modo que el ancho se ensancha y se estrangula; al llegar y en los picos de 2.4 y 3.1 s, el rayo se engrosa y se ilumina de inmediato con decaimiento cúbico, un gran anillo de choque estalla en el impacto y las chispas salen con más fuerza; un anillo grande respira en el impacto y un anillo pequeño que se adelgaza estalla cada 0.35 s",
   "detención: el enfoque colapsa con ease-in y la cola del rayo acelera hacia el pilar; cuando llega, el gran anillo de impacto se expande una última vez con ease-out-expo y se desvanece"
  ],
  "layers": [
   "fuente: un cristal dorado que flota sobre un pedestal de piedra; punto de enfoque 0.1 delante (orbe blanco incandescente, radio de 0.03 a 0.14, que se reduce a 0.07 justo antes de disparar)",
   "chispas entrantes: 20 estelas cortas que entran en espiral con ease-in desde un radio de 1.0–1.4 hasta el enfoque, en un ciclo de 0.6 s",
   "arcos orbitales: 3 arcos de 140 grados sobre ejes giratorios, que giran más rápido a medida que crece la carga, con radio de 0.42 a 0.3",
   "rayo: halo de 0.5 de ancho (0.45) + capa dorada de 0.24 de ancho + núcleo blanco de 0.09 de ancho; abultamientos de radio 0.22, uno cada 0.12 s, que aceleran a lo largo de toda la longitud en 0.5 s",
   "impacto: resplandor de radio 0.45, un anillo grande de unos 0.75 orientado hacia el rayo, anillos pequeños periódicos, anillos de choque de los picos y 18 chispas con arrastre y gravedad"
  ],
  "params": {
   "beamWidth": "ancho del haz",
   "chargeSparks": "chispas de carga",
   "orbitArcs": "arcos orbitales",
   "impactSparks": "chispas de impacto"
  }
 },
 "arc-ray": {
  "desc": "Un rayo blanco azulado conecta dos extremos, con pequeñas ramificaciones y chispas en el impacto.",
  "timeline": [
   "carga: el resplandor del cristal se hincha mientras 6 chispas son absorbidas con aceleración; justo antes de disparar se contrae a un punto",
   "disparo: el rayo principal sale del cristal y acelera hasta golpear el muñeco en 0.14 s",
   "impacto: el mayor destello blanco incandescente y 6 rayos en estrella en los dos primeros frames, que colapsan rápido; un anillo sale disparado, se frena y se adelgaza; las chispas estallan rápido, el arrastre las frena y la gravedad las hace caer",
   "sostenimiento: el rayo principal se vuelve a bifurcar cada 0.07 s; los picos en 1.1, 1.75 y 2.4 s lo engrosan y lo hacen destellar al instante, encienden todos los arcos laterales y hacen saltar un anillo pequeño en el impacto, y luego vuelve suavemente a la normalidad",
   "detención: la cola del rayo se retrae de izquierda a derecha, acelerando hacia el muñeco; el cristal se apaga",
   "el destello del impacto colapsa rápido y el frame queda vacío"
  ],
  "layers": [
   "rayo principal: rayo dentado de 2 px (5 subdivisiones) con un halo azul pálido y 3 bifurcaciones cortas; unas 1.8x más ancho durante un pico",
   "arcos laterales: 4 arcos finos de 1 px que aparecen y desaparecen, más dentados que el rayo principal",
   "destellos en los extremos: punto blanco incandescente más halo en ambos extremos, con 3 púas cortas hacia arriba y hacia abajo en el extremo del impacto",
   "anillo de impacto: un anillo orientado a lo largo del rayo, radio 0.2→1.2 con ease-out-expo, que se adelgaza a medida que crece",
   "chispas: una ráfaga de 14 en el impacto y luego un goteo constante; estelas blanco azuladas estiradas por la velocidad, frenadas por el arrastre y atraídas por la gravedad",
   "decorado: cristal azul sobre un pedestal de piedra a la izquierda (fuente) y muñeco de entrenamiento a la derecha (objetivo)",
   "suelo: luz azul fría a lo largo del rayo, más brillante en ambos extremos y durante los picos"
  ],
  "params": {
   "boltWidth": "ancho del rayo",
   "forks": "cantidad de bifurcaciones",
   "sideArcs": "arcos laterales",
   "sparks": "cantidad de chispas"
  }
 },
 "healing-field": {
  "desc": "Un patrón mágico emite anillos de luz y cruces flotantes para curar.",
  "timeline": [
   "el sigilo aparece hacia afuera con ~8% de sobreimpulso: anillo interior, hexagrama, banda de runas, anillo exterior",
   "sostenimiento: un pulso cada 0.8 s (0.5, 1.3, 2.1, 2.9 s): el sigilo destella, un anillo sale disparado y luego se frena; las cruces flotan hacia arriba y las motas centellean",
   "final: el sigilo se apaga de afuera hacia adentro"
  ],
  "layers": [
   "sigilo en el suelo: anillo exterior doble, banda de 24 runas macizas, hexagrama (dos triángulos), cruz central",
   "la banda de runas gira lentamente en sentido antihorario y el hexagrama en sentido horario",
   "anillo de pulso: uno por pulso, radio 0.3→1.9 con ease-out-expo, que se adelgaza y se desvanece a medida que crece",
   "cruces ascendentes: 14 cruces de 5x5 píxeles que suben y se desvanecen",
   "motas: hilos de luz verticales finos que suben desde el suelo, más destellos de cuatro puntas",
   "resplandor del suelo: el suelo dentro del sigilo se tiñe de verde menta"
  ],
  "params": {
   "crosses": "cruces ascendentes",
   "spin": "giro del sigilo",
   "pulseSize": "tamaño del anillo de pulso",
   "motes": "hilos de luz"
  }
 },
 "burning-ground": {
  "desc": "Grietas rojas brillan en el suelo mientras las llamas no dejan de subir y desvanecerse.",
  "timeline": [
   "una chispa blanca incandescente en el centro, más grande en los primeros frames, que se encoge en 0.3 s",
   "el sigilo brota del centro: escala a ~110% en 0.47 s y vuelve a 100% mientras arde hacia afuera, girando rápido y después más lento",
   "sostenimiento: cada llama alcanza su altura máxima en 0.15 s (leve sobreimpulso), se balancea y luego se encoge en 0.45 s; tres llamaradas en 1.1, 2.0 y 2.9 s: las grietas destellan, un anillo de fuego sale disparado del centro al borde y se frena, las llamas bajo el anillo saltan a 1.8x y se lanza hacia arriba un rocío de chispas",
   "final: las llamas se encogen cada vez más rápido en 0.55 s y el sigilo se erosiona mediante una disolución de ruido que acelera"
  ],
  "layers": [
   "sigilo en el suelo (radio por defecto 1.72): anillo exterior con 72 dientes hacia afuera, banda de 28 runas macizas (giro lento), anillo interior doble y cubo de anillo doble",
   "4 hojas curvas: arcos de guadaña de doble línea que salen en espiral desde el cubo y giran con la banda de runas",
   "grietas: fisuras brillantes rojo oscuro a partir de líneas de contorno de ruido, tenues en reposo y con destellos blancos incandescentes donde las barre el anillo de la llamarada",
   "lenguas de fuego: ~34 tarjetas de llama orientadas a la cámara, de base ancha y punta puntiaguda que se balancea; núcleo blanco incandescente y borde rojo profundo; un lugar nuevo en cada ciclo",
   "llamarada: un anillo de fuego en el suelo por llamarada (de 0.13 a 0.03 de ancho, con crecimiento ease-out-expo) más 12 estelas de chispas lanzadas hacia arriba a gran velocidad, frenadas por el arrastre y atraídas de vuelta por la gravedad",
   "brasas: 14 chispas de un píxel que despegan rápido y luego flotan hacia arriba y de costado; el suelo se tiñe de naranja, más brillante en cada llamarada"
  ],
  "params": {
   "radius": "radio del sigilo",
   "flames": "lenguas de fuego",
   "flameHeight": "altura de la llama",
   "spin": "giro del sigilo"
  }
 },
 "frost-field": {
  "desc": "Un patrón mágico con forma de copo de nieve se enciende hacia afuera, con hielo destellando por encima.",
  "timeline": [
   "una estrella de cuatro puntas destella en el centro, más grande en los primeros frames, y se encoge en 0.4 s",
   "el sigilo de copo de nieve brota del centro: escala a ~110% en 0.5 s y se asienta mientras se dibuja hacia afuera (cubo hexagonal, copo de 6 brazos, hexágono, banda de runas, anillo dentado), girando rápido y después más lento",
   "los cristales de hielo aparecen uno por uno: suben disparados desde el suelo hasta su altura de flotación (leve sobreimpulso y se asientan) y escalan desde 0 con un rebote",
   "sostenimiento: los cristales se balancean y giran; dos pulsos de escarcha en 1.3 y 2.3 s: el sigilo destella, un anillo frío sale disparado hasta el borde y se frena, cada cristal da un salto hacia arriba y lanza un destello, y nieve fina cae a la deriva",
   "fractura (estallido): destello blanco en el centro, el sigilo se parte en 24 cuñas que salen disparadas hacia afuera (ease-out-expo) y se disuelven, ~30 astillas de hielo vuelan rápido, se frenan y caen, y los cristales son impulsados hacia arriba y se encogen hasta desaparecer"
  ],
  "layers": [
   "anillo exterior (radio por defecto 1.8) con 90 dientes finos hacia afuera, banda de 24 runas macizas (giro lento) y círculo a 0.78x del radio",
   "hexágono (0.76x del radio) que contiene un copo de 6 brazos: 3 pares de ramas laterales de 50 grados por brazo, de largas a cortas; cubo hexagonal pequeño con un punto blanco",
   "luz de escarcha: el suelo dentro del sigilo se tiñe de azul hielo, más brillante en cada pulso",
   "hielo flotante: 7 cristales bipiramidales esbeltos (sólidos, proyectan sombra) de 0.5 de largo, que se balancean a una altura de 0.45–1.05 y giran, con destellos de cuatro puntas",
   "anillo de pulso: un anillo en el suelo por pulso, de 0.12 a 0.03 de ancho, con ease-out-expo de 0.2 hasta el borde",
   "fractura: 24 cuñas empujadas hacia afuera más 30 líneas cortas de astillas de hielo (arrastre + gravedad); 16 motas de polvo de hielo centellean y caen a la deriva"
  ],
  "params": {
   "radius": "radio del sigilo",
   "crystals": "cristales flotantes",
   "shards": "astillas de fractura",
   "spin": "giro del sigilo"
  }
 },
 "magic-barrier": {
  "desc": "Un escudo semicircular se eleva desde el suelo con cuadrados brillantes en su superficie.",
  "timeline": [
   "un cuadrado pequeño se enciende en el centro, el sigilo del suelo brota (hasta ~110% y luego se asienta) y se extiende: dos cuadrados cruzados, anillo interior, banda de runas, anillo dentado; los cuadrados giran rápido y después se frenan",
   "la cúpula crece desde el suelo fila por fila (rápido al principio y más lento cerca de la cima), con un borde brillante que acompaña el frente de crecimiento",
   "fijación: la cúpula destella y rebota (oscilación amortiguada de +7% del radio) y el anillo de la base destella",
   "sostenimiento: los cuadrados contrarrotan y los cuadrados de las celdas parpadean cada 0.15 s; pulsos de energía en 1.9 y 2.8 s: una banda brillante sube de la base a la cima en 0.5 s (frenándose en la cima), la grilla destella y se asienta lentamente; las motas cuadradas despegan rápido y luego flotan",
   "ruptura (estallido): la cúpula destella, el sigilo del suelo se parte en 8 cuñas que salen volando (ease-out-expo), las celdas de la cúpula se desprenden de abajo hacia arriba y 16 partículas cuadradas salen disparadas, se frenan y caen"
  ],
  "layers": [
   "sigilo en el suelo (anillo exterior 1.8 para una cúpula de 1.5): anillo exterior con 60 dientes, banda de runas que alterna guiones y runas macizas, círculo a 1.47",
   "dos cuadrados (circunradio 1.2) desfasados 45 grados forman una estrella de 8 puntas; cuadrado pequeño de 0.3 en el centro",
   "cúpula (radio por defecto 1.5): grilla brillante de 20 celdas de longitud x 6 de latitud, más brillante en el borde fresnel y más tenue en la cara trasera",
   "cuadrados parpadeantes: alrededor del 20% de las celdas muestra un cuadrado interior sólido, que se vuelve a sortear cada 0.15 s",
   "banda de pulso: una banda brillante de latitud de 0.12 de ancho que sube por la cúpula; el anillo de la base en el suelo destella con ella",
   "motas: 10 motas cuadradas de 2x2 suben dentro de la cúpula; en la ruptura, 16 partículas cuadradas de 2x2 salen volando con arrastre y gravedad"
  ],
  "params": {
   "domeRadius": "radio de la cúpula",
   "cells": "columnas de la grilla",
   "spin": "giro del sigilo",
   "motes": "motas"
  }
 },
 "fire-explosion": {
  "desc": "Una bola de fuego estalla con un anillo de humo y luego se enfría hasta convertirse en humo y pequeñas brasas.",
  "timeline": [
   "detonación: los 2 primeros frames son los más grandes y brillantes, un destello blanco de radio 1.9 con 8 rayos en estrella; la bola de fuego ya aparece de ~0.8 de tamaño, blanca pura",
   "la bola de fuego se expande de golpe a ~1.1 con ease-out-expo; el destello colapsa en 0.16 s",
   "las chispas salen disparadas con estelas de humo, se frenan por el arrastre y caen por gravedad; las ondas de fuego en el suelo se expanden, se frenan y se adelgazan a medida que crecen; el humo gris rueda por el piso, rápido y después lento",
   "la bola de fuego se enfría de abajo hacia arriba: blanco → naranja → lóbulos de humo oscuro con bordes naranjas del lado iluminado; sube rápido y después se frena",
   "los lóbulos de humo se encogen y colapsan rápido (ease-in-cubic); unas pocas brasas bajan revoloteando",
   "una calcomanía (decal) hexagonal de grieta de lava se enciende en 0.07 s, brilla durante un buen rato y luego se apaga rápido"
  ],
  "layers": [
   "bola de fuego: 16 lóbulos sólidos (radio 0.34–0.54 x radio de la explosión) agrupados en una cúpula que se hincha; cada lóbulo recorre las rampas de color blanco incandescente, naranja, brasa y humo según su altura",
   "rampa de brasa: violeta grisáceo oscuro en sombra, salta a naranja en el lado iluminado para simular grietas brillantes en el humo",
   "destello de detonación: halo grande más 8 líneas de rayos en estrella, que se encogen con (1 − progreso)²",
   "chispas: 14 por defecto, puntos con arrastre + gravedad y estelas de humo gris de 5 segmentos (naranjas durante los primeros 0.15 s)",
   "ondas de fuego en el suelo: 3 bandas concéntricas irregulares por defecto, con ease-out-expo hasta un radio de 1.9, que se adelgazan y se desvanecen",
   "anillo de humo en el piso: 14 bocanadas gris claro por defecto que ruedan hacia afuera con una curva de arrastre hasta un radio de ~2 y se desvanecen con tramado",
   "quemadura: mancha oscura en el suelo más un patrón de grietas de celdas hexagonales de radio 0.95 con juntas naranjas brillantes",
   "luz: un charco de luz naranja amplio en la detonación y luego siguiendo las ondas y las grietas"
  ],
  "params": {
   "blastRadius": "radio de la explosión",
   "sparks": "cantidad de chispas",
   "ripples": "ondas de fuego",
   "smokeRing": "bocanadas de humo en el piso"
  }
 },
 "energy-burst": {
  "desc": "Una luz azul blanquecina estalla en rayos ramificados y después se desvanece en destellos dispersos.",
  "timeline": [
   "carga: un núcleo pequeño azul blanquecino a ras del suelo se hincha un poco y luego se contrae de golpe hasta un punto (ease-in-back); un anillo debajo acelera hacia adentro y 8 motas son absorbidas hacia el centro",
   "estallido: los primeros 2 fotogramas son los más grandes y brillantes, un gran destello blanco; 10 arcos se disparan hasta su longitud completa de 1.45 a 2.2 en 0.04 s con ease-out-expo",
   "el arbusto de arcos se vuelve a quebrar cada 0.055 s y parpadea hasta apagarse al azar; el anillo del suelo corre hasta un radio de 1.6 (ease-out-expo) y se adelgaza, el piso de adentro se tiñe de azul; las chispas salen disparadas y luego se frenan por la resistencia",
   "cada arco se acorta y se corta de golpe (ease-in-cubic), dejando pequeñas chispas",
   "carga residual: dos parpadeos breves de un solo arco a los 0.96 s y 1.38 s (pulsos), y después nada"
  ],
  "layers": [
   "núcleo: orbe blanco incandescente de radio 0.12 dentro de un halo azul de 0.5; el halo se expande hasta 1.5 en el fotograma del estallido",
   "arcos: 10 rayos dentados por defecto (5 subdivisiones, 2 ramas cada uno), núcleo blanco de 1 px con un halo azul pálido 4 veces más ancho",
   "repartidos de manera uniforme alrededor del círculo con una elevación de 13° a 48° para formar un arbusto que se abre hacia arriba; la longitud escala con \"alcance del arco\"",
   "anillo del suelo: un anillo brillante que corre desde un radio de 0.25 a 1.6 con ease-out-expo, con el ancho encogiendo de 0.12 → 0.025; el piso de adentro se tiñe de azul claro, sin relleno",
   "chispas: 14 píxeles azul blanquecinos por defecto, que salen volando con una curva de resistencia y un poco de gravedad",
   "el suelo se tiñe de azul, pulsando con los arcos"
  ],
  "params": {
   "arcs": "cantidad de arcos",
   "reach": "alcance del arco",
   "branches": "ramas por arco",
   "sparks": "cantidad de chispas"
  }
 },
 "shockwave": {
  "desc": "Un anillo de polvo corre hacia afuera y levanta nubes antes de que unas piedritas caigan de vuelta.",
  "timeline": [
   "impacto: los primeros 2 fotogramas son los más grandes y brillantes, un punto de impacto blanco (radio 0.9) en el centro",
   "12 chorros de polvo se disparan hacia arriba y afuera hasta su longitud completa en 0.08 s (ease-out-expo), y luego sus raíces se desplazan hacia afuera mientras se desvanecen",
   "un anillo de choque pálido corre por el suelo desde un radio de 0.15 a 2.1 con ease-out-expo, con ancho de 0.17 → 0.03, adelgazándose y desvaneciéndose; un segundo anillo más tenue lo sigue con ease-out-cubic",
   "el polvo se hincha hacia afuera con una curva de resistencia (la mayor parte de la distancia en los primeros 0.2 s) y convierte un disco sólido en un anillo en forma de rosquilla; el centro se despeja",
   "las piedras salen despedidas hacia arriba, se frenan en horizontal por la resistencia, caen por la gravedad y rebotan una vez",
   "el anillo de polvo sube lentamente, se hincha y se disuelve con tramado"
  ],
  "layers": [
   "anillos de choque: un anillo brillante en el suelo más otro más tenue y lento, blanco cálido; el radio escala con \"radio de la onda expansiva\"",
   "chorros de polvo: 12 líneas afiladas por defecto que se inclinan hacia arriba desde el centro, de 0.6 a 1.1 de largo, que desaparecen en 0.45 s",
   "anillo de polvo: 18 bocanadas sólidas rugosas externas y 8 internas por defecto (radio 0.17–0.43, tamaños variados, la mitad hundidas en el suelo) sobre una rampa de arena de 5 pasos; las internas se despejan primero",
   "las bocanadas se ubican bajas en el suelo, se hinchan rápido en los primeros 0.15 s y después se agrandan lentamente otro 50%; sus sombras proyectadas le dan volumen al anillo",
   "escombros: 12 piedritas low-poly por defecto, de color violeta grisáceo oscuro"
  ],
  "params": {
   "radius": "radio de la onda expansiva",
   "dust": "bocanadas de polvo",
   "jets": "chorros de polvo",
   "debris": "cantidad de escombros"
  }
 },
 "ice-shatter": {
  "desc": "Las grietas se iluminan en los pilares de hielo antes de que estallen en trozos de hielo que salen volando.",
  "timeline": [
   "12 púas de hielo se clavan hacia arriba en rápida secuencia con ease-out-back, se pasan ~15% y se asientan; la del centro mide 1.9 de alto, las exteriores se inclinan hacia afuera; un anillo de escarcha sale disparado (ease-out-expo)",
   "bocanadas de niebla de escarcha se hinchan alrededor de la base",
   "agrietamiento: a los 0.35 s unas grietas blancas en zigzag se encienden, trepan por las púas y parpadean más rápido; las púas tiemblan con más fuerza y en los últimos 0.12 s se hinchan levemente y luego se contraen (ease-in-back)",
   "rotura: los primeros 2 fotogramas son los más grandes y brillantes, un gran destello blanco y un anillo de choque blanco",
   "cada púa se rompe en 3 cristales giratorios que salen disparados, se frenan por la resistencia y caen por la gravedad; la niebla es empujada hacia afuera",
   "los cristales quedan dispersos en el suelo y luego se encogen hasta desaparecer; la niebla se despeja al final"
  ],
  "layers": [
   "púas: 12 por defecto, cristales de bipirámide de 4 caras (0.24–0.36 de ancho), más anchos a un cuarto de la base, rampa de azul hielo de 6 pasos; la altura escala con \"altura de las púas\"",
   "grietas: un zigzag blanco de 3 segmentos en el lado de cada púa que mira a la cámara, que crece desde la raíz hacia arriba",
   "fragmentos: 3 cristales pequeños por púa por defecto (0.3–0.5 de largo), que giran en vuelo y quedan planos al aterrizar",
   "niebla: 8 bocanadas translúcidas rugosas de color azul pálido por defecto, más un resplandor frío en el centro después de la rotura",
   "suelo: un anillo de escarcha en la clavada y otro en la rotura, charco de luz azul hielo; destellos de cuatro puntas en las púas y los fragmentos"
  ],
  "params": {
   "spikes": "cantidad de púas",
   "height": "altura de las púas",
   "fragments": "fragmentos por púa",
   "mist": "bocanadas de niebla"
  }
 },
 "wind-vortex": {
  "desc": "El viento gira en espiral hacia arriba, arrastra hojas por su centro y atrae polvo.",
  "timeline": [
   "preparación: la niebla verde azulada se eleva; un cuenco bajo de bandas de viento gira despacio y se cierra ~15%, con el giro acelerando de 0.15x a 0.5x",
   "lanzamiento: el embudo se levanta de golpe en 0.6 s (ease-out-back, ~8% de exceso de altura), el giro salta a 1.7x en 0.06 s y se asienta en 1x a lo largo de 1.1 s; un anillo de presión cruza el suelo (ease-out-expo), la niebla se sopla hacia afuera y luego se aspira de vuelta",
   "sostenimiento: las bandas giran en sentido antihorario y suben; ráfagas a los 1.5, 2.3 y 3.05 s: giro +80% (ataque de 0.04 s, decaimiento cúbico en 0.9 s), el embudo se abomba 14%, la parte superior se balancea más ampliamente, un anillo más pequeño brota en el suelo, las hojas salen despedidas hacia afuera",
   "final: el giro decae de forma exponencial; la base se despega con aceleración, la parte superior se aplana rápido y después más lento (ease-out) en un remolino ancho y cae rápido; las hojas salen volando con resistencia y caen"
  ],
  "layers": [
   "embudo: radio de 0.14 en la base a 1.15 en la parte superior, 2.75 de alto (alto y ancho son parámetros ajustables); el eje superior se balancea en un círculo de 0.22",
   "movimiento: cada giro y ascenso lee una fase integrada a partir de la curva de velocidad, nunca una velocidad angular fija",
   "bandas: 13 tiras en medialuna (0.2–0.4 de ancho) sobre la superficie del embudo, cada una envuelve ~260° y sube 0.45, superponiéndose en un cono sólido; borde superior brillante, labio inferior verde azulado oscuro, mitad trasera a ~55% de brillo",
   "hilos: 5 líneas espirales de un píxel justo afuera del embudo, brillantes adelante y tenues atrás",
   "hojas: 14 hojas cuadradas pequeñas (de verde a amarillo, 5 pasos) dan vueltas hacia arriba, y el sombreado cambia a medida que giran",
   "suelo: 16 bolas de niebla verde azulada (esferas translúcidas iluminadas con tramado Bayer) medio hundidas alrededor de la base, 3 anillos de arco rotos que giran, anillos de presión que se adelgazan a medida que crecen, charco de luz verde azulado bajo la base"
  ],
  "params": {
   "funnelHeight": "altura del embudo",
   "funnelWidth": "ancho del embudo",
   "spin": "velocidad de giro",
   "leaves": "cantidad de hojas"
  }
 },
 "dust-devil": {
  "desc": "Bandas de arena giran en espiral hacia arriba alrededor de un centro abierto, con arenilla volando cerca.",
  "timeline": [
   "preparación: el polvo se levanta del suelo; un cuenco bajo de bandas de arena gira despacio y se cierra ~15%, con el giro acelerando de 0.15x a 0.5x",
   "lanzamiento: el embudo se levanta de golpe en 0.6 s (ease-out-back, ~8% de exceso), el giro salta a 1.7x en 0.06 s y luego se asienta; la nube de la base se sopla hacia afuera y se aspira de vuelta, un anillo de piedritas sale volando con resistencia y cae por gravedad; un anillo de presión cruza el suelo (ease-out-expo, adelgazándose)",
   "sostenimiento: bandas de arena rotas giran y suben, el hueco interior se ve a través de los espacios; ráfagas a los 1.45, 2.25 y 3 s: giro +80% (ataque de 0.04 s, decaimiento cúbico en 0.9 s), el embudo se abomba 14%, las nubes de la corona son empujadas hacia afuera, un anillo más pequeño brota en el suelo",
   "final: el giro decae de forma exponencial; el embudo se afloja de abajo hacia arriba con aceleración, la parte superior se expande rápido y después más lento y cae; la nube del suelo se extiende y se disuelve con tramado, la arenilla sale volando con resistencia y cae"
  ],
  "layers": [
   "embudo: radio de 0.18 en la base a 1.0 en la parte superior, 2.7 de alto (alto y ancho son parámetros ajustables), el eje superior se balancea en un círculo de 0.2",
   "movimiento: cada giro y ascenso lee una fase integrada a partir de la curva de velocidad, nunca una velocidad angular fija",
   "bandas: 11 tiras anchas en medialuna (0.25–0.45) sobre el embudo, cada una envuelve ~250°; el ruido abre 2–3 agujeros en cada una; borde superior beige pálido, labio inferior marrón oscuro, mitad trasera al 50%",
   "nube de la base: 18 bolas de arena rugosas con tramado (radio 0.3–0.5) rodean la base, medio hundidas; 10 bocanadas superpuestas más delgadas (radio 0.3–0.45) rodean el borde superior como una corona de nube",
   "arenilla: 23 fragmentos (~40% piedritas pequeñas low-poly, el resto granos de un píxel) suben en espiral por la parte exterior; unas 8 piedritas más se lanzan hacia afuera en el lanzamiento",
   "suelo: 2 anillos de arco marrones rotos que giran, anillos de presión que se adelgazan a medida que crecen, charco de luz tenue color arena bajo la base"
  ],
  "params": {
   "funnelHeight": "altura del embudo",
   "funnelWidth": "ancho del embudo",
   "spin": "velocidad de giro",
   "grit": "cantidad de arenilla"
  }
 },
 "fire-vortex": {
  "desc": "Llamas naranjas giran en espiral hacia arriba e iluminan el polvo y el humo de abajo.",
  "timeline": [
   "preparación: humo iluminado de naranja se eleva; un cuenco bajo de bandas de fuego gira despacio y se cierra ~15%, con el giro acelerando de 0.15x a 0.5x",
   "lanzamiento: el embudo de fuego se levanta de golpe en 0.6 s (ease-out-back, ~8% de exceso), el giro salta a 1.7x en 0.06 s y luego se asienta; un anillo de fuego cruza el suelo (ease-out-expo, adelgazándose) y una lluvia de brasas estalla hacia afuera",
   "sostenimiento: 12 bandas de fuego giran y suben, sus bordes superiores se curvan en lenguas; ráfagas a los 1.5, 2.3 y 3.05 s: giro +80% (ataque de 0.04 s, decaimiento cúbico en 0.9 s), el embudo se abomba 14%, el calor interior y la luz del fuego se avivan y luego bajan; las brasas vuelan más lejos",
   "final: el giro decae de forma exponencial; la base se apaga con aceleración, la parte superior se expande rápido y después más lento en un anillo horizontal ancho de fuego, se oscurece a rojo profundo y cae; el humo se desvanece"
  ],
  "layers": [
   "embudo: radio de 0.16 en la base a 1.1 en la parte superior, 2.7 de alto (alto y ancho son parámetros ajustables), el eje superior se balancea en un círculo de 0.2",
   "movimiento: cada giro y ascenso lee una fase integrada a partir de la curva de velocidad, nunca una velocidad angular fija",
   "bandas de fuego: 12 tiras en medialuna de 0.25–0.5 de ancho sobre el embudo; labio inferior rojo profundo, cuerpo naranja, borde superior cortado en lenguas con ruido que se vuelven amarillo pálido; mitad trasera al 55%",
   "calor interior: 4 resplandores aditivos a lo largo de los dos tercios inferiores del eje hacen que el interior del embudo se vea más caliente",
   "humo: 16 bolas rugosas con tramado rodean la base, violeta en sombra y naranja rojizo donde reciben luz",
   "brasas: 18 chispas de 1–2 px salen despedidas de forma tangencial (rápido, y después frenadas por la resistencia) y suben a la deriva; la velocidad de lanzamiento sigue el giro en el momento de nacer; un gran charco de luz naranja parpadeante en el suelo, 2 arcos rojo oscuro afuera"
  ],
  "params": {
   "funnelHeight": "altura del embudo",
   "funnelWidth": "ancho del embudo",
   "spin": "velocidad de giro",
   "embers": "cantidad de brasas"
  }
 },
 "energy-vortex": {
  "desc": "Bandas brillantes giran en espiral hacia arriba mientras símbolos mágicos se mueven alrededor del centro abierto.",
  "timeline": [
   "preparación: la niebla de energía violeta brota; un cuenco bajo de bandas brillantes gira despacio y se cierra ~15%, con el giro acelerando de 0.15x a 0.5x",
   "lanzamiento: el embudo se levanta de golpe en 0.6 s (ease-out-back, ~8% de exceso), el giro salta a 1.7x en 0.06 s y luego se asienta; un anillo de luz cruza el suelo (ease-out-expo, adelgazándose); los glifos aparecen de golpe con exceso",
   "sostenimiento: 12 bandas talladas con runas de bloques giran y suben; subidas de energía a los 1.5, 2.3 y 3.05 s: giro +80% (ataque de 0.04 s, decaimiento cúbico en 0.9 s), el embudo se abomba 14%, las runas y el núcleo se avivan y luego bajan, los glifos son empujados hacia afuera y voltean más rápido, un anillo más pequeño brota en el suelo",
   "final: el giro decae de forma exponencial; la base se disuelve con aceleración, la parte superior se expande rápido y después más lento en una banda ancha y cae; los glifos se desplazan hacia afuera con resistencia"
  ],
  "layers": [
   "embudo: radio de 0.15 en la base a 1.1 en la parte superior, 2.7 de alto (alto y ancho son parámetros ajustables), el eje superior se balancea en un círculo de 0.2",
   "movimiento: cada giro y ascenso lee una fase integrada a partir de la curva de velocidad, nunca una velocidad angular fija",
   "bandas: 12 tiras en medialuna de 0.25–0.5 de ancho; labio inferior violeta profundo, cuerpo lila, borde superior casi blanco; una fila de runas de bloques de 5x5 (10 celdas por banda) en la parte que mira al frente; mitad trasera al 50%",
   "glifos: 14 contornos de rombo huecos de 1 px suben a lo largo de la espiral y se aplastan periódicamente para mostrar un volteo",
   "núcleo: 4 resplandores violetas aditivos a lo largo del interior del embudo",
   "suelo: 16 bolas de niebla violeta (esferas translúcidas iluminadas con tramado Bayer) rodean la base, 2 arcos de luz rotos, anillos de luz que se adelgazan a medida que crecen, charco de luz violeta bajo la base"
  ],
  "params": {
   "funnelHeight": "altura del embudo",
   "funnelWidth": "ancho del embudo",
   "spin": "velocidad de giro",
   "glyphs": "cantidad de glifos"
  }
 },
 "smoke-column": {
  "desc": "Bocanadas de humo suben, se expanden y se desvanecen a medida que ascienden.",
  "timeline": [
   "inicio (lanzamiento): la primera bocanada sale disparada del suelo, 5 volutas pequeñas salen despedidas por el suelo en la raíz (ease-out-expo, resistencia, desvanecimiento)",
   "sostenimiento: una bocanada cada 0.15 s, con un impulso a los 0.85, 1.65 y 2.4 s: las bocanadas que nacen en los siguientes 0.35 s son 35% más grandes y se disparan más alto, y otro anillo de volutas sale despedido en la raíz; cada bocanada sale más rápido y se frena a medida que sube (1-(1-a)^2.4), se hincha en 0.25 s y luego sigue creciendo despacio; la columna se balancea en una curva en S y se inclina hacia arriba a la derecha",
   "fin: no salen bocanadas nuevas; las que quedan siguen subiendo cada vez más despacio, se expanden y se desvanecen con tramado Bayer; el suelo se despeja primero"
  ],
  "layers": [
   "bocanada: una bola principal más 2 bolas más pequeñas a los costados para un contorno irregular, grano rugoso, violeta en sombra y blanco cálido en la luz, rampa de gris azulado de 6 pasos",
   "movimiento: 2 s de vida, altura 1-(1-a)^2.4 hasta 2.8 (más rápida en la boca del respiradero, frenando con la altura); radio de 0.15 a 0.7 (±20% cada una), la mitad del crecimiento en los primeros 0.25 s; lateral = balanceo senoidal 0.2 + 0.35 de deriva hacia la derecha (viento) + dispersión aleatoria de hasta 0.35 que crece con la altura",
   "desvanecimiento: después de la mitad de su vida la bocanada se disuelve con tramado (en 2D se encoge en su lugar)",
   "suelo: una mancha de hollín oscura de bordes rugosos en la raíz, que se desvanece después del fin; cada impulso envía 5 volutas pequeñas deslizándose por el suelo"
  ],
  "params": {
   "columnHeight": "altura de la columna",
   "puffSize": "tamaño de la bocanada",
   "wind": "deriva del viento"
  }
 },
 "ground-fog": {
  "desc": "La niebla baja se extiende por el suelo, aporta misterio y oculta las zonas bajas.",
  "timeline": [
   "inicio: un parche pequeño (radio 0.4) aparece en el suelo y rueda hacia afuera con ease-out-expo (~80% de expansión a los 0.4 s, y después cada vez más despacio) hasta formar un manto irregular de 3.6 x 2.6",
   "sostenimiento: la textura de ruido de la lámina de niebla fluye hacia la derecha; ráfagas a los 1.4 y 2.6 s: el flujo salta (ataque de 0.05 s) y vuelve con suavidad en 1.2 s (cúbico), el manto se empuja un poco hacia la derecha y los bancos ruedan más rápido",
   "final: primero se abren agujeros en las partes delgadas (el adelgazamiento empieza despacio y luego se acelera), todo el manto se adelgaza con tramado y desaparece"
  ],
  "layers": [
   "tinte del suelo: 6 charcos de luz redondos verde azulados superpuestos tiñen el suelo bajo el manto en 3 pasos translúcidos",
   "lámina de niebla: un plano horizontal a 0.06 sobre el suelo, dos capas de ruido dan densidad; la densidad define la cobertura de píxeles con tramado Bayer (sólida donde es espesa, el suelo se ve donde es delgada), rampa verde azulada pálida de 5 pasos centrada en #a6c9ca",
   "flujo: desplazamiento de la textura = viento x (velocidad base x tiempo + el empuje integrado de cada ráfaga), no un desplazamiento a velocidad constante",
   "bancos de niebla: 14 bolas dibujadas como esferas translúcidas iluminadas con tramado Bayer (sin bordes oscuros) (radio 0.25–0.5) medio hundidas en el suelo a lo largo del manto, que le dan algo de altura a la niebla"
  ],
  "params": {
   "coverage": "cobertura de la niebla",
   "thickness": "espesor de la niebla",
   "wind": "viento (velocidad de flujo)"
  }
 },
 "steam-jet": {
  "desc": "Un chorro angosto de vapor se dispara hacia arriba y se abre en niebla en la parte superior.",
  "timeline": [
   "anticipación: una voluta pequeña se escapa del respiradero y se hincha en dos latidos rápidos (se acumula presión)",
   "ráfaga (lanzamiento): un anillo plano de vapor sale disparado por el suelo (ease-out-expo + resistencia), el frente del chorro sube 3 m a aproximadamente el doble de la velocidad normal y luego se frena",
   "sostenimiento: una bocanada de vapor cada 0.06 s, más rápida en el respiradero y frenando a medida que sube (1-(1-a)^(3 x presión)); pulsos a los 1.15, 1.9 y 2.55 s: las bocanadas que nacen en los siguientes 0.5 s son más grandes y se disparan más alto, las líneas de velocidad se avivan; por encima de 2 m el chorro se ensancha y se divide en dos penachos",
   "fin: la presión del respiradero cae en 0.15 s, el chorro se desprende del fondo, el vapor restante sigue subiendo cada vez más despacio, se expande y se disuelve con tramado"
  ],
  "layers": [
   "respiradero: un bloque de metal oscuro de 0.4 x 0.4, 0.1 de alto, con un agujero redondo más oscuro en el medio",
   "bocanadas de vapor: esferas translúcidas iluminadas (el tramado Bayer define la cobertura), 1.3 s de vida, altura 1-(1-a)^(3 x presión) hasta 3 x (0.92 + 0.08 x presión), presión tomada al nacer: más presión = lanzamiento más rápido y más alto; radio de 0.07 a 0.5; las bocanadas pares/impares se dividen en dos penachos desiguales en la parte superior (el derecho se dobla 0.5 y se divide antes, el izquierdo 0.3), más una dispersión aleatoria que crece con la altura",
   "presión: base 1, +0.6 en la ráfaga y +0.45 por pulso, cada una sube de inmediato y vuelve con suavidad en 0.5 s (cuadrática)",
   "líneas de velocidad: 3 estelas blancas de un píxel corren por la parte inferior del chorro, rápido y después más lento",
   "suelo: un anillo húmedo alrededor del respiradero con una luz blanca tenue mientras sopla"
  ],
  "params": {
   "jetHeight": "altura del chorro",
   "jetWidth": "ancho del chorro",
   "plumeSplit": "división de penachos",
   "speedLines": "líneas de velocidad"
  }
 },
 "smoke-puff": {
  "desc": "Una bocanada se hincha y se desvanece; sirve cuando algo aparece, desaparece o aterriza.",
  "timeline": [
   "anticipación: una pequeña bola de humo en el suelo se contrae (ease-in-back)",
   "pop (estallido): la nube alcanza ~80% de su tamaño en ~0.15 s (ease-out-expo) y está completamente formada a los 0.35 s, una masa con forma de coliflor de unos 1.8 de ancho y 1.4 de alto; cada bulto se pasa ~6% y se asienta; 6 volutas salen disparadas por el suelo y se frenan con la resistencia",
   "suspensión: la nube casi se detiene y solo se hincha otro 25% (aproximación exponencial) mientras sus bultos ruedan suavemente",
   "deriva: empieza a subir y a desplazarse hacia la derecha, tomando velocidad despacio, y se adelgaza con tramado Bayer de abajo hacia arriba; los bultos superiores son los últimos en irse"
  ],
  "layers": [
   "nube: 12 bolas rugosas (radio 0.28–0.42) en 3 niveles que forman una cúpula: 6 en la base, 4 en el medio y 2 arriba; gris lavanda de 6 pasos, sombras violetas, luces blanco cálido",
   "hinchazón: escala general de 0.1x a 1x con ease-out-expo (0.35 s), cada bulto con ~6% de exceso, y después una aproximación exponencial a +25%",
   "volutas en el suelo: 6 bolas pequeñas salen disparadas radialmente por el suelo (inicio rápido, frenadas por la resistencia) y se desvanecen en 0.9 s"
  ],
  "params": {
   "puffSize": "tamaño de la bocanada",
   "wisps": "volutas en el suelo",
   "drift": "cantidad de deriva"
  }
 },
 "flame-surge": {
  "desc": "Un abanico ancho de llamas se eleva y se rompe en pequeñas brasas en los bordes.",
  "timeline": [
   "ignición: una fila de chispas se enciende a lo largo de un arco en el suelo, empezando por el medio",
   "9 lenguas de fuego se disparan hacia arriba desde el medio hacia afuera con ease-out-back, se pasan ~20% antes de asentarse en un abanico que se abre hacia afuera; la del medio mide 1.4 de alto",
   "el muro de fuego se agita: tres oleadas a los 0.8, 1.3 y 1.8 s (un salto brusco de ~35% y después una caída cúbica lenta), cada una lanza un lote de brasas; las lenguas de los extremos se curvan hacia atrás en ganchos",
   "las lenguas se erosionan en manchas separadas y se derrumban rápido (ease-in-cubic)"
  ],
  "layers": [
   "lenguas: 9 tarjetas de llama orientadas a la cámara por defecto (0.8 de ancho, 0.85–1.4 de alto), contorno de gota con ruido de 2 octavas desplazándose hacia arriba, rampa de fuego de 6 pasos que da bandas de color tipo toon",
   "abanico: las lenguas se ubican sobre un arco (2.4 de ancho x ancho del abanico), las exteriores se inclinan 20° hacia afuera",
   "ganchos: una tira de luz afilada que se balancea en cada extremo, curvándose hacia atrás y hacia arriba",
   "brasas: 26 píxeles por defecto se disparan hacia arriba desde las puntas de las lenguas, se frenan por la resistencia, se balancean y desaparecen; las oleadas las lanzan en lotes",
   "suelo: charco de luz de fuego naranja y una banda caliente a lo largo de la base, que se aviva en cada oleada"
  ],
  "params": {
   "tongues": "lenguas de fuego",
   "height": "altura de la llama",
   "fanWidth": "ancho del abanico",
   "embers": "cantidad de brasas"
  }
 },
 "frost-wheel": {
  "desc": "Una rueda de hielo con dientes afilados gira rápido y deja escarcha a su paso.",
  "timeline": [
   "formación: la rueda aparece de golpe desde un punto (~20% de exceso) y acelera su giro desde el reposo en el lugar mientras retrocede 0.2",
   "lanzamiento: un impulso rápido y luego aceleración ease-in hacia el pilar; el giro se acelera con ella (de ~1 a 3.5 vueltas/s) y un anillo de desenfoque de escarcha aparece alrededor de los dientes a velocidad; motas y estelas de escarcha se desplazan hacia atrás con resistencia y se hunden",
   "impacto: destello blanco más grande en los dos primeros fotogramas; un anillo de escarcha que mira hacia el vuelo sale disparado con ease-out-expo, se frena y se adelgaza; la rueda se convierte en un fantasma con tramado que sigue girando cada vez más despacio durante 0.2 s",
   "la rueda se rompe en 8 segmentos curvos de hielo (un diente cada uno) lanzados a lo largo de la tangente del giro; la resistencia los frena, la gravedad los hace caer, se deslizan hasta detenerse, dan vueltas cada vez más despacio y luego se encogen hasta desaparecer; también estallan 10 virutas de hielo pequeñas"
  ],
  "layers": [
   "aro: 22 esferas de hielo sólidas sobre un círculo de radio 0.6 (radio de esfera 0.16), que se leen como un toro de hielo",
   "dientes: 8 púas de hielo hacia afuera (0.44 de largo, 0.2 de ancho) que giran con el aro",
   "resplandor interior: un anillo de luz azul tenue a lo largo del interior del aro; desenfoque de velocidad: un anillo de luz de escarcha en las puntas de los dientes, más brillante cuanto más rápido gira",
   "trail: 30 motas de escarcha y 4 estelas de escarcha cortas soltadas donde pasó la rueda, que se desplazan con resistencia, se hunden y se desvanecen",
   "escombros: 8 segmentos de arco de tres esferas que dan vueltas con resistencia y gravedad, 10 virutas de hielo, 3 bocanadas de escarcha que se hinchan rápido y se desvanecen con tramado"
  ],
  "params": {
   "teeth": "dientes",
   "wheelSize": "tamaño de la rueda",
   "spin": "velocidad de giro",
   "motes": "motas de escarcha"
  }
 },
 "arcane-matrix": {
  "desc": "Un patrón mágico cuadrado se conecta pieza por pieza mientras los símbolos flotantes se reacomodan.",
  "timeline": [
   "la grilla llega como 4 tiras que entran disparadas desde lados alternos con 0.09 s de separación (0.26 s cada una, sobrepasando ~10% y volviendo de golpe); a los 0.56 s la matriz fijada destella",
   "6 baldosas rúnicas salen de sus celdas una por una: se lanzan hacia arriba hasta una altura de 0.5–0.8 y escalan desde 0 con un ligero sobrepaso",
   "reacomodo a los 1 s y 2 s: las baldosas despegan una tras otra y saltan en arcos parabólicos hacia celdas libres (sin superposiciones), las baldosas que salen después vuelan más rápido para que todas aterricen juntas a los +0.5 s; al aterrizar, cada baldosa se aplasta y rebota de vuelta, su celda imprime un cuadrado que se expande y enciende un marco interior, el glifo cambia y toda la matriz destella",
   "final: las baldosas aceleran hacia arriba y se encogen hasta desaparecer, las tiras retroceden un poco y luego aceleran hacia los costados y se desvanecen"
  ],
  "layers": [
   "matriz en el suelo: 2.6 de ancho, celdas de 4x4; doble marco exterior (grueso + fino), líneas de celda de grosor medio, líneas tenues discontinuas a media celda, marcas de esquina en forma de L",
   "baldosas rúnicas: cuadrados de 0.46 orientados a la cámara con un borde brillante y un glifo de bloques de 5x5, que oscilan a una altura de 0.5–0.8",
   "atadura: una línea de luz punteada cae desde cada baldosa hasta el centro de su celda",
   "resaltado de celda: la celda ocupada muestra un marco interior con 4 puntos en las esquinas; un aterrizaje imprime un cuadrado que se expande hacia afuera (ease-out-expo) y se desvanece",
   "polvo: 12 motas pequeñas alrededor de la matriz se elevan rápido y después flotan hacia arriba"
  ],
  "params": {
   "size": "mitad del tamaño de la matriz",
   "cells": "celdas por lado",
   "tiles": "baldosas rúnicas",
   "hopHeight": "altura del salto"
  }
 },
 "thunder-strike": {
  "desc": "La luz se concentra arriba y luego un rayo blanco azulado cae sobre el suelo con chispas.",
  "timeline": [
   "un vórtice de tormenta azul a 2.6 sobre el suelo se abre de golpe con ease-out-back (radio 0.3 → 1.1, ligero sobrepaso) y gira cada vez más rápido",
   "el rayo principal crece hacia abajo desde el ojo del vórtice, acelerando (ease-in-cubic), y toca el suelo en 0.12 s",
   "impacto: los primeros 2 fotogramas son los más grandes y brillantes, el rayo se engrosa y el suelo destella en blanco; un anillo sale disparado (ease-out-expo) y se adelgaza; 9 patas de arco salen del punto de impacto en 0.06 s y se curvan hacia afuera como patas de araña",
   "el rayo vuelve a quebrarse cada 0.05 s con 4 ramas; las chispas salen disparadas, frenan por la resistencia y caen por la gravedad",
   "el rayo y el vórtice colapsan y se apagan rápido juntos (ease-in-cubic)",
   "carga residual: dos pequeños parpadeos de arco en el punto de impacto a los 1.02 s y 1.48 s (pulsos), luego nada"
  ],
  "layers": [
   "vórtice: calcomanía (decal) de disco horizontal con 3 brazos espirales y un borde ondulado, que acelera su giro, con un orbe blanco incandescente en el ojo; se escala con \"vortex size\"",
   "rayo principal: una línea quebrada de 5 niveles, núcleo blanco de 1 px con halo azul pálido, 4 ramas cortas por defecto; un segundo rayo delgado en cada paso alterno",
   "patas de arco: 9 por defecto, arcos vibrantes que salen del punto de impacto y caen a un radio de 1.0–1.5, formando un arco de 0.5–1.0 de alto",
   "impacto: orbe blanco incandescente, anillo en expansión, 16 chispas rebotadoras por defecto, mancha oscura de quemadura",
   "charco de luz azul en el suelo que parpadea al ritmo del rayo"
  ],
  "params": {
   "vortexSize": "tamaño del vórtice",
   "branches": "ramas del rayo",
   "legs": "patas de arco",
   "sparks": "cantidad de chispas"
  }
 },
 "radiant-beam": {
  "desc": "Un símbolo redondo dispara un pilar de luz constante con destellos en forma de pétalo donde impacta.",
  "timeline": [
   "el sigilo redondo aparece de golpe con ~12% de sobrepaso y acelera su giro desde el reposo; su punto central se hincha y luego se encoge de golpe justo antes de disparar",
   "disparo: el haz sale del centro del sigilo, acelerando, y golpea el pilar en 0.15 s",
   "impacto: un gran destello blanco en los primeros fotogramas; la flor de 6 pétalos se abre de golpe con sobrepaso, girando rápido y después lento; un anillo de choque se expande (ease-out-expo) y se adelgaza",
   "sostenimiento: las perlas aceleran por el haz hacia el impacto; a los 1.35 y 2.15 s un gran orbe de oleada baja a toda velocidad, el haz se engrosa al instante y los pétalos se estiran y luego vuelven suavemente",
   "fin: el sigilo colapsa rápido y la cola del haz se retrae hacia el impacto, acelerando",
   "los pétalos del impacto se abren un poco, luego se cierran de golpe hacia adentro y se apagan"
  ],
  "layers": [
   "sigilo: anillo vertical (radio 0.5) con 8 marcas y un anillo interior, orientado a lo largo del haz, con 3 pétalos en media luna girando a su alrededor",
   "motas: 8 puntos dorados que flotan y titilan alrededor del sigilo",
   "haz: línea de núcleo blanco dentro de una banda exterior dorada (~4 px); 7 perlas brillantes aceleran a lo largo de él, desdibujadas por la velocidad",
   "flor de impacto: 6 contornos de pétalos en forma de lágrima dispuestos en círculo, que pulsan en longitud y giran despacio, con centro blanco incandescente",
   "anillo de choque: al golpear y en cada oleada, un anillo orientado a lo largo del haz sale disparado, frena y se adelgaza",
   "destellos: 8 estrellas de cuatro puntas salen volando del impacto, rápido y después lento",
   "decorados: un pedestal de piedra bajo el sigilo a la izquierda y un pilar de piedra como blanco a la derecha",
   "suelo: luz dorada cálida a lo largo del haz"
  ],
  "params": {
   "beamWidth": "ancho del haz",
   "petals": "cantidad de pétalos",
   "beads": "cantidad de perlas",
   "sigilSize": "tamaño del sigilo"
  }
 },
 "binding-curse": {
  "desc": "Marcas mágicas en forma de gancho brillan mientras bandas curvas se aprietan como un hechizo de atadura.",
  "timeline": [
   "tres bandas de maldición comienzan como espirales bajas y apretadas y suben en espiral (más rápido al principio, sobrepasando ~6% en altura y asentándose), desenrollándose de rápido a lento; tres glifos en forma de gancho aparecen de golpe desde el centro en el suelo",
   "sostenimiento: la jaula de bandas gira despacio; tres apretones a los 1.0, 1.8 y 2.6 s, una banda cada vez: se tensa de golpe hacia el centro en 0.07 s y se ilumina, luego se relaja en 0.8 s; el anillo de la cintura se estruja y da un tirón de giro con ella; las perlas suben a toda velocidad por cada banda y frenan cerca de la parte superior",
   "ruptura (estallido): las bandas se lanzan hacia afuera (ease-out-expo), giran más rápido y se disuelven con tramado en 0.7 s; el anillo de la cintura estalla hacia afuera, un anillo violeta sale disparado por el suelo y los glifos de gancho se apagan"
  ],
  "layers": [
   "suelo: doble anillo central (radio 0.32 / 0.2), círculo discontinuo a 0.62 y tres glifos de gancho: una línea recta hasta 1.05 que termina en un banderín triangular lateral (contorno brillante, relleno medio iluminado)",
   "bandas: 3 cintas planas sólidas (0.22 de ancho, cara ancha hacia afuera) que suben desde cerca de las puntas de los ganchos, giran unos 125 grados, tienen la cintura estrechada a media altura (radio 0.25–0.5), se abren en la parte superior (1.9 de alto) y se curvan hacia abajo como ganchos",
   "cada cinta se balancea ±40 grados a lo largo de su longitud y el sombreado plano muestra el giro; la banda que se aprieta se ilumina",
   "anillo de atadura: un anillo de luz de 3 segmentos en la cintura (a media altura, radio 0.32–0.42) que se estruja hacia adentro y da un tirón de giro de ~50 grados en cada apretón",
   "perlas: 3 perlas de luz blanca suben por cada banda; el suelo se tiñe de violeta y 10 motas violeta tenues se elevan rápido y después flotan hacia arriba"
  ],
  "params": {
   "bands": "cantidad de bandas",
   "height": "altura de la banda",
   "squeeze": "fuerza del apretón",
   "spin": "velocidad de giro"
  }
 },
 "thorn-crown": {
  "desc": "Lianas con espinas crecen desde un patrón mágico, abriendo hojas y flores resplandecientes.",
  "timeline": [
   "el sigilo sale de golpe desde el centro (hasta ~110% y luego se asienta); 6 lianas salen disparadas de forma plana por el suelo una tras otra (rápido y después lento) hacia un anillo de hojas",
   "erupción (estallido): las lianas se alzan de golpe una tras otra con 0.035 s de separación, arqueándose para formar la corona en 0.35 s, sobrepasando ~15% y rebotando de vuelta; las hojas se abren de golpe a lo largo de ellas y el capullo central se abre de golpe",
   "a los 1.2 s las flores de las puntas se abren de golpe (escala desde 0 con sobrepaso); pulsos de bloom a los 1.2, 2.0 y 2.8 s: las flores destellan y se atenúan despacio, las lianas vibran y cada flor suelta una pizca de polen (rápido y después flotando hacia arriba); entre medio, las lianas se mecen suavemente y las motas de polen se elevan rápido y flotan hacia arriba",
   "final: las flores se encogen y se apagan rápido, las lianas se retraen punta primero hacia el suelo, acelerando, y el sigilo se desvanece"
  ],
  "layers": [
   "sigilo en el suelo: anillo exterior a 1.5, curva estrellada de cinco lóbulos (radio 0.75 ± 0.35), círculo discontinuo a 0.35 y 5 marcas romboidales dentro del anillo exterior (escaladas con el alcance de la liana)",
   "lianas: 6 tubos sólidos (de 0.18 que se afinan a 0.08) que crecen desde un radio de ~0.3 y alcanzan 1.25 hacia afuera en un arco que llega a unos 1.0–1.4 de alto con la punta caída",
   "espinas y hojas: 4 espinas triangulares pequeñas y 4 hojas romboidales alternas (0.42 de largo) por liana; las hojas se abren de golpe desde 0 a medida que crece la liana",
   "flores: 6 flores resplandecientes de cinco pétalos orientadas a la cámara (0.34 de ancho) en las puntas de las lianas, más una gran flor central de 5 pétalos sólidos",
   "polen: 14 motas color menta suben en espiral; cada pulso suelta 4 más desde cada flor; el suelo se tiñe de verde pálido"
  ],
  "params": {
   "vines": "cantidad de lianas",
   "height": "altura del arco",
   "reach": "alcance de la liana",
   "leaves": "hojas por liana"
  }
 },
 "shadow-glaive": {
  "desc": "Una hoja curva avanza girando, dejando sombras que se rompen y se desvanecen.",
  "timeline": [
   "aparición: la media luna aparece de golpe desde un punto (unos 20% de sobrepaso) mientras retrocede 0.3",
   "lanzamiento: un impulso rápido y luego aceleración ease-in hacia el muñeco mientras rota sobre el eje de vuelo cada vez más rápido; tres imágenes residuales separadas 0.06 s se abren con la velocidad, y trazos blanco-violeta caen donde pasó y flotan con resistencia",
   "impacto: destello blanco violeta más grande en los dos primeros fotogramas; una línea de corte blanca a lo largo del plano de la hoja se extiende por completo en 0.06 s y luego se adelgaza; humo violeta oscuro estalla hacia afuera rápido",
   "la hoja se rompe en 4 esquirlas largas: salen disparadas hacia atrás rápido, frenan por la resistencia, caen por la gravedad, reducen su giro y luego se disuelven rápido con tramado"
  ],
  "layers": [
   "hoja: media luna sólida (radio exterior 0.62, unos 270 grados), más gruesa en el medio y afilada hacia las puntas; línea de brillo blanca en el borde exterior",
   "imágenes residuales: la misma media luna como lámina emisiva violeta con intensidad 0.62 / 0.45 / 0.32 (×0.72 cada una, tramado disperso cuando está tenue), más separadas cuanto más rápido vuela",
   "trazos: 16 trazos de luz cortos de 0.12–0.3 de largo, dejados donde pasó la hoja, que flotan hacia atrás con resistencia",
   "corte: en el impacto, una línea blanco-violeta de 0.14 de ancho que se reduce a 0 a lo largo del plano de la hoja",
   "esquirlas: 4 piezas de media luna, cada una con un borde de luz violeta, que caen con resistencia y gravedad; humo: 4 bocanadas ásperas de violeta oscuro que se hinchan rápido, suben y se desvanecen con tramado; 10 motas que flotan con resistencia"
  ],
  "params": {
   "afterimages": "imágenes residuales",
   "bladeSize": "tamaño de la hoja",
   "roll": "velocidad de giro",
   "slivers": "esquirlas"
  }
 },
 "tidal-surge": {
  "desc": "Una ola avanza hacia afuera y se rompe en espuma y gotas a lo largo de su borde.",
  "timeline": [
   "el agua se abomba en un montículo en el origen, que sube a ~1.1 con ease-out-back (ligero sobrepaso) y avanza 0.55 hacia adelante",
   "el montículo se estira en un muro de ola en media luna que avanza (+x) y se abre en abanico, acelerando (ease-in-cubic); 3–4 picos a lo largo de la cresta y el labio se curva hacia adelante cada vez más rápido desde los 0.55 s",
   "rompiente: el labio golpea el suelo a los 1.3 s; durante los primeros 2 fotogramas una línea de salpicadura blanca, gruesa y de máxima intensidad recorre el frente de la ola, y 9 penachos de salpicadura blancos (un trazo afilado coronado por una bola de espuma) se disparan hacia arriba a lo largo del frente",
   "el cuerpo de la ola baja a cerca de la mitad de su altura en 0.12 s y luego colapsa (ease-in-cubic); los grumos de espuma son lanzados hacia adelante y frenan por la resistencia; el rocío estalla hacia adelante y hacia arriba, frena por la resistencia y cae por la gravedad",
   "los grumos de espuma se dispersan, se vuelven grises y se disuelven con tramado; la arena mojada se seca"
  ],
  "layers": [
   "cuerpo de la ola: superficie de bajo poligonaje de 17 pasos de arco x 6 puntos de perfil (pendiente trasera larga, cresta y un labio curvado hacia adelante que llega al suelo) más una pared interior de 3 puntos bajo el labio, con sombreado plano sobre una rampa de color verde azulado de 6 pasos para que las caras alejadas de la luz se oscurezcan",
   "media luna: la ola sigue un arco centrado 2.7 detrás, de radio 1.0 → ~3.2 (±29° x ancho de la ola), de unos 1.4 de ancho y afilado hacia puntas en ambos extremos; la altura se escala con \"wave height\"",
   "resaltado de la cresta: una línea de luz blanca a lo largo de la cresta; en el rompiente, una línea de salpicadura blanca en el suelo y 9 penachos de salpicadura afilados que se disparan hacia arriba (resistencia) y vuelven a caer",
   "espuma: 14 bolas sólidas blancas y ásperas por defecto aparecen de golpe sobre la cresta (ease-out-back), son lanzadas hacia adelante al suelo por el rompiente y luego se desvanecen",
   "rocío: 24 píxeles cian blancos por defecto; un tercio se desprende de la cresta antes del rompiente y el resto estalla hacia adelante y hacia arriba en el impacto",
   "suelo: arena mojada detrás de la ola (luz cian en el suelo) y sombra bajo la ola"
  ],
  "params": {
   "waveWidth": "ancho de la ola",
   "waveHeight": "altura de la ola",
   "foam": "grumos de espuma",
   "spray": "gotas de rocío"
  }
 },
 "quicksand-seal": {
  "desc": "Montículos de arena se elevan y colapsan dentro de un triángulo mágico mientras la arena cercana fluye hacia adentro.",
  "timeline": [
   "el sello triangular se dibuja a lo largo de sus bordes desde las 3 esquinas (rápido y después lento) mientras todo el sello salta a ~109% y se asienta; el círculo central se ilumina y tres montículos de arena brotan del suelo a la vez (sobrepaso, se asientan)",
   "sostenimiento: cada 0.5 s (0.93, 1.43, 1.93, 2.43, 2.93 s) un montículo golpea el suelo: rebota hacia arriba en 0.55 s (~10% de sobrepaso, se asienta), queda suspendido y luego cae con aceleración en 0.18 s; al impactar, un anillo de choque en el suelo sale disparado, 10 granos estallan hacia afuera rápido, frenan y caen, y una bocanada de polvo se abre; la arena de los trazos radiales avanza con impulso hacia adentro mientras sube un montículo",
   "final: cualquier montículo que quede de pie se hunde en el suelo con aceleración en 0.4 s y el sello se apaga de golpe del triángulo exterior al triángulo interior y luego al círculo central"
  ],
  "layers": [
   "sello: triángulo de doble línea con circunradio 1.7 (0.12 de separación, una marca cada 0.2 a lo largo de los bordes), triángulo interior invertido (0.95), círculo central de 0.3 más círculo discontinuo de 0.42",
   "flujo de arena: 18 líneas radiales discontinuas cuyos trazos se mueven hacia adentro a 0.4 unidades/s y avanzan con impulso mientras sube un montículo, solo dentro del triángulo",
   "montículos de arena: 1 bola sólida grande + 4 pequeñas y ásperas (ruido de granos) cada uno; se hinchan y se elevan al subir, y se aplastan, se hunden y se esparcen al caer",
   "granos: 8 granos son absorbidos por el suelo hacia un montículo que sube, acelerando; un impacto lanza 10 granos con resistencia y gravedad, un anillo de choque de luz y una bocanada de polvo con tramado"
  ],
  "params": {
   "piles": "montículos de arena",
   "pileSize": "tamaño del montículo",
   "flowSpeed": "velocidad del flujo de arena",
   "grains": "granos de impacto"
  }
 },
 "astral-convergence": {
  "desc": "La luz estelar circula hacia adentro, se comprime y estalla en trails brillantes.",
  "timeline": [
   "una jaula estelar aparece de golpe a 1.15 sobre el suelo con ease-out-back (5 anillos de círculo máximo, radio 1.15, sobrepaso y se asientan); 10 estrellas sobre los anillos unidas por líneas de constelación; una envoltura de polvo estelar a su alrededor",
   "convergencia: la jaula primero se desplaza suavemente hacia afuera (ease-in-back) y luego acelera hacia adentro hasta un radio de 0.18; cada anillo gira cada vez más rápido y el centro se vuelve más brillante",
   "detonación: los primeros 2 fotogramas son los más grandes y brillantes, un gran destello blanco con 8 rayos de estrella",
   "un anillo de choque horizontal y un anillo en el suelo salen disparados con ease-out-expo, adelgazándose a medida que crecen",
   "10 esquirlas estelares romboidales salen disparadas con trails, frenan por la resistencia y se desvanecen",
   "una bola de puntos estelares estalla de un radio de 0.25 a 1.7, luego flota y se hunde un poco, titilando, y se apaga de golpe al final"
  ],
  "layers": [
   "anillos: 5 círculos resplandecientes por defecto, de 1 px de grosor, cada uno con su propia normal inclinada que gira cada vez más rápido con el tiempo",
   "estrellas: 2 estrellas de cuatro puntas por anillo (cruz de píxeles más tarjeta romboidal) que se deslizan a lo largo del anillo, unidas por líneas de constelación tenues",
   "polvo estelar: 40 píxeles sobre una envoltura esférica exterior, que titilan y se encogen con la jaula",
   "esquirlas estelares: 10 por defecto, rombos alargados formados por dos segmentos afilados, cada uno arrastrando un trail delgado",
   "resplandor posterior: una envoltura esférica de 60 puntos por defecto, que se expande y titila, escalada con \"blast radius\"; luz lavanda pálida en el suelo"
  ],
  "params": {
   "rings": "cantidad de anillos",
   "shards": "esquirlas estelares",
   "afterglow": "puntos de resplandor",
   "blastRadius": "radio de la explosión"
  }
 },
 "spiral-gale": {
  "desc": "Viento giratorio avanza como una lanza, dejando un trail que se estrecha y se desvanece.",
  "timeline": [
   "cuatro bandas de viento se despliegan hacia atrás desde un punto hasta formar un huso (longitud de 0 a 2.1, unos 15% de sobrepaso), acelerando su giro y retrocediendo 0.15",
   "lanzamiento: un impulso rápido y luego aceleración ease-in hacia el pilar; el giro se acelera con él (de unos 0.7 a 2 vueltas/s) y el huso se estira con la velocidad; ráfagas de viento y motas caen donde pasó, flotan hacia atrás con resistencia, se adelgazan y se desvanecen",
   "impacto: el huso colapsa cola primero hacia el punto de contacto con ease-in en 0.12 s; destello blanco más grande en los dos primeros fotogramas, un nudo de viento aparece de golpe con sobrepaso y luego se cierra de golpe en 0.2 s",
   "un anillo orientado hacia el vuelo sale disparado con ease-out-expo, frenando y adelgazándose; 6 piezas curvadas de banda de viento se lanzan hacia afuera rápido, luego quedan suspendidas, reducen su giro, suben y se atenúan hasta desaparecer"
  ],
  "layers": [
   "cuerpo: 4 bandas de luz helicoidales sobre una superficie de huso (radio máximo 0.52, estrechada en ambos extremos), cada una con una vuelta completa de torsión y bordes más brillantes",
   "punta: un pequeño punto de resplandor blanco con un destello de cuatro puntas",
   "estela: 2 hilos espirales que se estrechan (la longitud sigue la velocidad), 10 ráfagas de viento cortas y 14 motas dejadas a lo largo del recorrido, que flotan con resistencia",
   "piezas de impacto: 6 piezas de banda en forma de arco de 120 grados, inclinadas al azar, que giran y flotan hacia afuera y hacia arriba"
  ],
  "params": {
   "bands": "bandas de viento",
   "spin": "velocidad de giro",
   "spearLength": "largo de la lanza",
   "pieces": "piezas de impacto"
  }
 },
 "venom-pool": {
  "desc": "Un patrón mágico verde burbujea con veneno, generando ondas y una niebla baja al reventar las burbujas.",
  "timeline": [
   "primero se abomban unas pocas burbujas y el charco se expande desde un 20% de su tamaño hasta una mancha de tres lóbulos (sobrepasando ~8% y retrocediendo), mientras su doble borde se ilumina",
   "sostenimiento: 9 burbujas se hinchan por turnos (unos 1.1–1.7 s, rápido y después lento), oscilan 0.12 s y luego revientan: una onda discontinua sale disparada (ease-out-expo) y 4 gotas salen volando rápido, frenan y caen; dos burbujas grandes revientan a los 1.5 y 2.5 s: el charco destella, una gran onda se extiende hasta 3x el radio, y 8 gotas y una bocanada de niebla estallan hacia arriba; la niebla se eleva rápido y luego flota",
   "final (estallido): todas las burbujas revientan en 0.45 s, el charco se ensancha un 20% (ease-out-expo) y se evapora mediante una disolución de ruido acelerada, y la niebla se desvanece"
  ],
  "layers": [
   "charco: forma irregular de tres lóbulos con un radio de ~1.15 (oscilación de armónicos 3.º + 5.º), borde brillante más un segundo borde 0.14 hacia adentro, relleno verde oscuro y contorno interior discontinuo a escala 0.55",
   "superficie: líneas de contorno de ruido verde brillante y delgadas que flotan despacio y destellan cuando revienta una burbuja grande",
   "burbujas: cúpulas translúcidas (radio 0.15–0.35, las grandes 0.45) con un borde brillante y un píxel de brillo arriba, que desaparecen al reventar",
   "estallido: un anillo de ondas de 8 trazos que se expande hasta 2.2x el radio de la burbuja y 4 gotas lanzadas hacia arriba con resistencia y gravedad",
   "niebla: 5 pequeñas bocanadas planas de resplandor amarillo verdoso pálido (radio 0.26–0.38) que flotan hacia afuera y hacia arriba desde justo encima del charco; 8 motas tóxicas suben"
  ],
  "params": {
   "radius": "radio del charco",
   "bubbles": "cantidad de burbujas",
   "bubbleSize": "tamaño de la burbuja",
   "mist": "bocanadas de niebla"
  }
 },
 "magma-fissure": {
  "desc": "Grietas resplandecientes se extienden por el suelo, levantando piedras antes de apagarse hasta quedar en brasas pequeñas.",
  "timeline": [
   "la fisura se abre a lo largo de +x desde x = −2.1: un tirón inicial rápido y después acelera (ease-in-cubic) hasta el extremo más lejano; gotas de lava escupen desde la punta que avanza",
   "erupción: en el momento en que la grieta llega al extremo lejano, toda la fisura se enciende al rojo blanco (más brillante y ancha durante los primeros 2 fotogramas) y la lava salpica hacia arriba a lo largo de toda su longitud",
   "a medida que pasa la grieta, las lajas son impulsadas hacia arriba 0.32–0.6 en 0.12 s (sobrepaso ease-out-back), se inclinan, quedan suspendidas y luego caen de golpe por la gravedad con un pequeño rebote, resplandeciendo en naranja por debajo",
   "grietas laterales cortas se ramifican; bocanadas de humo marrón rojizo oscuro salen disparadas hacia arriba desde la fisura, frenan (resistencia) y se hinchan",
   "el resplandor se enfría de blanco amarillento a rojo oscuro, quedan unas pocas chispas y luego desaparece"
  ],
  "layers": [
   "grieta principal: una polilínea en zigzag sobre el suelo, de 14 vértices a lo largo de la longitud por defecto de 4.2 (uno cada 0.3), con un núcleo blanco incandescente de 1 px dentro de un resplandor naranja de 0.24 de ancho",
   "grietas laterales: una rama de 0.2–0.45 por vértice (x \"branch length\"), inclinada hacia cualquiera de los dos lados",
   "lajas: 13 rocas oscuras de bajo poligonaje por defecto (radio 0.16–0.25) alternadas a uno y otro lado de la grieta, con un resplandor plano de calor naranja por debajo mientras están elevadas",
   "gotas de lava: píxeles amarillo naranja con gravedad escupidos desde la punta de la grieta; en la erupción, 18 por defecto salpican hacia arriba a lo largo de toda la longitud, frenados por la resistencia y atraídos hacia abajo por la gravedad",
   "humo: 7 bocanadas ásperas de color marrón oscuro translúcidas que salen disparadas hacia arriba, frenan, se hinchan y se disuelven con tramado",
   "suelo: charcos de luz naranja en tres puntos a lo largo de la grieta, más brillantes en la erupción y que se atenúan al enfriarse"
  ],
  "params": {
   "length": "largo de la fisura",
   "slabs": "cantidad de lajas",
   "branches": "largo de la rama",
   "lava": "gotas de erupción"
  }
 },
 "prism-guard": {
  "desc": "Piezas de escudo de cristal forman un muro curvo y luego se pliegan una por una al detenerse.",
  "timeline": [
   "7 placas de cristal hexagonales entran girando desde afuera, acelerando, y se encajan de golpe una tras otra en 0.3 s; cada una se posa con un agrandamiento elástico de ~20% y un destello",
   "fijación: cuando se posa la última placa, un brillo recorre todo el muro a toda velocidad",
   "sostenimiento: el muro se balancea suavemente; a los 1.25 s y 2.15 s un rayo rojo acelera contra una placa: la placa se vuelve blanca durante dos fotogramas, retrocede y rebota de vuelta, un anillo de ondas sale disparado y se adelgaza, y los destellos salen volando rápido, frenan y caen",
   "plegado: las placas se van una por una: un ligero crecimiento y luego un colapso rápido con volteo que se convierte en destellos de estrella que aparecen de golpe hacia afuera",
   "solo queda el muñeco"
  ],
  "layers": [
   "muro: 1 placa central más un anillo de 6 placas hexagonales gruesas (radio 0.27, 0.08 de grosor) sobre una esfera de radio 1.15 frente al muñeco",
   "placas: sólidos cian pálidos con sombreado plano (transparentes con tramado mientras entran volando y se pliegan) con un contorno resplandeciente de 1 px en el hexágono frontal",
   "rayos: orbe rojo anaranjado con una cola de 6 pasos que se estira a medida que acelera; al impactar, la placa destella en blanco y un anillo de ondas en el plano de la placa crece de 0.1 → 0.6 con ease-out-expo",
   "destellos: 6 estrellas cian de cuatro puntas por impacto (resistencia + gravedad) y 4 por cada placa que se pliega",
   "suelo: luz cian tenue bajo el muro, más brillante en los aterrizajes y los impactos"
  ],
  "params": {
   "plates": "placas del anillo",
   "wallRadius": "radio del muro",
   "plateSize": "tamaño de la placa",
   "shards": "cantidad de destellos"
  }
 },
 "prism-parry": {
  "desc": "Una línea brillante destella cuando un pequeño escudo de cristal bloquea un golpe y dispersa la luz.",
  "timeline": [
   "un proyectil carmesí vuela hacia el muñeco desde la izquierda, acelerando, con su cola estirándose con la velocidad",
   "4 placas de cristal hexagonales pequeñas saltan al frente del muñeco (30 % → 115 % en 0.07 s, luego se asientan)",
   "parada: máxima en los dos primeros fotogramas: una línea blanca raja las placas y una ráfaga estelar de 8 puntas aparece y luego se colapsa; las placas retroceden y rebotan, el proyectil rebota lejos y rápido, frena y se desvanece",
   "18 fragmentos destellantes estallan hacia afuera, la resistencia los frena, la gravedad los tira hacia abajo; las placas resisten un instante y luego se encogen rápido hasta desaparecer",
   "un segundo proyectil viene desde arriba a la izquierda y la parada se repite más arriba, más fuerte",
   "reposo"
  ],
  "layers": [
   "placas: 4 hexágonos gruesos (radio 0.2, espesor 0.07), sólidos de sombreado plano de color blanco crema (lado en sombra teñido de lila) dispuestos como una rodela ligeramente curvada, contorno frontal brillante de 1 px",
   "línea de destello: una línea blanca de 1.3 de largo que se afina en 0.1 s",
   "ráfaga estelar: una tarjeta de estrella puntiaguda de 8 puntas orientada a cámara, que se colapsa en 0.12 s",
   "fragmentos: 12 astillas brillantes cortas más 6 puntos, que giran hacia afuera con resistencia y gravedad",
   "proyectil: orbe carmesí con una cola de 5 pasos, rebota hacia arriba y se desvanece después del impacto"
  ],
  "params": {
   "plates": "cantidad de placas",
   "plateSize": "tamaño de la placa",
   "shards": "cantidad de fragmentos",
   "starSize": "tamaño de ráfaga estelar"
  }
 },
 "astral-gate": {
  "desc": "Una puerta luminosa se abre pieza por pieza, con estrellas que fluyen en su interior, y se cierra al detenerse.",
  "timeline": [
   "18 bloques del marco entran volando uno por uno (cada 0.08 s) desde abajo hacia arriba por ambos lados, acelerando, chocan en su sitio con un pequeño rebote y se cierran arriba formando un marco ovalado",
   "fijación: al asentarse la piedra clave el marco destella y un anillo se propaga por el plano de la puerta; la membrana estelar estalla desde el centro (ease-out-expo) con sobreimpulso",
   "sostén: los brazos espirales aceleran su giro, 16 estrellas caen hacia adentro a lo largo de la espiral, más rápido cerca del centro; los pulsos en 1.9 y 2.7 s avivan el borde interior y envían una onda de luz desde el centro hacia afuera, luego ceden; las motas se desprenden del marco",
   "detención: la membrana se ensancha levemente, luego se cierra de golpe hacia el centro y termina en un destello estelar",
   "los bloques del marco salen volando hacia afuera uno por uno desde arriba hacia abajo, acelerando y encogiéndose hasta desaparecer, el bloque de abajo al final"
  ],
  "layers": [
   "marco: óvalo vertical (1.5 de ancho, 2.2 de alto) de 18 bloques sólidos gruesos de color lavanda pálido con huecos del 20 % entre ellos",
   "borde interior: una línea de resplandor lavanda de 1 px justo por dentro del marco, que se aviva en cada pulso y luego cede",
   "membrana: relleno emisivo violeta profundo dentro del marco con dos brazos espirales brillantes y un centro brillante, más oscura en el borde",
   "estrellas: 16 estrellas de píxeles blancas que caen hacia adentro a lo largo de la espiral (más rápido cerca del centro), algunas como estrellas de 4 puntas",
   "anillo de fijación: un anillo en el plano de la puerta que se expande con ease-out-expo y se afina cuando el marco se cierra",
   "motas: 6 motas lavanda que se elevan desde el marco, rápido y después lento",
   "suelo: luz lavanda bajo la puerta"
  ],
  "params": {
   "gateSize": "tamaño de puerta",
   "blocks": "bloques del marco",
   "stars": "cantidad de estrellas",
   "armSpin": "giro de brazos"
  }
 },
 "soul-siphon": {
  "desc": "Chorros de magia oscura fluyen de vuelta desde el objetivo y terminan de drenar al detenerse.",
  "timeline": [
   "el anillo discontinuo alrededor del cristal salta hacia afuera con sobreimpulso",
   "dos hilos ondulantes salen disparados del cristal, acelerando, y enganchan al muñeco en 0.25 s",
   "enganche: el anillo del muñeco salta, el muñeco destella, 6 bocanadas violeta oscuro estallan hacia afuera, frenan y se elevan",
   "sostén: se arranca un jirón del muñeco cada 0.16 s con una sacudida, que luego acelera hacia el cristal con la cola estirándose con la velocidad; cada cuarto es un alma grande cuya absorción hace que el cristal salte, destelle y dispare un anillo (1.25, 1.89, 2.53, 3.17 s)",
   "detención: no salen jirones nuevos, los que quedan terminan el trayecto; los hilos se desvanecen de derecha a izquierda detrás del último jirón",
   "los anillos discontinuos se colapsan rápido, el cristal vuelve a oscurecerse"
  ],
  "layers": [
   "hilos: 2 líneas sinusoidales delgadas de violeta pálido (2.5 ondas, estrechadas en ambos extremos), en fase opuesta para que se trencen",
   "jirones: unos 6 a la vez, cabeza redonda blanca (3-4 px) con una cola violeta de 5 pasos cuya longitud sigue la velocidad; las almas grandes tienen una cabeza de 1.6x",
   "anillos discontinuos: anillos discontinuos verticales, de radio 0.38 alrededor del cristal y 0.22 frente al muñeco, girando lentamente",
   "anillo de absorción: cuando llega un alma grande, un anillo sale disparado del cristal (ease-out-expo) con un destello estelar",
   "humo oscuro: 6 bocanadas estallan en el enganche, luego 5 bocanadas tramadas violeta profundo siguen elevándose desde el muñeco, rápido y después lento",
   "elementos: una amatista flotante sobre un pedestal de piedra a la izquierda (lanzador), muñeco de entrenamiento a la derecha (objetivo)",
   "suelo: luz violeta a lo largo del chorro, más brillante bajo el cristal"
  ],
  "params": {
   "strands": "hebras",
   "wispSize": "tamaño de jirón",
   "waveAmp": "amplitud de onda",
   "smoke": "bocanadas de humo"
  }
 },
 "revival-bloom": {
  "desc": "Una luz suave se concentra abajo y florece hacia arriba como una flor para revivir o curar.",
  "timeline": [
   "concentración: un anillo rosado en el suelo (radio 0.42) cede ligeramente hacia afuera y luego acelera hacia adentro hasta un punto (ease-in-back); las motas rosadas empiezan a elevarse",
   "un capullo brota del suelo: 8 pétalos externos y 8 internos cerrados en forma de farol, creciendo hasta ~1.0 de alto con ease-out-back (sobreimpulso de ~10 %, se asienta)",
   "floración: el corazón destella en blanco y los pétalos se abren de golpe con ease-out-back (los externos con sobreimpulso hasta ~60° y se asientan en 52°, los internos en 31°); un lote de motas sube disparado y frena; 3 luces en forma de rombo aparecen arriba",
   "la floración completa se mantiene con un vaivén suave mientras las motas siguen espiralando hacia arriba",
   "cierre: los pétalos se pliegan un poco hacia adentro y se encogen rápido hasta desaparecer (ease-in-cubic), los rombos se encogen hasta desaparecer, las motas se dispersan"
  ],
  "layers": [
   "pétalos: cada uno son dos mitades plegadas a lo largo de la nervadura central, cada mitad un contorno de hoja de 2 triángulos (base, 0.32, 0.7, punta), con los bordes girados hacia adentro para que el sombreado plano dé un lado claro y uno oscuro",
   "capa externa: 8 pétalos por defecto, 1.0 de largo; capa interna: la misma cantidad, 0.78 de largo, desplazada medio paso; ángulo de apertura 6° → 52° / 31° (x \"opening angle\"), tamaño x \"bloom size\"",
   "corazón: resplandor rosa blanco con un núcleo blanco incandescente que duplica su tamaño en la floración; luz rosada en el suelo",
   "rombos: 3 tarjetas de rombo brillantes que flotan sobre la flor",
   "motas: 22 píxeles rosados por defecto espirando hacia arriba, un tercio de ellos lanzados juntos en la floración, con destellos de cuatro puntas"
  ],
  "params": {
   "petals": "pétalos por capa",
   "bloomSize": "tamaño de floración",
   "openAngle": "ángulo de apertura",
   "motes": "cantidad de motas"
  }
 },
 "frost-lance-rain": {
  "desc": "Lanzas de hielo caen una tras otra, se hacen añicos al aterrizar y dejan escarcha que se desvanece.",
  "timeline": [
   "7 lanzas de hielo caen en 7 oleadas (0, 0.14, 0.3, 0.42, 0.56, 0.7, 0.86 s) desde arriba del encuadre; con más de 7, las lanzas extra aterrizan en pares con las mismas oleadas. Cada una cae durante 0.3 s, acelerando (altura ∝ 1 − u^2.5), con la estela fría alargándose con la velocidad",
   "cada lanza se clava en el suelo (0.3, 0.44, 0.6, 0.72, 0.86, 1.0, 1.16 s, la última la más fuerte): el destello blanco es máximo en los 2 primeros fotogramas, un anillo se propaga (ease-out-expo) y se afina, una marca de escarcha hexagonal aparece de golpe (ease-out-back)",
   "0.14 s después de aterrizar, cada lanza se rompe en 7 cristales pequeños que salen disparados, frenan por la resistencia y caen por la gravedad",
   "las marcas de escarcha se encogen hacia adentro (ease-in-cubic), se atenúan y se desvanecen una por una"
  ],
  "layers": [
   "lanza: bipirámide de 4 caras de 1.45 de largo y 0.25 de ancho, punta hacia abajo, rampa de color azul hielo de 6 pasos, su sombra se desliza sobre el suelo",
   "estela: una línea de luz que se desvanece sobre la lanza, estirándose de 0.3 a 1.2 con la velocidad",
   "impacto: orbe blanco incandescente, anillo que crece de 0.15 a 0.6, destello de cuatro puntas",
   "marca de escarcha: hexágono de radio 0.42 (x \"frost mark size\") con contorno brillante, relleno azul pálido y un pequeño hexágono interior",
   "fragmentos: 7 cristales pequeños por lanza por defecto, con resistencia, gravedad y giro, que se encogen hasta desaparecer después de aterrizar"
  ],
  "params": {
   "lances": "cantidad de lanzas",
   "spread": "dispersión del impacto",
   "shards": "fragmentos por lanza",
   "markSize": "tamaño de marca de escarcha"
  }
 },
 "venom-stream": {
  "desc": "Veneno se rocía hacia un objetivo con gotas que salpican, y termina su flujo al detenerse.",
  "timeline": [
   "carga: el cristal verde se aviva, una bola de veneno frente a él se hincha y luego se comprime justo antes de disparar",
   "disparo: el chorro estalla desde el cristal, acelerando, y golpea al muñeco en 0.17 s",
   "impacto: 12 glóbulos salpican rápido hacia afuera, frenan y caen por la gravedad; dos salpicaduras en medialuna suben y bajan con sobreimpulso",
   "sostén: el chorro de doble hebra se retuerce hacia adelante; en 1.15, 1.85 y 2.5 s un trago de veneno recorre el chorro a toda velocidad, la salpicadura se dispara y luego se asienta; caen gotas que estallan en charcos brillantes",
   "detención: la cola del chorro acelera hacia el objetivo y deja una niebla tóxica fina",
   "las salpicaduras se colapsan, los charcos se encogen hasta desaparecer, la niebla se hunde"
  ],
  "layers": [
   "chorro: dos cadenas de bolas líquidas sólidas que espiralan alrededor del eje, radio 0.05 que crece a 0.18, con bultos que fluyen hacia adelante",
   "trago: una sección del chorro 1.8x más gruesa que acelera (ease-in) desde el cristal hasta el muñeco en cada pulso",
   "gotas: 10 bolas líquidas pequeñas se desprenden del chorro, la velocidad horizontal se pierde por la resistencia, la gravedad las tira hacia abajo; cada una hace estallar un charco brillante de ~0.3 de ancho que se encoge en 1 s",
   "salpicadura de impacto: dos arcos en medialuna de bolas líquidas, uno hacia arriba y otro hacia abajo, que flexionan su longitud y lanzan gotas desde sus puntas",
   "salpicadura: 12 glóbulos en el impacto y 6 en cada pulso, lanzados hacia atrás rápido, frenando y cayendo",
   "niebla: después de la detención, 16 píxeles verdes quedan suspendidos a lo largo de la antigua trayectoria, hundiéndose y desvaneciéndose",
   "elementos: cristal verde sobre un pedestal de piedra a la izquierda (fuente), muñeco de entrenamiento a la derecha (objetivo)",
   "suelo: luz verde amarillenta bajo el chorro"
  ],
  "params": {
   "jetWidth": "ancho del chorro",
   "twist": "tasa de torsión",
   "drops": "cantidad de gotas",
   "splashSize": "tamaño de salpicadura"
  }
 },
 "painterly-grass": {
  "desc": "Un pasto de aspecto pintado, salpicado de flores blancas, se mece suavemente con el viento.",
  "timeline": [
   "bucle continuo, sin inicio ni fin: dos frentes de ráfaga por bucle (uno fuerte a los 0.3 s y uno más débil a los 2.3 s) barren la pradera de izquierda a derecha, con el frente ligeramente curvado",
   "cada hoja se vuelca en 0.12 s cuando el frente la alcanza y luego se recupera con un decaimiento exponencial y un ligero sobreimpulso; en cualquier momento solo la franja bajo el frente está inclinada, adelante está quieta, atrás está volviendo con resorte",
   "el vaivén se actualiza a 8 fps y los desplazamientos de las puntas se ajustan a píxeles enteros, como animación fotograma a fotograma hecha a mano"
  ],
  "layers": [
   "pasto: ~660 hojas en una grilla de 0.12 con jitter dentro de un radio de 1.75, más altas en el centro (0.5–0.7) y más bajas en el borde (0.22–0.42), formando un montículo denso",
   "hoja: una hoja de 0.15 de ancho, mitad inferior trapecio y punta triángulo un paso más claro; rampa oliva de 7 pasos centrada en #829544, ruido de baja frecuencia genera parches claros y oscuros de pincel seco; una hoja inclinada cambia un paso a más claro (se ve su revés), así cada ráfaga se lee como una franja brillante que barre la escena",
   "vaivén: desplazamiento de la punta en +x = altura x (0.18 x viento x curva de ráfaga + 0.03 x vibración), las raíces no se mueven",
   "flores: 24 flores blancas sobre tallos finos que llegan a la parte alta del pasto, cabezas blancas de 2–3 px con centro amarillo de 1 px, meciéndose con el pasto"
  ],
  "params": {
   "wind": "fuerza del viento",
   "gustSpeed": "velocidad del frente de ráfaga",
   "grassHeight": "altura del pasto",
   "flowers": "cantidad de flores"
  }
 },
 "dimensional-rend": {
  "desc": "Un tajo hace que el fondo se parta como vidrio roto, se separe y vuelva lentamente.",
  "timeline": [
   "presagio: una línea guía finísima parpadea donde estará el primer corte, parpadeando cada vez más rápido",
   "tajos: 12 cortes aparecen uno tras otro, cada uno dibujado de extremo a extremo en 1–2 fotogramas (ease-out-expo), más grueso y blanco durante los primeros 0.1 s, y luego se afina hasta ser una aguja; el último corte cruza al primero en una X como remate",
   "rotura: 7 paneles triangulares se abren de golpe uno por uno con un ligero sobreimpulso y desplazan el paisaje detrás de ellos como vidrio roto, más oscuro y azulado por dentro con un borde brillante de 1 px",
   "liberación: los cortes destellan, se extienden hasta 1.5x su longitud hacia ambos extremos mientras se afinan y se colapsan en 0.45 s",
   "recuperación: los desplazamientos vuelven lentamente y luego se restablecen de golpe con un pequeño rebote; 8 fragmentos triangulares saltan hacia afuera, bajan su giro con la resistencia, caen por la gravedad y se encogen hasta desaparecer"
  ],
  "layers": [
   "cortes: núcleo blanco de 1 px con halo azul, perfil de aguja (grueso en el centro, extremos afilados), longitud 2.2–3.8; 2.4x más anchos en los primeros fotogramas",
   "destello de trazado: un destello de cuatro puntas recorre el extremo delantero de cada corte, y 3 chispas salen despedidas de su centro, frenadas por la resistencia",
   "paneles espaciales: triángulos en espacio de mundo cuyos píxeles muestrean la escena desplazada 4–9 px a lo largo de la dirección del corte; el desplazamiento se abre de golpe (ease-out-back) y luego vuelve lentamente",
   "fragmentos que caen: 8 triángulos de vidrio azul oscuro con bordes brillantes, que saltan hacia afuera, frenan su giro y caen por la gravedad",
   "escena: dos pilares de piedra y un muñeco de entrenamiento para que se lean los desplazamientos; cada corte ilumina el suelo durante 0.25 s al aparecer"
  ],
  "params": {
   "cuts": "cantidad de cortes",
   "cutLength": "longitud del corte",
   "panels": "paneles espaciales",
   "offset": "fuerza de distorsión"
  }
 },
 "black-hole": {
  "desc": "La luz espirala hacia un agujero negro mientras el paisaje detrás parece curvarse.",
  "timeline": [
   "presagio: un punto violeta en el aire, 6 motas aceleran hacia él",
   "formación: el núcleo negro se abre de golpe (~15 % de sobreimpulso, luego se asienta), el disco de acreción salta un momento después y el paisaje se curva; el disco acelera su giro desde lento",
   "sostén: chorros naranja-blancos espiralan hacia adentro a lo largo de espirales logarítmicas, los pilares y las baldosas se curvan alrededor del agujero; los guijarros saltan del suelo y espiralan hacia adentro cada vez más rápido; cuando uno es tragado (1.8, 2.9, 4.0 s) el disco se aviva (subida abrupta, caída lenta) y un anillo delgado sale disparado desde su borde",
   "colapso: el disco y el núcleo se ensanchan levemente, luego se encogen hasta un punto rápido (ease-in-back), girando más rápido a medida que se encogen mientras la distorsión se relaja",
   "final: un destello puntual blanco y una estrella, máximos en los dos primeros fotogramas, se colapsan rápido mientras un anillo delgado sale disparado con ease-out-expo, afinándose hasta desaparecer"
  ],
  "layers": [
   "lente gravitacional: dentro de un radio de 1.75 alrededor del agujero, cada píxel muestrea theta - thetaE^2 / theta más un remolino que crece hacia el centro, curvando pilares y baldosas en arcos; el cielo vacío atraído se vuelve espacio violeta profundo con estrellas, más oscuro hacia el núcleo",
   "horizonte de eventos: esfera negra pura de radio 0.32 rodeada por un anillo de fotones blanco de 1 px, con un arco brillante que se curva por encima (el lado lejano del disco visto por la lente)",
   "disco de acreción: anillo horizontal de 0.42–0.98 con tres bandas espirales que giran hacia adentro, blanco incandescente en el borde interior, violeta azulado en el borde exterior; el lado que se acerca es más brillante",
   "motas en caída: 20 motas en espirales hacia adentro cuyo radio se encoge como u^3, más rápidas a medida que se acercan, estiradas en estelas cortas en el camino",
   "guijarros: 6 rocas pequeñas saltan del suelo, espiralan hacia arriba cada vez más rápido, se encogen y desaparecen en el agujero; el suelo brilla naranja debajo"
  ],
  "params": {
   "holeSize": "tamaño del agujero",
   "lens": "distorsión de lente",
   "spin": "giro del disco",
   "motes": "motas en caída"
  }
 },
 "azure-sweep": {
  "desc": "Un tajo azul blanco barre casi un círculo completo, se detiene y luego se cierra de la cola a la punta.",
  "timeline": [
   "preparación (ease-in-back): el tajo retrocede un 10 % del arco; un destello de cuatro puntas aparece en el inicio del arco en el punto de máxima tensión",
   "barrido: la cabeza del tajo acelera; la mayor parte del arco aparece en los últimos ~0.1 s (2–3 fotogramas) y conecta a los 0.57 s alrededor del 90 % del arco",
   "contacto: hit-stop; el borde destella en blanco, la cara se ensancha, las motas salen despedidas por la tangente",
   "seguimiento: la cabeza cede durante el último 10 % del arco mientras el anillo se afina",
   "cierre: la cola persigue a la cabeza con un ease-in, así el arco se encoge cada vez más rápido de la cola a la punta y se apaga; las motas despedidas frenan (resistencia) y caen"
  ],
  "layers": [
   "cara de la hoja: banda de arco horizontal a la altura de la cintura, radio exterior por defecto 1.5, ancho 0.55, arco de 300 grados, ambos extremos estrechados por un afinado sinusoidal; azul translúcido por dentro, más brillante hacia el borde",
   "borde: una línea blanca de 1–2 px en el borde exterior con un tenue halo azul por fuera; destella al contacto y se asienta en 0.15 s",
   "rayas: 3 líneas brillantes finas dentro de la cara que fluyen a lo largo del arco, cubriendo solo su tramo medio",
   "cabeza: un destello de cuatro puntas en la punta delantera; al contacto unas 10 motas salen despedidas por la tangente, rápido y después lento (resistencia), cayendo por la gravedad con estelas cortas; la cabeza ilumina el suelo, con máximo al contacto"
  ],
  "params": {
   "arc": "ángulo del arco (grados)",
   "reach": "radio del tajo",
   "width": "ancho de la cara de la hoja",
   "motes": "motas despedidas"
  }
 },
 "weapon-smear": {
  "desc": "Al blandir una espada queda una estela azul translúcida que se desvanece rápido al detenerse.",
  "timeline": [
   "preparación: el espadachín retira la hoja hacia la derecha (ease-out hasta la pose de carga)",
   "golpe 1 (ease-in-back): un pequeño retroceso extra y luego la hoja acelera en un tajo horizontal de ~220 grados, la mayor parte en los últimos ~0.1 s, conectando a los 0.53 s; el área barrida deja una estela (trail) azul translúcida",
   "después del contacto: la hoja frena de golpe, la punta destella y las chispas se rocían a lo largo del golpe; luego cede durante el último ~20 % del arco mientras la estela se drena desde la cola",
   "golpe 2: vuelve a la carga baja a la derecha, el mismo pequeño retroceso y un latigazo en diagonal ascendente de revés (contacto 1.33 s), y luego un seguimiento lento",
   "golpe 3: elevada sobre la cabeza y luego un corte vertical súbito (contacto 2.13 s, el golpe más fuerte), cediendo hasta el punto más bajo",
   "detención: la estela se drena desde la cola en 0.26 s y el espadachín vuelve con suavidad a la guardia"
  ],
  "layers": [
   "estela: posiciones de la base y la punta de la hoja de los últimos 0.26 s (unos 28 pares), registradas solo durante los golpes y los seguimientos, unidas en una franja; las muestras más viejas se desvanecen como (1 - age)^1.35",
   "cuerpo: azul translúcido, más brillante hacia la punta; la sección más reciente se eleva en conjunto y se eleva más en el contacto",
   "líneas: 4 líneas finas dentro de la cara, paralelas a la trayectoria de la punta",
   "borde: línea blanca de 1–2 px a lo largo de la trayectoria de la punta con un halo azul justo por dentro",
   "chispas de contacto: 6 estelas cortas por golpe salen de la punta a lo largo del golpe, rápido y después lento (resistencia) y cayendo; una estrella en la punta se encoge en 0.15 s",
   "espadachín: cuerpo como cápsula, espada de unos 1.1 de largo, el torso gira con el golpe"
  ],
  "params": {
   "arc": "escala del arco de golpe",
   "bladeLength": "largo de la hoja",
   "trailLife": "largo de la estela (s)",
   "sparks": "chispas de contacto"
  }
 },
 "spatial-sweep": {
  "desc": "Un tajo curvo transparente estira y desplaza el paisaje detrás de él, y luego se desvanece.",
  "timeline": [
   "preparación (ease-in-back): el espadachín apunta la hoja hacia atrás y luego la retira unos 10 % del arco; un destello blanco en la punta en el punto de máxima tensión",
   "barrido: la cara transparente de la hoja acelera; la mayor parte del arco aparece en los últimos ~0.1 s (2–3 fotogramas) y conecta a los 0.57 s alrededor del 90 % del arco; las baldosas y los pilares detrás son arrastrados con el golpe",
   "contacto: hit-stop; la distorsión es máxima en los primeros fotogramas (unas 1.6x) y el borde blanco destella, luego ambos se asientan rápido",
   "seguimiento: la cabeza cede durante el último 10 % del arco mientras la cara se afina",
   "cierre: la cola persigue a la cabeza con un ease-in, la distorsión se encoge con el tajo y el paisaje se restablece de golpe",
   "el espadachín vuelve a la pose inicial"
  ],
  "layers": [
   "cara de refracción: banda de arco horizontal a la altura de la cintura, radio exterior por defecto 1.5, ancho 0.8, arco de 300 grados, cola en punta y cabeza ancha; cada píxel interior muestrea la escena desplazada hacia atrás a lo largo de la tangente (hasta ~8 px) más un pequeño desplazamiento radial en bandas sinusoidales",
   "sin relleno de color: la cara solo eleva el paisaje un 15 % para que se lea como vidrio",
   "borde: una línea blanca de 1 px en el borde exterior, más brillante hacia la cabeza, con un halo muy tenue por fuera; destella al contacto",
   "rayas: 4 líneas blancas finas y dispersas dentro de la cara, solo en la parte media del arco",
   "escena: espadachín en el centro más dos pilares de piedra y un muñeco de entrenamiento detrás, para que la distorsión tenga algo que curvar"
  ],
  "params": {
   "arc": "ángulo del arco (grados)",
   "reach": "radio del tajo",
   "width": "ancho de la cara de la hoja",
   "refract": "fuerza de distorsión"
  }
 },
 "spatial-smear": {
  "desc": "Un golpe de espada deja una estela transparente que curva la vista detrás de ella y se desvanece rápido.",
  "timeline": [
   "preparación: el espadachín retira la hoja hacia la derecha (ease-out hasta la pose de carga)",
   "golpe 1 (ease-in-back): un pequeño retroceso extra y luego la hoja acelera en un tajo horizontal de ~220 grados, la mayor parte en los últimos ~0.1 s, conectando a los 0.53 s; el área barrida actúa como vidrio transparente que curva las baldosas y los pilares detrás",
   "después del contacto: la hoja frena de golpe, la distorsión alcanza su pico en los primeros fotogramas (unas 1.6x) y se asienta rápido, el borde destella; luego cede durante el último ~20 % del arco",
   "golpe 2: vuelve a la carga baja a la derecha, el mismo pequeño retroceso y un latigazo en diagonal ascendente de revés (contacto 1.33 s); la distorsión sigue a la hoja",
   "golpe 3: elevada sobre la cabeza y luego un corte vertical súbito (contacto 2.13 s, el golpe más fuerte); el pilar queda visiblemente desplazado dentro del corte",
   "detención: la estela se drena en 0.26 s, el paisaje se restablece de golpe, el espadachín vuelve con suavidad a la guardia"
  ],
  "layers": [
   "estela: posiciones de la base y la punta de los últimos 0.26 s (unos 28 pares) unidas en una franja, registradas solo durante los golpes y los seguimientos",
   "refracción: los píxeles interiores muestrean el paisaje desplazado a lo largo del golpe (hasta ~9 px) más un pequeño desplazamiento lateral en bandas sinusoidales; más débil con la edad como (1 - age)^1.35",
   "sin relleno de color: el paisaje se eleva un 18 %, con un halo azul blanco muy tenue a lo largo del lado de la punta",
   "borde: una línea blanca de 1 px a lo largo de la trayectoria de la punta más 4 líneas finas dispersas dentro de la cara; una estrella en la punta se encoge después de cada contacto",
   "escena: dos pilares de piedra y un muñeco de entrenamiento detrás del espadachín, para que la distorsión tenga algo que curvar"
  ],
  "params": {
   "arc": "escala del arco de golpe",
   "bladeLength": "largo de la hoja",
   "trailLife": "largo de la estela (s)",
   "refract": "fuerza de distorsión"
  }
 },
 "darkchain-detonation": {
  "desc": "Círculos mágicos atraen cadenas y humo hacia una bola oscura, que se encoge y estalla con rayos rojo-púrpura.",
  "timeline": [
   "sigilos gemelos: un círculo pequeño en el suelo (radio 1.2) y un círculo grande suspendido (altura 2.5, radio 1.9) aparecen de golpe con ~10% de sobreimpulso, más brillantes al encenderse; giran rápido y después frenan hasta una contra-rotación constante",
   "cadenas: 12 cadenas negras (la mitad hacia abajo, la mitad hacia arriba) salen disparadas en arcos curvados hacia afuera, con un impulso rápido y luego aceleración hacia el sigilo opuesto, con una chispa donde cada una se engancha",
   "tensado: a los 0.88 s todas las cadenas se tensan en línea recta en unos 0.1 s, se pasan hacia adentro y se asientan con un rebote amortiguado",
   "carga: un orbe negro aparece de golpe y se hincha con cada latido, con rayos rojos reptando sobre él; los pulsos llegan más rápido (de 0.4 a 0.12 s de separación); antes de cada uno, un anillo violeta acelera hacia adentro sobre el orbe, el orbe da un tirón y las cadenas se sacuden hacia adentro; el humo negro gira en espiral cada vez más rápido y los sigilos aceleran su giro",
   "compresión: el orbe se hincha levemente y luego colapsa a una quinta parte (ease-in-back) mientras las cadenas y la luz son atraídas hacia adentro",
   "ruptura: un destello blanco-violeta, máximo en los dos primeros fotogramas, colapsa rápido; 24 chorros de energía negra salen disparados con ease-out-expo y se afinan al avanzar; 6 grupos de rayos rojo-violeta azotan; un anillo de choque en el suelo se expande rápidamente y se adelgaza; el espacio ondula; las cadenas se rompen en eslabones que vuelan rápido, frenan (resistencia) y caen",
   "secuelas: los eslabones caen y se disuelven con dither, el humo negro se disipa y los sigilos se encogen rápido"
  ],
  "layers": [
   "sigilos: anillos dobles, marcas de dientes de engranaje, una banda de runas de 22 celdas y un pentagrama en líneas violetas que se vuelven rosas donde más brillan; destellan con cada pulso de carga y arden en la ruptura",
   "cadenas: 28 pequeñas cuentas sólidas violeta oscuro por cadena sobre una línea de resplandor violeta ancha",
   "orbe: esfera negra sólida (hasta 0.42 de radio) dentro de un aura de núcleo negro y borde violeta, con patrón de rayos rojos en su superficie regenerado cada 0.08 s",
   "humo de tinta: 8 estelas en espiral de bocanadas de núcleo negro y borde violeta, que giran más rápido al acercarse al orbe",
   "estallido: 24 chorros de energía negra, 6 grupos de rayos rojo-violeta ramificados, un anillo de choque en el suelo, una ondulación espacial radial decreciente, unos 60 eslabones de cadena voladores y 8 bocanadas de humo negro"
  ],
  "params": {
   "chains": "cantidad de cadenas",
   "burstSize": "radio del estallido",
   "jets": "chorros de energía",
   "bolts": "grupos de rayos"
  }
 },
 "electric-magic-arrow-strike": {
  "desc": "Una flecha dorada vuela envuelta en rayos y estalla en destellos y dos anillos al impactar.",
  "timeline": [
   "un sigilo dorado (radio 0.6) se yergue a la izquierda mirando al objetivo, girado 35 grados hacia el espectador: aparece de golpe desde el centro con ~15% de sobreimpulso mientras el anillo exterior, la banda de runas y el anillo interior barren por ángulo con ease-out-expo",
   "carga: la flecha dorada se forma en el centro del sigilo y se retrae 0.3 como la cuerda de un arco; 4 pequeños arcos saltan del borde del sigilo al astil cada vez con más frecuencia, motas doradas son atraídas hacia la punta y el astil tiembla justo antes de soltarse",
   "disparo: el sigilo destella y un anillo orientado hacia el vuelo brota de su centro con ease-out-expo; el sigilo colapsa hacia su centro en 0.3 s",
   "la flecha arranca de golpe y luego acelera con ease-in hacia el muñeco; dos arcos dorado-blancos envuelven el astil (redibujados cada 2 fotogramas), la estela dorada detrás se alarga con la velocidad y caen chispas donde pasó, que derivan con resistencia",
   "impacto: destello blanco máximo en los dos primeros fotogramas; 7 rayos ramificados alcanzan su longitud completa en 0.07 s formando una red de rayos, parpadean fuerte-débil y luego se apagan con ease-in",
   "dos anillos delgados rotos salen disparados uno tras otro con ease-out-expo y luego frenan (uno hacia el vuelo, otro inclinado), adelgazándose y desvaneciéndose a medida que crecen",
   "las motas doradas salen rápido, frenan con resistencia, flotan y centellean, y luego se hunden lentamente"
  ],
  "layers": [
   "sigilo: calcomanía (decal) de disco vertical (anillo exterior doble, banda de 16 runas cuadradas, anillo interior, 8 marcas), la banda de runas gira lentamente",
   "flecha: astil resplandeciente (1.1 de largo), punta de 4 hojas doradas macizas en cruz (0.5 de largo, 0.27 de alcance) y 4 pequeñas aletas en la cola",
   "arcos: 2 rayos dentados a lo largo del astil con un halo tenue; estela dorada que se estira de 0.5 a 2.0 con la velocidad",
   "red de rayos: 7 rayos ramificados de 0.8–1.4 de largo, en su mayoría hacia arriba, abajo y atrás",
   "anillos: anillos delgados de 0.03 de ancho cortados en 5 huecos por una máscara senoidal",
   "motas: 24 chispas doradas de un píxel"
  ],
  "params": {
   "sigilSize": "tamaño del sigilo",
   "webBolts": "rayos de la red",
   "rings": "anillos de impacto",
   "motes": "motas doradas"
  }
 },
 "golden-chain-rain": {
  "desc": "Cadenas doradas caen en tres oleadas y estallan en fragmentos dorados al contacto; grietas resplandecientes liberan fragmentos que ascienden lentamente.",
  "timeline": [
   "oleada 1: 5 anillos dorados ondulantes se abren en el aire (~30% de sobreimpulso) y se cierran con fuerza justo antes del lanzamiento; 0.15 s después las cadenas caen en diagonal: un pequeño impulso y luego una aceleración fuerte, aterrizando en 0.3 s; la estela de velocidad detrás de cada punta de flecha crece con la velocidad",
   "contacto (golpe en 0.45 s): cada punta de flecha se clava hasta unos 0.17 de profundidad y se asienta en 0.13 mientras la cadena se sacude de lado y se amortigua rápido; un destello blanco-dorado es máximo en los 2 primeros fotogramas, las chispas salen rápido y luego frenan (resistencia) y caen, un anillo de choque en el suelo se expande y se adelgaza, y 6 fisuras se abren en 0.2 s",
   "oleadas 2 y 3: 5 cadenas más aterrizan desde 1.35 s y 2.25 s, cruzándose en una red; la tercera oleada aterriza con el doble de densidad, como una salva; brillos intensos fluyen hacia abajo por cada cadena",
   "erosión: 1 s después de cada lanzamiento la cadena se desmorona eslabón por eslabón desde arriba en astillas resplandecientes, despacio al principio y luego precipitándose hacia abajo, con la punta de flecha al final",
   "resplandor residual: las fisuras siguen brillando mientras las astillas derivan lentamente hacia arriba a lo largo de ellas; cada fisura se cierra de golpe en sus últimos 0.5 s"
  ],
  "layers": [
   "cadena: un eslabón cada 0.12; eslabones \"O\" como bloques brillantes de 3x3, eslabones \"|\" como bloques dorados oscuros de 2x2, sobre una línea dorada fina",
   "flujo: una banda brillante recorre cada cadena desde el origen hasta la punta cada 0.5 s",
   "punta de flecha: bipirámide sólida dorada de tres caras (0.48 de largo, 0.2 de ancho) apuntando en la dirección del vuelo; una estela de velocidad detrás crece de 0.3 a 1.5 de largo con la velocidad",
   "agua de origen: cada cadena emerge de un pequeño anillo ondulante de luz en el aire que se abre con ease-out-back y colapsa después del lanzamiento",
   "fisuras: 6 grietas resplandecientes dentadas por contacto, de 0.3–0.6 de largo, que se abren de golpe con ease-out-expo en 0.2 s, más brillantes cuando son recientes y duran unos 2.6 s",
   "impacto: un destello blanco en el contacto colapsa en 0.12 s; un anillo de choque en el suelo de 0.08 a 0.6 de radio, que se adelgaza al crecer",
   "astillas: 8 estelas de chispas doradas por contacto con resistencia y gravedad, escamas resplandecientes que se desprenden de los eslabones en erosión y 5 motas doradas que ascienden lentamente de cada grieta"
  ],
  "params": {
   "chains": "cadenas por oleada",
   "slant": "inclinación de caída",
   "crackLength": "largo de la grieta",
   "sparks": "chispas de contacto"
  }
 },
 "billowing-airburst": {
  "desc": "Una bola de fuego estalla en el aire con espesas estelas de humo y luego se enfría hasta convertirse en humo que se desvanece.",
  "timeline": [
   "anticipación: un punto de luz blanca a 1.3 de altura en el aire se encoge hasta ser un punto diminuto",
   "detonación (estallido): el destello blanco incandescente es máximo y más brillante en los 2 primeros fotogramas y colapsa en 0.16 s; un anillo de choque ondulado sale disparado con ease-out-expo, adelgazándose y desvaneciéndose al frenar",
   "hinchazón: un cúmulo de 9 bolas de fuego alcanza ~70% de su tamaño en ~0.1 s (ease-out-expo) y se forma por completo a los 0.3 s, con puntos calientes amarillo pálido; 4 chorros espesos de humo salen 1.65 y luego frenan; una cinta roja de llama envuelve la bola y gira hacia abajo, las chispas salen con resistencia y gravedad dejando estelas de velocidad",
   "enfriamiento: cada bola pasa por naranja brillante, naranja rojizo, oscuro con un lado iluminado en rojo y luego carbón, cada una a su propio tiempo; las puntas de los chorros se oscurecen primero; la nube se detiene en el aire y luego empieza a ascender lentamente",
   "dispersión: el humo negro asciende (con ease-in-out), se hincha y se disuelve con dither hasta desaparecer"
  ],
  "layers": [
   "bola de fuego: 9 bolas sólidas irregulares (radio 0.36–0.52), escala total de 0.25 a 1.2 con ease-out-expo y luego una aproximación exponencial a +20%; 6 pequeñas bolas de puntos calientes amarillo pálido incrustadas en la superficie, desaparecen a los 0.37 s del estallido",
   "chorros de humo: 4 cadenas de 10 bolas superpuestas que se estrechan de 0.36 a 0.18 (cada una ±35%), se extienden hasta 1.65 en 0.35 s con ease-out-expo, con una curvatura senoidal y protuberancias aleatorias",
   "enfriamiento: el calor de 1 a 0 se mapea en 5 rampas de color (blanco incandescente, naranja, rojo oscuro iluminado, carbón), cada bola desfasada aleatoriamente hasta 0.2 s",
   "destello y anillo de choque: un resplandor blanco incandescente más un anillo ondulado orientado a la cámara con 10 protuberancias, radio del anillo de 0.75 a 1.85",
   "cinta y chispas: una cinta espiral naranja-rojiza que se estrecha alrededor de la bola; 18 chispas con velocidad inicial de 3–5.5, resistencia 2.6 y gravedad, dejando estelas de velocidad; luz de fuego en el suelo"
  ],
  "params": {
   "blastSize": "tamaño de la explosión",
   "altitude": "altura del estallido",
   "jets": "chorros de humo",
   "sparks": "cantidad de chispas"
  }
 },
 "spell-indicator-circle": {
  "desc": "Un círculo rojo marca el peligro y se llena a medida que se acerca un ataque; desaparece cuando termina la cuenta regresiva.",
  "timeline": [
   "el contorno rojo y la trama de fondo aparecen de golpe: el radio salta de 0.7x a ~1.05x y se asienta en 1x",
   "cuenta regresiva de 2 s: un relleno rojo sólido crece desde el centro hasta el borde con un anillo delantero brillante; por defecto se acelera a medida que se llena (o lineal, o 4 pasos que entran de golpe con sobreimpulso, el último coincide con el golpe); el borde parpadea cada vez más rápido y la trama de fondo fluye más rápido",
   "cuenta regresiva terminada = el ataque impacta (golpe): todo el disco destella blanco incandescente, con el borde más brillante (máximo en los primeros fotogramas)",
   "impacto: un anillo de choque sale del borde hasta 1.35x del radio (ease-out-expo), frenando y adelgazándose; 16 chispas se dispersan hacia afuera desde el borde (rápidas, luego más lentas y cayendo); el relleno colapsa a oscuro en 0.15 s",
   "vacío hasta la próxima advertencia"
  ],
  "layers": [
   "contorno: círculo naranja-rojizo brillante de radio 2.0 (0.09 de ancho) y un círculo rojo oscuro fino 0.12 por dentro",
   "fondo: líneas de trama a 45 grados (separadas 0.33, ~18% de ciclo) que se deslizan más rápido a medida que avanza la cuenta regresiva y marcan la zona de peligro",
   "relleno de progreso: disco rojo sólido cuyo radio crece de 0 a 2.0, con un anillo delantero brillante de 0.1 de ancho",
   "golpe: destello blanco de todo el disco, un anillo de choque en el suelo y 16 estelas de chispas",
   "referencia de escala: un muñeco de paja (de unos 1.5 de alto) está dentro de la zona; el suelo toma una tonalidad roja que crece con el relleno"
  ],
  "params": {
   "radius": "radio de advertencia",
   "fillStyle": "estilo de relleno (0 acelerado / 1 lineal / 2 pasos)",
   "hatchSpeed": "velocidad de flujo de la trama"
  }
 },
 "spell-indicator-sector": {
  "desc": "Un abanico rojo marca la dirección de un ataque y se llena a medida que se acerca. Su tamaño y ángulo pueden cambiar.",
  "timeline": [
   "el contorno del abanico y la trama de fondo aparecen de golpe: el radio salta de 0.7x a ~1.05x y se asienta en 1x",
   "cuenta regresiva de 2 s: un relleno rojo sólido avanza desde el vértice hasta el arco, con un arco brillante como borde delantero; por defecto se acelera (o lineal, o 4 pasos que entran de golpe con sobreimpulso, el último coincide con el golpe); el contorno parpadea cada vez más rápido y el fondo fluye más rápido",
   "cuenta regresiva terminada = el ataque barre (golpe): todo el abanico destella blanco incandescente, con el contorno más brillante (máximo en los primeros fotogramas)",
   "impacto: un arco de choque sale del borde del abanico hasta 1.3x del radio (ease-out-expo), frenando y adelgazándose; 16 chispas se dispersan hacia afuera desde el arco (rápidas, luego más lentas y cayendo); el relleno colapsa a oscuro en 0.15 s",
   "vacío hasta la próxima advertencia"
  ],
  "layers": [
   "abanico: vértice a los pies del lanzador, apertura de 90 grados hacia +x, radio 2.7; ambos lados rectos y el arco son un contorno naranja-rojizo brillante (0.09 de ancho), con un arco rojo oscuro fino 0.12 por dentro",
   "fondo: franjas en forma de arco (separadas 0.33) perpendiculares al ataque, que fluyen hacia afuera desde el vértice y se aceleran, mostrando la dirección",
   "relleno de progreso: abanico rojo sólido cuyo radio crece de 0 a 2.7, con un arco delantero brillante de 0.1 de ancho",
   "golpe: destello blanco de todo el abanico, un arco de choque y 16 estelas de chispas",
   "referencia de escala: un muñeco de paja (el lanzador, de unos 1.5 de alto) está en el vértice; el suelo toma una tonalidad roja"
  ],
  "params": {
   "radius": "radio del abanico",
   "angle": "ángulo del abanico (grados)",
   "fillStyle": "estilo de relleno (0 acelerado / 1 lineal / 2 pasos)",
   "hatchSpeed": "velocidad de flujo de la trama"
  }
 },
 "sacred-relic-descent": {
  "desc": "Un círculo mágico blanco-dorado por capas gira mientras desciende una pirámide triangular con rocas voladoras, seguida de oleadas que fluyen y humo que se eleva cada dos segundos.",
  "timeline": [
   "sigilo: el círculo blanco-dorado se dibuja en sentido horario desde un punto, rápido y después lento, con un destello que acompaña el barrido; se iluminan los anillos exteriores, la banda de runas, los sellos y luego la red de hexagramas",
   "fijación: un fino pilar de luz se eleva desde el centro; un anillo de fijación en el suelo se hincha levemente y luego encaja en el centro; el centro del sigilo se ilumina",
   "descenso: una pirámide triangular invertida se estrella contra el pilar desde arriba con aceleración ease-in-cubic, dejando 3 líneas doradas de velocidad que se estiran con la velocidad",
   "impacto (golpe en 1.1 s): la punta se clava unos 0.36 en el suelo y rebota hasta 0.3, la parte superior se ensancha un 14% y vuelve; un destello blanco y 8 rayos en estrella colapsan en 0.18 s, 5 anillos de presión salen disparados (ease-out-cubic), adelgazándose y desvaneciéndose al crecer, 16 rocas vuelan rápido y luego frenan con un rebote, y un anillo de polvo estalla, se queda suspendido y se disuelve con dither",
   "oleadas de curación a los 2 s y 4 s (pulsos): el sigilo destella al instante y se atenúa lentamente; un anillo de luz ondulante en el suelo sale disparado hasta un radio de 2.5 con ease-out-expo y frena al desvanecerse, y un muro translúcido de humo dorado se extiende y asciende con él",
   "final: la pirámide se hunde, lenta y después rápido, y se disuelve con dither; el sigilo se apaga de afuera hacia adentro, acelerando"
  ],
  "layers": [
   "sigilo (radio 1.45): anillo exterior doble, banda de runas de 24 celdas, 12 pequeños círculos de sello, red de hexagramas, anillo interior de runas de 16 celdas y anillo central; las capas vecinas contra-rotan; destella con un ataque brusco y una caída lenta en el impacto y en cada oleada de curación",
   "emblemas en órbita: 4 emblemas en forma de rombo que circundan por el suelo",
   "fijación: un pilar de luz central de 1 px antes de la caída más un anillo en el suelo de 1.75 de radio cuyo radio sigue ease-in-back (se hincha y luego encaja)",
   "reliquia: pirámide triangular invertida de 1.5 de alto, triángulo superior de unos 1 de ancho; tres caras blancas con sombreado plano y bordes dorados resplandecientes que arden blanco incandescente durante 0.4 s tras el impacto",
   "escombros: 16 rocas de baja poligonización con resistencia horizontal y gravedad, que rebotan una vez y se encogen rápido después de 0.8–1 s; 10 bocanadas de polvo estallan hacia afuera por el suelo, luego se quedan suspendidas y se disuelven con dither",
   "anillo de ondulación: una banda de 0.4 de ancho rellena de ondulaciones concéntricas finas, que se desvanece al crecer",
   "muro de humo: 18 tarjetas de humo en forma de llama orientadas a la cámara formando un anillo, de unos 1.1 de alto, con ruido que fluye hacia arriba y transparentes en la parte superior"
  ],
  "params": {
   "relicSize": "tamaño de la reliquia",
   "waveRadius": "radio de la oleada",
   "smokeWall": "altura del muro de humo",
   "debris": "cantidad de escombros"
  }
 },
 "impact-frame": {
  "desc": "Siluetas cómicas y estrellas destellan en un golpe y luego estallan desde la oscuridad en una poderosa explosión final.",
  "timeline": [
   "preparación: el caballero da un paso (rápido y luego se asienta) y blande la espada a dos manos por encima de la cabeza con un leve sobreimpulso",
   "recogida: la espada retrocede otros ~15 grados, desacelerando hasta detenerse antes del ataque",
   "corte: golpea al muñeco en 0.14 s con ease-in (más la aceleración previa al golpe), con la mayor parte del arco en los últimos 2–3 fotogramas, dejando una mancha blanca-azulada en forma de abanico",
   "siluetas: hit-stop; el fotograma alterna entre invertido (figuras blancas sobre negro) y monocromo (figuras negras sobre blanco) con líneas de foco y estrellas de cuatro puntas, 0.1 s por pulso; las estrellas aparecen de golpe con un leve sobreimpulso",
   "oscuridad: solo quedan las siluetas y una pequeña estrella en el punto de impacto; el fotograma es casi negro",
   "detonación: un núcleo blanco y 8 haces primarios estallan desde la oscuridad (rápido y luego lento); en el siguiente pulso el núcleo se ensancha en rayos negros sobre blanco; la silueta del muñeco empieza a inclinarse hacia atrás",
   "vuelta al color: el destello blanco de todo el fotograma colapsa en 0.22 s; las chispas salen disparadas, frenan con resistencia y caen, la paja salta y desciende a la deriva, un anillo de polvo estalla y se adelgaza, el muñeco oscila como un resorte; la espada sigue el movimiento rápido y luego se recupera lentamente"
  ],
  "layers": [
   "dos tonos: todo el fotograma se umbraliza por luminancia (más oscuro que 0.42 = tinta, 0.17 en la página nocturna), usando solo tinta #16121e y papel #f6f2ea; los pulsos invertidos los intercambian",
   "sujetos: el caballero y el muñeco (píxeles sólidos) siempre se rellenan como siluetas de tinta sólida",
   "líneas de foco: unos 110 carriles radiales alrededor del impacto, un nuevo conjunto aleatorio en cada pulso, que comienzan a 0.2–0.55 alturas de pantalla y se engrosan hacia afuera",
   "estrellas: 1–4 estrellas cóncavas de cuatro puntas por pulso (grande 0.38, mediana 0.22, pequeña 0.14 alturas de pantalla), algunas en color invertido",
   "detonación: núcleo blanco de 0.27 alturas de pantalla en el impacto más 8 haces que se estrechan con bordes quebrados por ruido; las siluetas se invierten dentro del núcleo",
   "mancha del tajo: el abanico barrido por la hoja durante los últimos ~0.07 s, blanco en el borde exterior y azul pálido por dentro",
   "secuelas: el destello blanco se disuelve con dither, 16 estelas de chispas, 10 trozos de paja y 8 bocanadas de polvo en el suelo"
  ],
  "params": {
   "lineDensity": "densidad de líneas de foco",
   "beams": "haces de la explosión",
   "coreSize": "tamaño del núcleo de la explosión",
   "sparks": "cantidad de chispas"
  }
 },
 "verdant-restoration": {
  "desc": "Un efecto de curación de temática natural con luz verde suave y hojas a la deriva alrededor de un objetivo, que muestra una recuperación continua.",
  "timeline": [
   "dos hebras de luz ascienden en espiral desde el suelo (más rápido al principio y más lento cerca de la cima) mientras giran rápido y luego más despacio; las ondulaciones iluminan la base y las hojas empiezan a flotar hacia arriba",
   "la corona ondulada dorada aparece de golpe arriba: escala desde 0, se pasa ~20% y rebota",
   "sostén: la doble hélice gira lentamente (delante brillante, detrás tenue); la línea de latido barre cada 0.8 s, lenta en los tramos planos y más rápida en el pico; en cada pico (1.2, 2.0, 2.8 s) un destello recorre las hebras, que se engrosan y se iluminan y luego vuelven con suavidad, una ondulación en el suelo sale disparada (ease-out-expo) y la corona rebota; 10 hojas se elevan rápido y luego flotan en círculos",
   "final: las hebras se desvanecen de abajo hacia arriba, cada vez más rápido, la corona se encoge, y las hojas y destellos se desvanecen"
  ],
  "layers": [
   "doble hélice: 2 hebras separadas 180 grados, radio 0.55, altura de 0.1 a 2.0, 0.9 vueltas (delante y detrás se cruzan en una X), 0.11 de ancho con extremos en punta; los segmentos orientados a la cámara son brillantes y los traseros tienen la mitad de brillo",
   "latido: una polilínea dorada de ECG orientada a la cámara (1.1 x 0.6) a 1.05 de altura, con una cabeza brillante que barre de izquierda a derecha",
   "corona: anillo ondulado dorado a 2.05 de altura, radio 0.45, 3 ondulaciones de 0.045",
   "hojas: 10 tarjetas de hoja verde-amarillenta (0.26) que suben en espiral alrededor del eje mientras voltean; 6 destellos de cuatro puntas",
   "suelo: una ondulación por latido que sale de 0.2 a 1.0 (adelgazándose y desvaneciéndose al crecer), con el suelo teñido de menta"
  ],
  "params": {
   "radius": "radio de la hélice",
   "turns": "vueltas de la hélice",
   "leaves": "cantidad de hojas",
   "spin": "velocidad de giro"
  }
 },
 "aegis-weave": {
  "desc": "Un efecto de escudo mágico con una barrera azul nítida alrededor de un objetivo, que muestra un estado protegido.",
  "timeline": [
   "la burbuja aparece de golpe del 30% a ~112% y se asienta en su tamaño completo; los anillos ondulados del suelo se dibujan rápido y luego lento",
   "sostén: el patrón tejido acelera desde el reposo, el anillo ecuatorial gira, 8 destellos en rombo derivan a su alrededor y un glifo en zigzag parpadea sobre la cabeza del muñeco",
   "un rayo rojo acelera desde la izquierda",
   "impacto: un destello blanco en el contacto durante dos fotogramas y toda la envoltura destella y luego se atenúa; la burbuja oscila como un resorte, un anillo de ondulación se extiende sobre la esfera (ease-out-expo) y se adelgaza, los fragmentos del rayo se dispersan rápido y luego frenan, y el tejido recibe un impulso hacia un giro más rápido",
   "fin: la burbuja se hincha levemente y luego colapsa rápido y se apaga; los destellos se dispersan hacia afuera",
   "solo queda el muñeco"
  ],
  "layers": [
   "burbuja: esfera de radio 1.2, transparente en el centro e iluminada solo en la silueta (fresnel), con la parte trasera a ~35 %",
   "tejido: dos familias de 5 líneas espirales que giran en sentido contrario y se cruzan sobre la superficie de la esfera",
   "anillo ecuatorial: un anillo blanco horizontal 0.15 por encima del centro con 3 puntos brillantes en movimiento",
   "glifo: un zigzag orientado a la cámara (5 picos) dentro de la burbuja sobre la cabeza del muñeco, parpadeante",
   "destellos: 8 destellos en rombo de 2x2 px que orbitan cerca de la superficie y salen despedidos hacia afuera con resistencia cuando la burbuja colapsa",
   "suelo: dos anillos ondulados (6 protuberancias) en la base más luz cian en el suelo"
  ],
  "params": {
   "radius": "radio del escudo",
   "weaveLines": "líneas del tejido",
   "glints": "cantidad de destellos",
   "spin": "giro del tejido"
  }
 },
 "sustained-arc": {
  "desc": "Un efecto de rayo sostenido con corrientes ramificadas que conectan la fuente con un objetivo, adecuado para ataques eléctricos continuos.",
  "timeline": [
   "sigilos de engranaje aparecen de golpe con sobreimpulso en ambos extremos; el arco principal sale de la punta del pilón, acelerando, y se conecta al muñeco en 0.13 s",
   "conexión: un destello blanco en el extremo del muñeco, las chispas estallan, la resistencia las frena y la gravedad las tira hacia abajo",
   "sostén: el arco principal anguloso se reforma cada 0.08 s; las subidas a los 0.9, 1.5 y 2.1 s lo engrosan al instante, iluminan y elevan cada arco, envían una cuenta brillante que acelera por cada cable del suelo y un punto brillante que barre la línea del suelo, y luego vuelven con suavidad",
   "fin: cada línea falla a tirones y se atenúa rápido, los engranajes se hinchan levemente y luego colapsan",
   "vacío"
  ],
  "layers": [
   "arco principal: una polilínea angulosa de 9 segmentos (±0.2 de desplazamiento aleatorio), núcleo blanco de 1-2 px en un halo azul-violeta, más 2 zigzags secundarios más finos; unas 1.9x más ancho durante una subida",
   "arcos: 2 curvas lilas finas que se arquean 0.35-0.5 hacia arriba entre los extremos, parpadeantes",
   "sigilos de engranaje: anillos de radio 0.2 con 10 dientes exteriores en ambos extremos, que giran lentamente, con una pequeña estrella de 4 puntas encima de cada uno",
   "cables del suelo: la corriente baja en espiral por el pilón (radio 0.3) y el muñeco (radio 0.4) hasta el suelo, unas 2.5 vueltas, fluyendo hacia abajo",
   "línea del suelo: una tenue línea senoidal azul en el suelo entre ambos extremos",
   "chispas: 10 estelas azul-blancas siguen escupiéndose desde el extremo del muñeco, con una ráfaga extra en la conexión y en cada subida; rápidas y luego lentas, con gravedad",
   "elementos: pilón de piedra esbelto a la izquierda (fuente) y muñeco de entrenamiento a la derecha (objetivo)"
  ],
  "params": {
   "arcWidth": "ancho del arco",
   "arches": "cantidad de arcos",
   "wireTurns": "vueltas del cable",
   "sparks": "cantidad de chispas"
  }
 },
 "starblade-cataclysm": {
  "desc": "Una espada se convierte en estrellas doradas, se concentra en un núcleo de cuatro pétalos y luego dispara un rayo que quema una zanja de lava.",
  "timeline": [
   "una espada dorada aparece con dither rápido, con la punta hacia arriba; un destello acelera desde la empuñadura hasta la punta mientras un anillo en el suelo a sus pies se contrae",
   "transformación: la punta estalla primero y la hoja se disuelve de arriba hacia abajo, rápido y después lento, en motas de estrellas doradas; el anillo del suelo estalla hacia afuera",
   "4 corrientes de estrellas salen despedidas hacia afuera, se detienen un momento y luego aceleran juntas hacia el aire sobre la espada",
   "el núcleo de cuatro pétalos se abre de golpe con ~15% de sobreimpulso: 4 membranas de estrella en X, un corazón de bola de fuego roja y un halo discontinuo",
   "carga: el corazón y los pétalos se comprimen hacia adentro, 8 rayos se deslizan desde afuera, acelerando",
   "impacto: el corazón se agranda de golpe y el rayo toca el suelo; lo más grueso y brillante en los primeros fotogramas, un anillo de choque en el suelo se expande rápido y se adelgaza, las chispas estallan y la resistencia las frena hasta detenerse",
   "el punto de impacto da una sacudida y luego barre hacia la derecha cada vez más rápido a lo largo de 2.9 unidades, quemando una zanja de lava resplandeciente; las rocas surgen a lo largo de ella",
   "estallido de grieta: el rayo se corta, el núcleo destella y colapsa; toda la zanja se ensancha y arde con fuerza, chorros de lava brotan a lo largo de ella y caen, y las rocas salen despedidas hacia arriba",
   "la zanja se enfría de amarillo a rojo oscuro, el humo asciende rápido y luego lento y se disipa, y las rocas se hunden de vuelta"
  ],
  "layers": [
   "espada: hoja sólida (1.9 de alto, 0.14 de ancho), guarda, empuñadura y pomo redondo en una rampa de color de metal dorado",
   "estrellas: 48 motas (12 por corriente) en curvas cuadráticas (salen despedidas y luego aceleran hacia adentro), con estelas estiradas por la velocidad, algunas dibujadas como estrellas de 4 puntas",
   "núcleo de cuatro pétalos: 4 membranas de estrella en forma de lágrima (1.25 de largo) en X, con borde brillante y relleno granulado; corazón de bola de fuego roja (radio 0.42, borde brillante), halo dorado y 8 rayos parpadeantes",
   "rayo: línea de núcleo blanco incandescente dentro de una banda dorada, inclinada desde el núcleo hasta el suelo",
   "zanja de lava: una grieta dentada y serpenteante, con centro amarillo brillante, bordes naranja-rojizos y grietas laterales finas; la parte más reciente es la más brillante y 1.6x más ancha en el estallido",
   "punto de impacto: resplandor de fuego, una tarjeta de llama y 10 chispas con resistencia y gravedad; 8 rocas surgen a lo largo de ambos bordes de la zanja",
   "chorros de lava: 12 estelas brotan a lo largo de la zanja en el estallido y caen de vuelta con gravedad",
   "humo: 6 bocanadas con dither se elevan desde la zanja y se desvanecen"
  ],
  "params": {
   "beamWidth": "ancho del haz",
   "sweepLength": "largo del barrido",
   "trenchWidth": "ancho de la zanja",
   "stars": "motas de estrellas"
  }
 },
 "angel-guardian": {
  "desc": "Un ángel desciende del cielo y sus alas se pliegan formando una cúpula de plumas que protege al lanzador hasta que se libera.",
  "timeline": [
   "el cielo se abre: un pilar de luz asciende desde el suelo, el sigilo del suelo aparece de golpe desde el centro (anillo exterior, banda de runas, ocho rayos, estrella de cuatro puntas) y las motas se elevan",
   "el ángel cae rápido desde arriba, frena con fuerza justo antes de aterrizar, extiende las alas y deja tras de sí polvo de luz y plumas que caen",
   "aterrizaje: destello blanco incandescente con ocho rayos en estrella, un anillo de choque en el suelo sale disparado y las alas se abren más allá de su pose de reposo y se asientan",
   "las alas barren hacia adelante y se envuelven en una media cúpula alrededor del centro, pluma por pluma, y una envoltura alada se ilumina a lo largo de ellas",
   "sostén: el ángel permanece dentro, las alas respiran y el halo gira; pulsos a los 2.75 s y 3.55 s: las alas y la envoltura destellan y una banda brillante barre la cúpula hacia arriba",
   "liberación: las alas se abren de golpe, la cúpula se rompe en motas de luz que vuelan rápido hacia afuera, frenan y caen, el ángel acelera de vuelta hacia el cielo y el pilar y el sigilo se desvanecen"
  ],
  "layers": [
   "sigilo del suelo: anillo exterior con un anillo interior fino, 48 dientes exteriores, 8 rayos finos, una banda de runas de 20 celdas y una estrella de cuatro puntas giratoria",
   "pilar celeste: dos láminas de luz verticales cruzadas (1.2 de ancho, azul-blanco pálido) más un núcleo estrecho blanco cálido (0.5 de ancho), con estelas que fluyen hacia arriba; más brillante durante el descenso y tenue mientras el escudo se mantiene",
   "cuerpo del ángel: silueta de 21x27 píxeles orientada a la cámara (cabeza redonda, mangas anchas abiertas, túnica acampanada), centro brillante y bordes más tenues, pliegues verticales en la túnica y dobladillo más brillante",
   "halo: anillo horizontal sobre la cabeza con dos puntos brillantes orbitando y un destello de cuatro puntas en su borde",
   "alas: 8 plumas por lado abiertas en abanico a lo largo de un hueso alar en cuarto de arco (cortas y caídas por dentro, más largas a mitad del ala), afiladas y curvándose hacia abajo en las puntas; tras el destello del aterrizaje, toda el ala se envuelve en una cúpula y respira suavemente",
   "cúpula de alas: una cúpula alrededor del lanzador (radio base por defecto 1.25, que se estrecha con la altura), iluminada solo en la silueta (fresnel), con una superficie de arcos de escamas de pluma estirados y nervaduras meridianas",
   "partículas: motas doradas ascendentes, plumas que caen a la deriva fuera de la cúpula, 22 motas de luz al liberar (resistencia y gravedad) y dos anillos de choque de aterrizaje"
  ],
  "params": {
   "wingspan": "envergadura",
   "shieldRadius": "radio del escudo",
   "feathers": "plumas"
  }
 },
 "sword-salute": {
  "desc": "El héroe desenvaina su espada, la alza hacia el cielo y la punta estalla en un destello dorado con un halo de luz.",
  "timeline": [
   "el héroe se queda quieto (fotograma frontal de espera), con la espada aún enfundada",
   "desenvaina: el brazo derecho aparece a su costado sujetando la espada, con la punta hacia arriba a la derecha y un pequeño destello en la mano",
   "alza: el brazo barre en arco desde el costado hasta lo alto de la cabeza y la espada gira hasta quedar recta hacia arriba; al moverse, la hoja deja una estela dorada y el cuerpo se eleva un poco",
   "sostiene: en la punta estalla un destello blanco incandescente en forma de estrella de cuatro puntas, un anillo de luz sale disparado, un haz sube hacia el cielo, saltan chispas y en el suelo se enciende un sigilo dorado en forma de anillo; mientras dura, la punta destella y suben motas de luz (un pulso a los 1.75 s)",
   "baja: el brazo y la espada vuelven en arco hacia el costado con una estela tenue; el sigilo y el resplandor se apagan",
   "la espada desaparece (un pequeño destello en la mano) y el héroe vuelve a la espera"
  ],
  "layers": [
   "personaje: fotograma de espera del hombre base de Intersect (16×24 píxeles lógicos, dibujado a 2×; a 1× en modo 2D), de frente, pelo gris, torso desnudo y pantalón oscuro",
   "brazo: se borra el brazo derecho de la pose de espera y se reemplaza por un brazo de píxeles giratorio (4×10, tonos de piel, mano arriba) que pivota en el hombro y acompaña a la espada",
   "espada: espada recta de 9×21 píxeles (brillo blanco en la hoja, acero gris azulado, guarda y pomo dorados, empuñadura marrón) que gira sobre el centro de la empuñadura",
   "estela: al blandir la espada se dibuja la línea de la hoja en los últimos 6 ángulos muestreados, cada vez más fina y tenue",
   "destello de la punta: tarjeta de estrella de cuatro puntas blanco incandescente (más una estrella menor girada 22° detrás), resplandor central y anillo de choque; vuelve a encenderse con el pulso de 1.75 s",
   "haz y halo: desde la punta sube un fino haz de luz que se desvanece hacia arriba; un anillo horizontal sale disparado desde la punta",
   "partículas: chispas que salen de la punta al impactar (frenadas por resistencia + gravedad), motas doradas que suben mientras se sostiene la espada y destellos que titilan sobre la hoja",
   "suelo: sombra suave bajo los pies, luz de la espada sobre el terreno y un sigilo dorado (doble anillo, estrella de rombo, marcas) que se despliega tras el impacto"
  ],
  "params": {
   "glintSize": "tamaño del destello",
   "sparks": "cantidad de chispas",
   "motes": "cantidad de motas",
   "sigil": "sigilo en el suelo (0/1)"
  }
 },
 "stone-throw": {
  "desc": "El suelo se agrieta, una roca es arrancada de la tierra y sale despedida por los aires hasta estallar en escombros al impactar.",
  "timeline": [
   "el suelo se agrieta: una mancha oscura dentada con púas radiales se abre desde el centro, primero rápido y después lento, con el borde en un leve brillo ámbar; saltan polvo y piedritas",
   "arranque: la grieta se abre de golpe hasta volverse un cráter (las placas rotas se levantan alrededor), una roca grande sale disparada con rebote y queda flotando encima; un anillo de polvo estalla y las piedritas vuelan en parábola y caen",
   "carga: la roca flota sobre el cráter y se balancea, motas ámbar son absorbidas desde el agujero hacia ella, el borde del cráter y el brillo alrededor de la roca se intensifican; justo antes de lanzar, la roca retrocede",
   "lanzamiento: la roca arranca con un impulso rápido y después acelera en arco hacia el objetivo, dejando nubes de polvo y granitos que caen detrás",
   "impacto: destello con centelleo, dos anillos de choque en el suelo salen disparados, la roca estalla en escombros que rebotan con gravedad, nubes de polvo ruedan hacia afuera y en el punto de caída se marca el mismo cráter dentado",
   "cierre: el polvo se asienta y el cráter del impacto y el agujero del origen se desvanecen juntos"
  ],
  "layers": [
   "cráter (misma silueta en el origen y en el impacto): mancha oscura dentada con púas radiales (más oscura en el centro, más clara en el borde) más un reborde roto iluminado; en el origen se abre desde el centro en 0.4 s, se agranda de golpe al arrancar la roca y su borde brilla en ámbar mientras carga",
   "placas: 7 placas de tierra inclinadas (rocas de pocos polígonos) alrededor del cráter de origen que saltan durante el arranque",
   "roca: roca principal de pocos polígonos (radio 0.44 × tamaño de la roca) más 3 rocas chicas pegadas que la orbitan en vuelo; una sombra en el suelo que se achica al elevarse",
   "polvo y partículas: un anillo de nubes de polvo y 10 piedritas en parábola al arrancar; 14 motas ámbar absorbidas del agujero hacia la roca mientras carga; nubes de polvo y 8 granitos que caen a lo largo del vuelo",
   "impacto: destello y centelleo, dos anillos de choque en el suelo, escombros con gravedad y un rebote (24 por defecto), 8 nubes de polvo que se expanden y el cráter dentado en el punto de caída"
  ],
  "params": {
   "rockSize": "tamaño de la roca",
   "distance": "distancia del lanzamiento",
   "debris": "cantidad de escombros",
   "cracks": "cantidad de grietas"
  }
 },
 "stone-lance": {
  "desc": "Una lanza de roca dentada se forma en el aire y sale disparada en horizontal contra el objetivo, donde estalla en escombros y polvo.",
  "timeline": [
   "formación: la lanza de roca aparece de un punto con rebote (se pasa ~15% y vuelve), los bloques de la cola se acomodan uno a uno, el polvo y los granitos son absorbidos en espiral, el cuerpo retrocede 0.25 para tomar impulso y la punta destella en ámbar",
   "lanzamiento: arranca con un impulso rápido y después acelera (ease-in) hacia el muñeco; cuanto más rápido va, más rápido gira y más larga es la estela de polvo, soltando motas de polvo y piedritas que caen",
   "impacto: destello de polvo con centelleo blanco que se encoge en 0.16 s; un anillo de polvo que mira hacia el vuelo sale disparado (ease-out-expo); en el suelo se abren un anillo de polvo y uno fino ámbar",
   "estallido: la lanza se rompe en 3 bloques grandes y 12 escombros chicos (frenan por resistencia, caen por gravedad, rebotan una vez, se deslizan, giran más lento y se encogen en 0.35 s) y 8 nubes de polvo ruedan hacia afuera",
   "cierre: el polvo se asienta"
  ],
  "layers": [
   "cuerpo: bipirámide de roca sólida de pocos polígonos (1.5 de largo, 0.52 de ancho, 5 caras, punta hacia +x, cola 0.58) más 2 bloques inclinados y 1 piedra chica en la cola para una silueta dentada en capas; rampa de roca marrón cálida de 6 escalones con bordes oscurecidos",
   "punta: un centelleo ámbar de cuatro puntas con brazos de 2 px que sigue brillando en vuelo",
   "estela: una línea de polvo a lo largo del recorrido que se afina y se apaga (se estira hasta 1.6 con la velocidad), 20 motas de polvo que se frenan y caen, y 6 piedritas que ruedan con gravedad",
   "impacto: destello de polvo más centelleo blanco, un anillo de polvo que mira hacia el vuelo, un anillo de polvo en el suelo y otro fino ámbar, y 8 nubes de polvo que se expanden",
   "escombros: 3 bloques grandes y 12 escombros chicos (ajustable) que ruedan con resistencia y gravedad, rebotan y se encogen; el impacto no deja marca en el suelo"
  ],
  "params": {
   "size": "tamaño de la lanza",
   "shards": "cantidad de escombros",
   "spin": "velocidad de giro",
   "dust": "cantidad de polvo"
  }
 },
 "sand-spikes": {
  "desc": "El lanzador queda envuelto en un círculo de arena que gira a su alrededor y luego estalla hacia afuera en pinchos de arena en todas las direcciones.",
  "timeline": [
   "se forma el círculo de arena: tres brazos de arena barren alrededor del centro a ras del suelo (más rápido por dentro), los granos se levantan y suben en espiral, y bajo los pies se asoma un leve brillo ámbar; cuanto más cerca del estallido, más rápido gira",
   "estallido: 8 pinchos de arena compacta brotan del círculo en todas las direcciones a la vez (se pasan un poco y se acomodan, alternando largos y cortos), salen nubes de polvo en sus bases, se disparan granos hacia afuera, se abren un anillo de polvo y uno fino ámbar, y el centro destella con un centelleo",
   "cerco: los pinchos quedan como una corona de espinas inclinadas hacia afuera que tiembla apenas y centellea en las puntas; el remolino sigue girando y los granos siguen subiendo; un pulso a los 1.4 s enciende los pinchos y el remolino y suelta otro anillo",
   "repliegue: los pinchos se hunden de vuelta en el suelo acelerando hacia su base, y cada uno deja una pequeña nube de polvo al retirarse",
   "cierre: el remolino se dispersa y desaparece, los granos que quedaban caen despacio y el suelo vuelve a quedar limpio"
  ],
  "layers": [
   "remolino en el suelo: calcomanía anular de arena de radio 0.9 con tres brazos espirales que giran alrededor del centro (bordes interior y exterior suaves, con brillo de grano fino), que acelera mientras carga",
   "arena levantada: 20 estelas cortas de arena orbitan por encima del anillo (más rápido por dentro) más 14 granos que suben en espiral, envolviendo al lanzador en un círculo de arena",
   "pinchos: 8 bipirámides macizas de arenisca de pocos polígonos por defecto (4–5 caras, inclinadas hacia afuera y arriba desde su base, largas y cortas alternadas) que brotan con ease-out-back, tiemblan, centellean en la punta, brillan con el pulso y al final se hunden acelerando",
   "estallido: destello de polvo y centelleo ámbar en el centro, un anillo de polvo y uno fino ámbar, una nube de polvo en la base de cada pincho, y 18 granos disparados hacia afuera que caen por gravedad",
   "pulso y cierre: un anillo brillante y centelleos en las puntas de los pinchos en el pulso; una pequeña nube de polvo en cada base al replegarse; después caen despacio los granos que quedaban"
  ],
  "params": {
   "spikes": "cantidad de pinchos",
   "length": "largo de los pinchos",
   "swirlR": "radio del círculo de arena",
   "spin": "velocidad de giro"
  }
 },
 "earthquake": {
  "desc": "El suelo se agrieta y tiembla alrededor del enemigo; columnas de roca brotan en círculo, se lanzan contra él y el impacto hace erupcionar una gran torre de piedra entre anillos de choque, polvo y lluvia de escombros.",
  "timeline": [
   "la tierra tiembla: alrededor del enemigo se rasga un anillo de grietas dentadas más grande (radio 1.7 × tamaño) con fisuras radiales hacia afuera y hacia adentro, primero rápido y después lento; el anillo brilla en ámbar por dentro y no deja de vibrar, las piedritas saltan por todos lados, de las grietas no paran de subir nubes de polvo y la luz ámbar del suelo crece",
   "brotan: una ringlera de columnas de roca afiladas, altas y bajas alternadas (columnas enormes mezcladas con pinchos cortos), brota de golpe alrededor del anillo, con polvo en las bases y un anillo de polvo más uno fino ámbar que salen disparados; las columnas tiemblan y el brillo ámbar de las grietas llega a su punto máximo",
   "se lanzan: las columnas se desprenden del suelo una tras otra (impulso rápido y después aceleran), giran para apuntar al enemigo y salen disparadas hacia el centro dejando estelas de polvo y líneas de velocidad",
   "golpe: gran destello central con centelleos, dos halos a media altura y cuatro anillos de choque en el suelo (polvo, ámbar, polvo, ámbar) que se abren en cadena; el polvo rueda hacia afuera y sube una columna de polvo; una torre de piedra gigante brota en el centro (se pasa y se acomoda) flanqueada por dos pinchos más chicos; 24 escombros rebotan con gravedad y después caen más rocas del cielo; en el centro queda marcado un cráter dentado más grande",
   "cierre: la torre se hunde de vuelta con un poco de polvo, para la lluvia de rocas y se desvanecen en orden el cráter, el anillo de grietas, el polvo restante y los escombros"
  ],
  "layers": [
   "grietas del suelo: anillo de grietas dentadas alrededor del enemigo (radio 1.7 × tamaño) más una fisura radial hacia afuera por cada columna de roca y fisuras cortas hacia adentro, como calcomanías oscuras que vibran a 30 Hz; el brillo ámbar por dentro del anillo llega al máximo cuando brotan las columnas y vuelve a destellar en el impacto",
   "temblor: 14 piedritas saltan por todos lados, 6 grietas no paran de soltar polvo y la luz ámbar del suelo se intensifica",
   "columnas: un anillo de 12 columnas de roca macizas de pocos polígonos (una enorme cada tres, las demás altas y bajas alternadas) que crecen desde su base temblando, se desprenden, giran hacia el enemigo, aceleran hacia el centro y arrastran estelas de polvo y líneas de velocidad",
   "golpe: destello central doble con centelleos, dos halos a media altura, cuatro anillos de choque en el suelo (polvo y ámbar alternados), 14 nubes grandes de polvo que ruedan hacia afuera y una columna de polvo de 6 tramos que sube disparada",
   "torre y escombros: una torre de piedra gigante en el centro (con dos pinchos menores a los lados) que brota con ease-out-back, se acomoda y al final se hunde acelerando; 24 escombros con gravedad y un rebote por defecto, más 10 rocas que caen del cielo con su nube de polvo al aterrizar; en el suelo queda un cráter dentado más grande"
  ],
  "params": {
   "rocks": "cantidad de rocas",
   "size": "tamaño",
   "debris": "cantidad de escombros",
   "rumble": "intensidad del temblor"
  }
 },
 "sword-slash": {
  "desc": "Un tajo rápido de espada: un arco rojo que barre de un lado al otro y se desvanece.",
  "timeline": [
   "barrido: la punta del tajo recorre todo el arco en unos 0.15 s (más rápido en el medio) y forma un arco rojo pequeño y limpio",
   "contacto: el borde exterior destella en blanco, la cara se ensancha un poco, el centelleo de la punta crece y en el suelo florece un pequeño charco de luz roja",
   "cierre: la cola alcanza a la punta (ease-in), así que el arco se acorta rápido de la cola a la punta y desaparece",
   "vacío (esperando el próximo ataque básico)"
  ],
  "layers": [
   "cara de la hoja: banda de arco horizontal a la altura de la cintura, radio exterior por defecto 1.2, ancho 0.24, arco de 175 grados, ambos extremos afinados con una curva seno; rojo translúcido por dentro, más claro hacia el borde",
   "borde: línea blanca de 1 px en el borde exterior con un tenue halo rojo por fuera; destella y se ensancha un poco al contacto",
   "punta: un pequeño centelleo de cuatro puntas en la punta delantera, máximo en el contacto y apagado en 0.2 s",
   "luz del suelo: un pequeño charco de luz roja bajo la punta del tajo, más brillante en el contacto"
  ],
  "params": {
   "arc": "ángulo del tajo (grados)",
   "reach": "radio del tajo",
   "width": "grosor del tajo"
  }
 },
 "full-circle-slash": {
  "desc": "Un tajo rojo completo: un giro de 360° alrededor tuyo que dibuja un anillo rojo entero y se cierra de la cola a la punta.",
  "timeline": [
   "barrido completo: la punta del tajo toma impulso (ease-in-back) y después recorre un círculo entero (360°) en unos 0.12 s, dibujando un anillo rojo grande y completo",
   "contacto: todo el borde destella en blanco, la cara se ensancha un poco, dos líneas brillantes finas fluyen por el anillo, el centelleo de la punta llega al máximo, unas 8 motas rojas salen despedidas por la tangente y en el suelo se enciende un anillo de luz roja",
   "cierre: la cola alcanza a la punta (ease-in), así que el anillo se colapsa de la cola a la punta y se apaga; las motas despedidas frenan (resistencia) y caen por gravedad",
   "vacío (esperando la próxima habilidad)"
  ],
  "layers": [
   "cara de la hoja: anillo horizontal completo a la altura de la cintura, radio exterior por defecto 1.5, ancho 0.42, 360 grados (el parámetro de ángulo lo puede acortar), ambos extremos afinados con una curva seno; rojo translúcido por dentro, más claro hacia el borde",
   "borde y líneas: línea blanca de 1 px en el borde exterior con un tenue halo rojo por fuera; dos líneas brillantes finas que fluyen a lo largo del anillo; ambas destellan y se ensanchan un poco al contacto",
   "punta y motas: un centelleo de cuatro puntas en la punta delantera, máximo en el contacto; al contacto 8 motas rojas salen despedidas por la tangente, rápido y después lento (resistencia), cayendo por gravedad con estelas cortas",
   "luz del suelo: un charco de luz roja bajo la punta del tajo, más brillante en el contacto"
  ],
  "params": {
   "arc": "ángulo del tajo (grados)",
   "reach": "radio del tajo",
   "width": "grosor del tajo",
   "motes": "motas despedidas"
  }
 },
 "charge-slash": {
  "desc": "Una embestida con la espada: el guerrero se lanza hacia adelante y una punta de espada roja (un cono de energía) cruza el suelo a toda velocidad hasta estallar en una estrella de luz al llegar.",
  "timeline": [
   "preparación: en el punto de partida (x = -1.5) destella un punto rojo y sale un pequeño golpe de aire hacia atrás con polvo",
   "embestida: un cono de energía rojo con forma de punta de espada arranca con un impulso rápido y después acelera a lo largo de todo el recorrido (-1.5 a +1.5), arrastrando bandas de velocidad rojas y polvo del suelo, soltando chispas en el camino",
   "impacto: al llegar, una estrella de luz roja (8 rayos finos y núcleo blanco incandescente) destella y se encoge, flash rojo con centelleo, dos anillos de choque en el suelo (rojo y polvo) salen disparados y el polvo se levanta alrededor",
   "cierre: las bandas de velocidad se apagan, las chispas salen despedidas hacia atrás y arriba, frenan (resistencia) y caen por gravedad; el polvo se asienta",
   "vacío (esperando la próxima habilidad)"
  ],
  "layers": [
   "cono de energía: cono rojo con forma de punta de espada (1.05 × tamaño de largo, media base 0.44 × tamaño, punta hacia +x): bordes y arista central brillantes, cuerpo translúcido, punta blanco incandescente, pulsos que corren hacia atrás y un halo rojo tenue alrededor",
   "bandas de velocidad: detrás del cono, una banda roja horizontal (0.14 de alto) con tres carriles brillantes y parpadeo, que se desvanece hacia la cola; se apaga rápido después del impacto",
   "polvo: uno en el punto de partida, uno cada pocos pasos por el recorrido (sube donde pasó el cono, crece y se desvanece) y cinco alrededor del punto de impacto",
   "estrella: una tarjeta roja orientada a cámara en el punto de impacto con 8 rayos finos (4 largos y 4 cortos alternados) y núcleo blanco incandescente, que se encoge en 0.26 s",
   "efectos del impacto y chispas: flash rojo más centelleo, dos anillos de choque en el suelo (rojo, polvo) y 10 chispas (por defecto) disparadas hacia atrás y arriba, frenadas por resistencia y tiradas por la gravedad"
  ],
  "params": {
   "dash": "distancia de la embestida",
   "size": "tamaño del cono",
   "motes": "cantidad de chispas"
  }
 },
 "giant-sword": {
  "desc": "Una espada gigante carmesí cae del cielo con la punta hacia abajo sobre el objetivo: el impacto agrieta el suelo, levanta anillos de choque, polvo y rocas, y la espada queda clavada vibrando con energía roja antes de elevarse y deshacerse en chispas.",
  "timeline": [
   "grieta en el cielo: se abre una grieta roja dentada sobre el objetivo con núcleo blanco incandescente, caen chispas y saltan rayos finos hacia el suelo; en el piso se dibuja un sello rojo de puntería que gira cada vez más rápido",
   "caída: la espada gigante carmesí sale de la grieta con la punta hacia abajo, cada vez más rápido, algo inclinada al principio y enderezándose; arrastra una cola roja, líneas de velocidad y chispas mientras su sombra crece en el suelo",
   "impacto: la punta se clava en el suelo con un destello blanco incandescente y una estrella de 12 rayos, cuatro anillos de choque en el suelo (blanco-rojo, polvo, rojo, rojo fino) y dos anillos en el aire; grietas dentadas y un cráter se abren alrededor de la hoja con brillo rojo, el polvo rueda hacia afuera, saltan rocas y chispas; la espada queda clavada y temblando",
   "clavada: la espada se sostiene en el suelo, anillos de luz suben por la hoja, dos pulsos brillantes corren de la punta al pomo y las grietas siguen brillando",
   "disolución: la espada se eleva cada vez más rápido mientras se desvanece en puntos (dither) y se convierte en chispas rojas que suben; las grietas y el polvo restante se apagan",
   "vacío (esperando la próxima habilidad)"
  ],
  "layers": [
   "grieta del cielo: una grieta dentada en forma de lente justo sobre el objetivo, con núcleo blanco incandescente y borde rojo, un halo rojo alrededor, rayos finos que saltan hacia el suelo y chispas que caen",
   "sello de puntería: un sello rojo en el suelo (anillo exterior grueso + línea fina, anillo interior, 16 marcas, 4 flechas hacia adentro, punto central y un anillo de escaneo que se contrae) que gira más rápido a medida que se acerca la espada",
   "espada gigante: una hoja sólida de metal carmesí (sección en rombo, 2.05 de largo, 0.62 de ancho, punta de 0.62; guarda cristalina de 1.8 de ancho; empuñadura y pomo redondo) con caras iluminadas, arista brillante y filos blanco incandescente; unos 3.1 de largo en total",
   "estela de caída: una cola roja que se afina detrás de la hoja, tres estelas que suben desde el pomo y las dos puntas de la guarda, líneas de velocidad y chispas que va soltando en el camino",
   "impacto: destello blanco incandescente y estrella de 12 rayos, cuatro anillos de choque en el suelo, dos anillos en el aire, 14 nubes de polvo que ruedan hacia afuera con una columna de polvo de 6 partes, 14 escombros con gravedad y un rebote (por defecto), 22 chispas (por defecto), grietas dentadas y un cráter",
   "clavada y disolución: la espada tiembla, su halo pulsa, suben anillos por la hoja y dos pulsos brillantes recorren de la punta al pomo; al disolverse toda la espada sube y se desvanece en chispas rojas que flotan hacia arriba"
  ],
  "params": {
   "size": "tamaño de la espada",
   "cracks": "cantidad de grietas",
   "debris": "escombros",
   "sparks": "chispas"
  }
 },
 "rift-slash": {
  "desc": "Un solo tajo de rift: una grieta de luz azul-blanca que cruza al objetivo y deja unas esquirlas de cristal que saltan y se dispersan.",
  "timeline": [
   "presagio: una línea guía finísima parpadea donde va a caer el tajo, cada vez más rápido",
   "tajo: un corte se dibuja de punta a punta en 1–2 cuadros (ease-out-expo), lo más grueso y blanco durante los primeros 0.08 s y después se afina hasta ser una aguja",
   "rotura: 3 esquirlas triangulares de cristal espacial se abren a lo largo del corte (con un pequeño rebote) con bordes encendidos y flotan un momento; desde 0.34 s salen despedidas, giran, caen por gravedad y se encogen hasta desaparecer",
   "cierre: el corte se afina y se desvanece en 0.3 s, del centro salen chispas y el suelo se ilumina un instante",
   "vacío (esperando el próximo ataque básico)"
  ],
  "layers": [
   "corte: núcleo blanco de 1 px con halo azul, perfil de aguja (grueso en el centro y fino en las puntas), 3.3 de largo por defecto y unos 31 grados de inclinación",
   "destello: una estrella de cuatro puntas acompaña el frente del corte mientras se dibuja, y desde el centro salen 4 chispas frenadas por resistencia",
   "cristal espacial: 3 triángulos de cristal azul oscuro con bordes encendidos a lo largo del corte, que se abren, flotan con un leve vaivén y salen despedidos desde 0.34 s girando y cayendo por gravedad",
   "luz del suelo: el corte ilumina el piso al aparecer y se apaga en 0.25 s"
  ],
  "params": {
   "length": "largo del tajo",
   "shards": "esquirlas de cristal",
   "shatter": "distancia de dispersión"
  }
 },
 "blade-tornado": {
  "desc": "Un tornado azul de viento y filos que avanza como proyectil: el embudo gira sobre sí mismo mientras arcos de hoja brillantes lo orbitan y un remolino de viento barre el suelo.",
  "timeline": [
   "arranque: un anillo de viento destella en el piso, el embudo se despliega de abajo hacia arriba (con un pequeño rebote) y empieza a girar, levantando polvo en la base",
   "avance: el embudo gira a toda velocidad mientras recorre todo el trayecto (−2 → +2) meciéndose un poco; bandas de viento en media luna suben en espiral por el embudo, 3 arcos de hoja en media luna lo orbitan a distintas alturas, las chispas son arrastradas hacia arriba y el polvo queda atrás",
   "disipación: al llegar al final las hojas salen despedidas por la tangente, el embudo se ensancha, se aclara y se desvanece hacia arriba, un anillo de viento estalla en el piso y el polvo y las chispas se dispersan"
  ],
  "layers": [
   "embudo: torbellino cónico (radio base 0.32, parte superior 0.98, alto 2.55, la punta se inclina un poco hacia atrás); 6 bandas de viento en media luna suben en espiral por el cono, afinadas en las puntas, más brillantes en el borde y más oscuras del lado lejano",
   "arcos de hoja: 3 arcos de tajo en media luna (el radio sigue al embudo + 0.3, unos 130° de largo, 0.15 de grosor, borde blanco incandescente) que orbitan el embudo a toda velocidad a distintas alturas, cada uno con una estrella de cuatro puntas en la punta delantera",
   "núcleo: 3 líneas helicoidales finas que giran al revés y un brillo azul a lo largo del eje le dan profundidad al embudo",
   "piso y polvo: un sello de remolino de viento de dos brazos que viaja con el tornado, un anillo de viento en la base, anillos que se expanden al arrancar y al disiparse, y nubes de polvo que quedan por el camino; 14 chispas suben en espiral"
  ],
  "params": {
   "dist": "distancia de vuelo",
   "blades": "arcos de hoja",
   "bands": "bandas de viento",
   "spin": "velocidad de giro"
  }
 },
 "last-breath": {
  "desc": "La definitiva del espadachín: ráfagas de tajos que cruzan al enemigo desde todos lados mientras un remolino lo sostiene en el aire, y un corte vertical gigante que estalla al caer.",
  "timeline": [
   "entrada: una estela horizontal se lanza desde la izquierda y dibuja un tajo rift ascendente que levanta al objetivo; a la vez empieza a formarse un remolino a su alrededor",
   "ráfaga: 8 estelas van y vienen a toda velocidad cruzando al objetivo (a distintas alturas e inclinaciones); cada vez que una lo cruza, destella un tajo rift que queda un instante; el remolino gira cada vez más rápido y lo sostiene en el aire mientras chispas y polvo suben en espiral",
   "concentración: el remolino se cierra y se aviva, y todos los tajos dan un último destello",
   "remate: un tajo vertical enorme cae desde lo alto y atraviesa al objetivo; al tocar el suelo: destello blanco incandescente + estrella de 12 rayos, tres anillos de choque en el piso (blanco-azul, polvo, azul) y un anillo en el aire, polvo rodando, 12 esquirlas de cristal espacial y 18 chispas salen despedidas",
   "cierre: los tajos se apagan, las esquirlas giran y caen por gravedad y el polvo se asienta"
  ],
  "layers": [
   "tajos: los mismos tajos en aguja de Tajos que Rajan el Vacío (núcleo blanco de 1 px con halo azul) que quedan un instante y se afinan hasta desaparecer",
   "estelas: bandas de luz horizontales que van y vienen (cabeza brillante, cola tenue, núcleo blanco fino y dos líneas paralelas) con una pequeña estrella de cuatro puntas en la punta",
   "remolino: 4 bandas de viento en media luna que suben en espiral alrededor del objetivo (radio base 0.34, parte superior 0.76, alto 2.25; se cierra a ~0.5 y acelera antes del remate), anillo en la base, un halo punteado, brillo en el eje y chispas y polvo en espiral ascendente",
   "remate: un tajo vertical gigante de 3.6 (cae a los 2.12 s) seguido de un destello, una estrella de 12 rayos, tres anillos de choque en el piso con un anillo en el aire, polvo, esquirlas de cristal espacial y chispas"
  ],
  "params": {
   "cuts": "tajos de la ráfaga",
   "shards": "esquirlas de cristal",
   "sparks": "chispas"
  }
 },
 "roll-aura": {
  "desc": "Aura para la ruleta de razas: un sello arcano violeta que gira sobre el panel mientras sale \"GIRANDO…\", con un barrido de luz, destellos y chispas que suben. Bucle perfecto de 1.6 s.",
  "timeline": [
   "bucle: centrado en la tarjeta ganadora, un anillo exterior de 8 trazos y otro intermedio de 12 giran en sentidos opuestos mientras un anillo fino interior y una estrella de 8 puntas giran despacio; dos bandas de brillo diagonales cruzan todo el panel una vez cada 1.6 s; 16 destellos de cuatro puntas y 10 motas que suben parpadean encima, y el borde interno del panel brilla suave"
  ],
  "layers": [
   "marco del panel: capa UI de 760×210 superpuesta al panel Ruleta del juego (centro 380,93 sobre la tarjeta ganadora); solo se dibuja luz, el resto es transparente",
   "sello: centrado en la tarjeta ganadora, anillo de radio 84 con 8 trazos y 8 nodos en rombo, anillo de radio 67 con 12 trazos, anillo fino de radio 46, 16 marcas y estrella de 8 puntas, todo girando en períodos enteros de simetría (vuelve a su sitio cada 1.6 s)",
   "luz: halo violeta suave detrás del sello (dos respiraciones por bucle), un borde interno violeta tenue en el panel y dos barridos diagonales de brillo (uno cada 1.6 s)",
   "partículas: 16 destellos de cuatro puntas que parpadean en períodos de 1 o 2 bucles en puntos dispersos, y 10 motas de uno a dos píxeles que suben meciéndose"
  ],
  "params": {
   "size": "tamaño del sello",
   "spin": "velocidad de giro",
   "glow": "brillo"
  }
 },
 "roll-reveal": {
  "desc": "Estallido para la revelación de la ruleta de razas: un golpe de luz alrededor de la tarjeta ganadora en el color de la rareza sorteada (común, rara, épica, legendaria o secreta). Legendaria y Secreta suman una segunda ola.",
  "timeline": [
   "destello: un flash blanco incandescente sobre la tarjeta ganadora (primeros 0.15 s) mientras su contorno redondeado sale disparado hacia afuera y se apaga",
   "rayos: 16 cuñas de luz alternando largas y cortas crecen desde alrededor de la tarjeta (ease-out-expo), girando lento mientras se afinan y desaparecen",
   "anillos: dos anillos de choque circulares salen del borde de la tarjeta uno tras otro, afinándose y desvaneciéndose",
   "destellos: 18 estrellas de cuatro puntas aparecen alrededor de la tarjeta y por todo el panel mientras 34 confetis de 2–3 píxeles salen despedidos hacia afuera, frenados por resistencia y tironeados un poco hacia abajo",
   "(solo Legendaria y Secreta) segunda ola: 20 rayos más finos girando al revés, un anillo de 28 trazos y 6 destellos extra; la cola de confeti se alarga hasta ~1.15 s"
  ],
  "layers": [
   "una sola tarjeta de luz 2D (760×210, centro 380,93 sobre la tarjeta ganadora); todos los elementos usan la misma rampa de rareza, los valores más altos van hacia el blanco",
   "núcleo y contorno: flash circular en el centro (radio ~72 px, se apaga en 0.16 s) y un contorno redondeado del tamaño de la tarjeta ganadora (144×102) que se expande hasta ~3x",
   "rayos y anillos: 16 cuñas de luz (largas/cortas) más dos anillos de choque; Legendaria y Secreta agregan una segunda ola de 20 cuñas más finas y un anillo de 28 trazos",
   "destellos y confeti: 18 estrellas de cuatro puntas más 34 cuadraditos de confeti (brillantes y apagados alternados) lanzados desde el borde de la tarjeta"
  ],
  "params": {
   "rarity": "rareza (1 común, 2 rara, 3 épica, 4 legendaria, 5 secreta)",
   "power": "brillo"
  }
 },
 "bone-shatter": {
  "desc": "Muerte de esqueleto: el cuerpo se deshace en una nube de polvo de hueso mientras el cráneo y los huesos saltan, rebotan en el suelo, quedan tirados un instante y se deshacen en polvo; un alma violeta se eleva y se va.",
  "timeline": [
   "desmoronamiento: un destello color hueso con centelleo, un anillo de choque y una nube de polvo de hueso estallan mientras el cráneo y los huesos salen disparados hacia arriba y hacia afuera desde la altura del cuerpo",
   "rebote: los huesos giran y caen por gravedad, rebotan una vez en el suelo y quedan tumbados; en cada caída se levanta un pequeño nubarrón de polvo",
   "alma: un jirón violeta serpentea hacia arriba desde encima de los huesos con una cola corta y se apaga alrededor de 1.45 s",
   "deshacerse: los huesos y el cráneo dispersos se desvanecen con tramado mientras se hunden un poco, el polvo se asienta y el suelo queda limpio"
  ],
  "layers": [
   "huesos: 14 huesos sólidos por defecto (dos bolas redondas en cada extremo más un eje, con luz y sombra) que vuelan en parábolas hacia arriba y afuera, giran, caen por gravedad, rebotan una vez y quedan planos",
   "cráneo: un cráneo más grande (bóveda, mandíbula y dos cuencas oscuras) que vuela más alto y más lejos, gira, cae y rebota",
   "estallido: destello color hueso con centelleo, un anillo de choque color hueso, 7 nubes de polvo de hueso que ruedan hacia afuera, 5 nubarrones pequeños al caer y una docena de astillas de hueso",
   "alma: un jirón violeta con una cola de 3 puntos que sube serpenteando, con la punta centelleando"
  ],
  "params": {
   "bones": "cantidad de huesos",
   "size": "tamaño de los huesos",
   "soul": "jirón de alma"
  }
 },
 "enemy-death": {
  "desc": "Muerte de enemigo genérica: el cuerpo desaparece en una nube de humo claro que se enrolla hacia arriba mientras un pequeño espíritu azul se eleva y se despide con un centelleo. Sirve para cualquier enemigo.",
  "timeline": [
   "pop: un destello gris blanco con centelleo, un anillo de choque en los pies y 5 nubes claras que salen a la altura del cuerpo",
   "humo: 7 nubes crecen y se enrollan hacia arriba desde la altura del cuerpo (rápido y después lento), meciéndose antes de desvanecerse",
   "espíritu: un orbe azul claro sube despacio desde el cuerpo por un camino ondulante con una cola de 3 puntos; arriba centellea como una estrellita de cuatro puntas y se apaga",
   "polvo: 8 motas grises salen disparadas y caen por gravedad mientras un anillo fino de polvo y un charco de luz fría se apagan en el suelo"
  ],
  "layers": [
   "humo: 5 nubes que ruedan hacia afuera (radio 0.2 a 0.38) y 7 que se enrollan hacia arriba (radio 0.16 a 0.4, subiendo hasta 1.7–2.1), gris blanco claro y semitransparentes con tramado",
   "orbe espiritual: un orbe azul claro (halo de 0.16 más un punto brillante de 2 px) que sube de 0.85 a 2.85 por un camino ondulante con cola de 3 puntos y termina en un centelleo de cuatro puntas",
   "estallido: un destello gris blanco con centelleo, un anillo de choque en los pies, 8 motas grises, más un anillo fino de polvo y luz fría en el suelo"
  ],
  "params": {
   "smoke": "nubes de humo",
   "spirit": "orbe espiritual",
   "dust": "motas de polvo"
  }
 },
 "dungeon-portal": {
  "desc": "Un portal violeta que se abre desde una grieta de luz hasta volverse un óvalo con un vórtice giratorio dentro de un marco brillante; atrae chispas hacia adentro y se cierra de nuevo en un destello.",
  "timeline": [
   "grieta: un punto de luz violeta en el objetivo se estira hacia arriba y hacia abajo hasta formar una grieta vertical de luz, como un ojo cerrado",
   "apertura: la grieta se abre hacia los costados hasta volverse un portal ovalado (con un pequeño rebote) mientras se forma un marco brillante y aparece un remolino violeta adentro",
   "portal abierto: dos brazos del remolino giran adentro, el marco brilla con runas que parpadean, 14 chispas son atraídas en espiral desde afuera, arcos finos crepitan sobre la membrana y el sello del suelo gira y brilla",
   "cierre: el portal se angosta hasta volver a ser una grieta de luz, el marco y el remolino son absorbidos, la grieta destella y desaparece"
  ],
  "layers": [
   "membrana: un vórtice ovalado vertical (radio 0.9 × 1.32, centrado a altura 1.42) con tres brazos que se enroscan hacia adentro, borde más claro y centro más oscuro",
   "marco: un marco ovalado brillante de 0.085 de grosor (más claro en ambos bordes) con un halo tenue por fuera y 9 marcas rúnicas que parpadean a lo largo de él",
   "chispas y arcos: 14 chispas entran en espiral desde afuera hacia el centro (más rápido cuanto más cerca), 3 son blanco azuladas; de vez en cuando saltan arcos finos sobre la membrana",
   "suelo: un sello circular violeta (anillo exterior, anillo discontinuo que gira al revés, 12 marcas, anillo central) con un charco de luz violeta"
  ],
  "params": {
   "width": "ancho del portal",
   "runes": "cantidad de chispas",
   "arcs": "arcos de luz"
  }
 },
 "level-up": {
  "desc": "Subida de nivel: una columna dorada de luz rodea al personaje, anillos de luz suben por ella, un sello dorado gira en el suelo y chispas doradas ascienden.",
  "timeline": [
   "erupción: el sello dorado bajo el personaje destella, un anillo de choque sale disparado y una columna dorada de luz sube recta desde el suelo rodeando al personaje (rápido y después lento), con núcleo blanco incandescente y paredes del tubo encendidas",
   "ascenso: 4 anillos de luz suben uno tras otro desde los pies (ensanchándose un poco), chispas y estrellitas doradas no paran de subir desde el suelo y la columna pulsa",
   "desvanecimiento: la columna se afina y se disuelve hacia arriba, el sello y la luz dorada del suelo se apagan"
  ],
  "layers": [
   "columna: un cilindro dorado translúcido (radio 0.82 por defecto, 4.5 de alto, con la punta fundiéndose suavemente) con núcleo blanco incandescente, líneas luminosas en las paredes del tubo y vetas verticales de luz",
   "anillos: un anillo de choque que sale disparado en los pies más 4 anillos que suben desde los pies (hasta altura 2.2–2.9, más finos y tenues al subir)",
   "chispas y destellos: unas 24 chispas doradas suben en espiral desde el sello, 1 de cada 5 es una estrella de cuatro puntas; además 5 destellos pequeños suben y titilan alrededor de la columna",
   "suelo: un sello dorado (anillo exterior, anillo discontinuo que gira al revés, 16 marcas, anillo central), el anillo que se expande en los pies y un charco de luz dorada"
  ],
  "params": {
   "height": "altura de la columna",
   "radius": "radio de la columna",
   "motes": "cantidad de chispas"
  }
 },
 "impact-slash": {
  "desc": "Cuadro de impacto para un golpe final: una ráfaga de fotogramas de cómic en tinta y papel (un tajo diagonal gigante, líneas de foco, estrella y detonación invertida) que estalla en un destello ámbar y se disuelve en puntos.",
  "timeline": [
   "cuadros de impacto: un cuadro entero de tinta, después un tajo diagonal blanco de papel rasga la pantalla (bordes dentados, dos líneas finas que lo acompañan), se invierte a tajo de tinta sobre papel con una estrella, tajo de papel con líneas de foco y estrella grande sobre tinta, se invierte otra vez, estrella gigante con puntos de semitono, una detonación invertida (núcleo y haces de tinta sobre papel) y por último un núcleo de papel con haces sobre tinta",
   "color: sobre fondo transparente el tajo vuelve a encenderse en ámbar, un anillo se expande, las estrellas centellean y 26 chispas salen despedidas, todo disolviéndose en puntos de semitono"
  ],
  "layers": [
   "tinta y papel: toda la pantalla es binaria (tinta #0f0b16, papel #f5efe0) y se invierte cada 1–2 cuadros; los puntos de semitono y los bordes rasgados salen de ruido procedural",
   "tajo: un trazo diagonal grueso de abajo-izquierda a arriba-derecha (más grueso en el centro, afinado en las puntas, bordes dentados) más dos líneas finas paralelas",
   "estrellas y líneas de foco: estrellas cóncavas de cuatro puntas (sqrt(|x|)+sqrt(|y|)<1) que crecen en el centro hasta 108 px, con 90 líneas radiales de foco que se sortean en cada cuadro",
   "detonación y color: núcleo y 12 haces; la fase de color usa la rampa ámbar (núcleo casi blanco) y se disuelve con puntos Bayer"
  ],
  "params": {
   "slash": "ancho del tajo",
   "lines": "densidad de líneas de foco",
   "sparks": "chispas"
  }
 },
 "impact-burst": {
  "desc": "Cuadro de impacto para un golpe final: líneas de foco que convergen, una estrella de explosión en tinta y papel que crece y una detonación invertida, que estalla en un destello rojo-naranja y se disuelve en puntos.",
  "timeline": [
   "cuadros de impacto: líneas de foco de tinta que convergen sobre el punto central en papel, invertido a líneas de papel sobre tinta, una estrella de explosión (16 puntas, radio hasta 132) con líneas de foco sobre negro, la misma estrella invertida y más grande, un núcleo blanco con 14 haces sobre tinta y por último la detonación invertida (núcleo y haces de tinta sobre papel)",
   "color: sobre fondo transparente una estrella rojo-naranja de 16 puntas estalla con núcleo blanco, un anillo que se expande, 26 chispas y 4 destellos, todo disolviéndose en puntos de semitono"
  ],
  "layers": [
   "tinta y papel: toda la pantalla es binaria (tinta #0f0b16, papel #f5efe0) y se invierte en cada cuadro; la estrella de explosión modula su radio con |cos(8θ)| (16 puntas)",
   "líneas de foco: 90 líneas radiales que se sortean en cada cuadro y convergen hacia el centro",
   "detonación y color: núcleo y 14 haces; la fase de color usa la rampa rojo-naranja, el núcleo blanco se encoge primero y todo se disuelve con puntos Bayer"
  ],
  "params": {
   "spikes": "puntas de la estrella",
   "beams": "haces",
   "sparks": "chispas"
  }
 },
 "impact-cross": {
  "desc": "Cuadro de impacto para un golpe final: una X gigante en tinta y papel con líneas de foco y detonación invertida que estalla en un destello azul astral y se disuelve en puntos.",
  "timeline": [
   "cuadros de impacto: un cuadro entero de tinta, después una X de papel hecha de dos tajos rasgados que se cruzan en el centro, invertida, X de papel con líneas de foco y una estrella sobre tinta, invertida con estrella más grande y puntos de semitono, X más gruesa con estrella grande sobre tinta, una detonación invertida de 8 haces sobre papel y un núcleo de papel con 8 haces sobre tinta",
   "color: sobre fondo transparente la X vuelve a encenderse en azul astral con núcleo blanco, un anillo que se expande, destellos y 26 chispas, todo disolviéndose en puntos de semitono"
  ],
  "layers": [
   "tinta y papel: toda la pantalla es binaria (tinta #0f0b16, papel #f5efe0) y se invierte en cada cuadro",
   "tajo cruzado: dos trazos rasgados a unos ±35° que se cruzan en el centro en X, más gruesos en el medio y afinados en las puntas, cada uno con dos líneas finas paralelas",
   "estrellas, líneas de foco y semitono: estrellas cóncavas de cuatro puntas que crecen de 52 a 98 px, 90 líneas radiales de foco y puntos de semitono en las esquinas",
   "detonación y color: núcleo y 8 haces a lo largo de los ejes de la X; la fase de color usa la rampa azul astral y se disuelve con puntos Bayer"
  ],
  "params": {
   "slash": "ancho de los tajos",
   "lines": "densidad de líneas de foco",
   "sparks": "chispas"
  }
 },
 "impact-verdict": {
  "desc": "Cuadro de impacto para un golpe final: la silueta de una espada gigante cae desde arriba en tinta y papel y, al impactar, estalla en una columna de luz dorada con anillo y chispas.",
  "timeline": [
   "cuadros de impacto: una espada gigante de papel (punta hacia abajo) cae desde arriba sobre tinta con estrías verticales de velocidad y líneas de foco, se invierte a espada de tinta sobre papel, se clava en la zona baja sobre tinta con una estrella de impacto cóncava y líneas de foco, se invierte con una estrella más grande, espada de papel con núcleo y 14 haces sobre tinta y por último la detonación invertida",
   "color: sobre fondo transparente una columna de luz dorada sube desde el impacto, un anillo se expande, la espada queda como imagen residual dorada, 26 chispas salen hacia arriba y caen, los destellos parpadean y todo se disuelve en puntos de semitono"
  ],
  "layers": [
   "silueta de espada gigante: hoja de 132 de largo, guarda de 92 de ancho, empuñadura de 38 y pomo redondo de radio 10 (unos 202 px de alto), silueta binaria",
   "caída: la punta está en y=44 en el cuadro 0, en y=124 en el 1 y se clava en y=196 (punto de impacto) en el 2, con estrías verticales de velocidad a los costados",
   "estrella de impacto y líneas de foco: estrella cóncava de 4 puntas en el impacto (86 a 108 px), 90 líneas de foco que salen del impacto y puntos de semitono en las esquinas",
   "color: columna de luz (30 de ancho, sube 250 px), anillo elíptico en el piso, imagen residual de la espada (borde más brillante) y chispas que salen hacia arriba y caen por gravedad"
  ],
  "params": {
   "slash": "ancho de la columna de luz",
   "lines": "densidad de líneas de foco",
   "sparks": "chispas"
  }
 },
 "impact-eclipse": {
  "desc": "Cuadro de impacto para un golpe final: un sol negro con corona dentada crece en tinta y papel y estalla en una corona violeta con brasas y destellos.",
  "timeline": [
   "cuadros de impacto: un sol negro de tinta (radio 44) sobre papel con líneas de foco y semitono en las esquinas, invertido a un sol de papel con corona (radio 58, 24 rayos dentados) sobre tinta, de vuelta a sol de tinta que crece a 82 con semitono, invertido otra vez a 104, sol de papel a 116 con 12 haces hacia afuera y la detonación invertida a 124",
   "color: sobre fondo transparente un anillo de corona violeta se expande con rayos dentados, un destello blanco incandescente en el centro, 20 brasas se alejan despacio y 4 destellos parpadean, todo disolviéndose en puntos de semitono"
  ],
  "layers": [
   "sol negro y corona: el radio del disco pasa por 44, 58, 82, 104, 116 y 124; la corona se arma con |cos(6θ)|⁴ (12 rayos largos) más |sin(6θ)|⁶ (12 rayos cortos)",
   "líneas de foco y semitono: 90 líneas radiales de foco en los primeros cuadros; los puntos de semitono de las esquinas crecen con el sol",
   "detonación y color: 12 haces hacia afuera; la fase de color usa la rampa violeta, el anillo de corona (radio 104→274) crece con 16 rayos dentados y las brasas se alejan con resistencia"
  ],
  "params": {
   "corona": "largo de la corona",
   "lines": "densidad de líneas de foco",
   "embers": "brasas"
  }
 },
 "giant-black-hole": {
  "desc": "Un agujero negro colosal que se come la escena: su lente gravitacional retuerce todo el mapa alrededor, un disco de acreción enorme gira y se traga escombros hasta que colapsa en un estallido.",
  "timeline": [
   "presagio: en el aire aparece un puntito negro y unas líneas de luz se aceleran hacia él",
   "formación: el núcleo negro se abre de golpe (con rebote), el enorme disco de acreción sale después; todo el mapa (baldosas, pilares, escombros) se curva en un remolino bajo la lente gravitacional mientras por el centro asoma un campo de estrellas",
   "sostenido: el disco gira rápido y pulsa, tres brazos espirales brillantes se enroscan hacia adentro y la lente retuerce la escena en un remolino que tiembla; las rocas arrancadas del suelo espiralan hacia el agujero cada vez más rápido; en cada bocado (1.3, 2.1, 2.9 y 3.7 s) toda la lente da un trago, el disco destella y un anillo sale disparado desde el borde",
   "colapso: el disco y el núcleo se hinchan un poco y después se encogen hasta un punto (ease-in-back) girando cada vez más rápido mientras la distorsión se desenrolla",
   "final: un destello blanco incandescente con una gran estrella, lo más brillante en los primeros cuadros, y un anillo fino que sale disparado, se afina y desaparece"
  ],
  "layers": [
   "lente gravitacional de cuadro completo: una lente de 5.9 de radio centrada en el agujero (llega a las esquinas del cuadro); cada píxel muestrea θ − θE²/θ más un giro que crece hacia el centro y dobla todo el mapa en un remolino; las zonas vacías dentro del radio 3.05 se vuelven espacio violeta oscuro con estrellas, más oscuro hacia el núcleo",
   "horizonte de sucesos: una esfera negra de 0.95 de radio rodeada por un anillo de fotones blanco, con arcos luminosos arriba y abajo (el disco doblado por la lente) que giran con el disco",
   "disco de acreción: anillo horizontal de 1.25 a 2.85 con muchas bandas ruidosas girando hacia adentro, blanco incandescente por dentro y violeta azulado por fuera, más brillante del lado que mira a la cámara; más tres brazos espirales logarítmicos brillantes y el anillo fino que sale en cada bocado",
   "chispas: 36 puntos de luz cayendo en espiral, el radio se encoge como u³ (más rápido cuanto más cerca) y se estiran en trazos cortos en la segunda mitad",
   "escombros: 10 rocas (una de cada tres es un pedrusco grande) arrancadas del suelo a radio 2.6–4, saltan, suben en espiral acelerando y encogiéndose hasta ser tragadas; el suelo brilla naranja debajo"
  ],
  "params": {
   "holeSize": "tamaño del agujero",
   "lens": "intensidad de la distorsión",
   "spin": "giro del disco",
   "debris": "cantidad de rocas",
   "motes": "chispas en caída"
  }
 }
};
