/*
 * Italy Shock! - Contenido del juego
 * -----------------------------------
 * Las escenas 1, 2 y 3 vienen del documento "DISEÑO VIDEOJUEGO.pdf".
 * Las escenas 4, 5 y 6 son expansiones con el mismo formato.
 *
 * Cada pregunta tiene:
 *   context   : situación que se le presenta al jugador
 *   speaker   : (opcional) quién habla
 *   line      : (opcional) frase en italiano que dice el personaje
 *   lineTr    : (opcional) traducción de la frase
 *   media     : (opcional) video de YouTube { type, id, start, hint }
 *   options   : [{ text, tr }]  tr = traducción/aclaración (opcional)
 *   correct   : índice de la opción correcta (antes de mezclar)
 *   feedback  : explicación cultural (Italia)
 *   colombia  : cómo sería la situación en Colombia (contraste)
 */

const INTRO_TEXT =
  "¡Benvenuto in Italia! A continuación vivirás un día completo lleno de choques culturales: " +
  "expresiones, refranes, gestos y muletillas que en Italia significan algo muy distinto a lo que " +
  "un colombiano se imagina. Solo tienes 3 vidas para sobrevivir o serás expulsado de Italia. " +
  "¡Buena suerte!";

const SCENES = [
  /* ------------------------------------------------------------------ */
  {
    id: 1,
    title: "Il bar",
    subtitle: "8:00 a. m. · Antes de clase",
    icon: "☕",
    intro:
      "Son las 8 de la mañana y debes entrar a clase en 5 minutos, pero te encuentras con un amigo en la puerta de la universidad.",
    questions: [
      {
        context: "Tu amigo te saluda y te hace una propuesta. ¿Qué le respondes?",
        speaker: "Amigo",
        line: "Ciao! Andiamo al bar prima di lezione?",
        lineTr: "¡Hola! ¿Vamos al bar antes de clase?",
        options: [
          { text: "Ma sei pazzo? Una birra alle 8 di mattina?!", tr: "¿Estás loco? ¡¿Una cerveza a las 8 de la mañana?!" },
          { text: "Dai, andiamo!", tr: "¡Dale, vamos!" },
          { text: "No grazie, passo.", tr: "No gracias, paso." }
        ],
        correct: 1,
        feedback:
          "Tu amigo no te está invitando a un bar de tragos: en Italia el «bar» es la cafetería (es un falso amigo del español). " +
          "Responder con lo de la cerveza lo dejaría confundido. Además, rechazar una invitación a un café sin una razón válida " +
          "puede interpretarse como falta de interés en estar o hablar con la otra persona.",
        colombia:
          "En Colombia «vamos al bar» suena a rumba y trago. Para el café diríamos «¿vamos por un tinto?» o «¿nos tomamos un tintico?», " +
          "y decir «no, gracias» no suele ofender a nadie."
      },
      {
        context: "Ya llegaron a la cafetería. ¿Qué haces?",
        options: [
          { text: "Pido un café, me lo tomo de un sorbo y me voy con mi amigo." },
          { text: "Me siento en una mesa a esperar que un mesero me atienda y me traiga la cuenta al terminar." },
          { text: "Me acerco a la caja, pido el café y me siento con mi amigo a tomarlo." }
        ],
        correct: 0,
        feedback:
          "En Italia no es normal ver gente sentada en las cafeterías tomando café y charlando; si te sientas, pueden cobrarte un precio extra " +
          "(el famoso «servizio al tavolo»). Lo común es pedir un espresso en la barra y tomarlo como si fuera un shot. Además, los meseros no " +
          "suelen llevar la cuenta a la mesa: la gente va directamente a la caja a pagar.",
        colombia:
          "En Colombia el café es la excusa para ponerse al día: «¿nos tomamos un tinto y me cuentas?». Uno se sienta, la charla puede durar " +
          "una hora y el mesero trae la cuenta a la mesa cuando uno dice «¿me regala la cuentica, por favor?»."
      },
      {
        context: "En la barra le dices al barista: «Un caffè, per favore». ¿Qué te van a servir?",
        options: [
          { text: "Un espresso: una tacita pequeña de café muy concentrado." },
          { text: "Un café americano grande para llevar." },
          { text: "Un café con leche en taza grande." }
        ],
        correct: 0,
        feedback:
          "En Italia «un caffè» es, por defecto, un espresso. Si quieres algo más largo debes pedir un «caffè americano» o un «caffè lungo», " +
          "y si quieres leche, un «caffè macchiato» o un «cappuccino». ¡Y ojo! «Tinto» en italiano significa «teñido», así que pedir un tinto no funciona.",
        colombia:
          "En Colombia pedimos «un tinto» (café negro, a veces en pocillo) o «un perico» (café con un poquito de leche). " +
          "Si en una panadería pides «un café», muchas veces te traen café con leche."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 2,
    title: "L'esame",
    subtitle: "8:05 a. m. · En la universidad",
    icon: "📚",
    intro:
      "Gracias a que seguiste las costumbres italianas llegas a tiempo a tu salón de clase, justo antes de tu examen oral.",
    questions: [
      {
        context: "Antes de entrar, tu amigo te dice algo y debes reaccionar:",
        speaker: "Amigo",
        line: "Siamo arrivati in tempo! In bocca al lupo per l'esame!",
        lineTr: "¡Llegamos a tiempo! ¡En la boca del lobo para el examen!",
        options: [
          { text: "«Crepi il lupo! Andiamo.»", tr: "¡Que muera el lobo! Vamos." },
          { text: "«Ma quale lupo?! Siamo in classe!»", tr: "¡¿Pero cuál lobo?! ¡Estamos en clase!" },
          { text: "Entrar al salón silbando despreocupado." }
        ],
        correct: 0,
        feedback:
          "«In bocca al lupo» (en la boca del lobo) es la forma italiana de desear buena suerte, y se responde con «Crepi il lupo!» " +
          "(¡que muera el lobo!) o con la variante moderna «Viva il lupo!» / «Fortunato il lupo!» para no desearle la muerte al animal. " +
          "Preguntar «¿cuál lobo?» muestra que tradujiste literalmente. Y silbar en un espacio cerrado se considera de mala suerte: se asocia con perder dinero.",
        colombia:
          "En Colombia diríamos «¡Éxitos!», «¡Mucha suerte!» o «¡Rómpala!», y uno responde «¡Gracias, igualmente!». " +
          "Lo de silbar bajo techo no tiene ese agüero; aquí el agüero es más bien barrer los pies de alguien («no se casa»)."
      },
      {
        context: "Entra el profesor al salón y pasa justo a tu lado. ¿Cómo lo saludas?",
        options: [
          { text: "«Ciao prof! Come va?»", tr: "¡Hola profe! ¿Cómo va?" },
          { text: "«Buongiorno, professore.»", tr: "Buenos días, profesor." },
          { text: "«Ehi! Tutto bene?»", tr: "¡Ey! ¿Todo bien?" }
        ],
        correct: 1,
        feedback:
          "En Italia, con profesores y personas mayores se usa el trato formal («Lei») y el título: «professore», «professoressa», «dottore». " +
          "«Ciao» se reserva para amigos y familia; usarlo con un profesor suena irrespetuoso, sobre todo el día del examen.",
        colombia:
          "En Colombia decirle «profe» es cariñoso y totalmente normal («¡Buenos días, profe!»). Además, muchos colombianos tratan de «usted» " +
          "incluso a los amigos, así que el contraste está más en el «ciao» que en la formalidad."
      },
      {
        context:
          "El examen empieza y tú eres el primero en pasar. Al escuchar la pregunta quedas en blanco y miras disimuladamente a tu amigo para que te sople la respuesta. Él solo hace este gesto. ¿Qué significa?",
        media: {
          type: "youtube",
          id: "_8hAOxsTpVY",
          start: 123,
          hint: "Mira el gesto en el minuto 2:03 del video."
        },
        options: [
          { text: "«Sei uno stupido!»", tr: "¡Eres un estúpido!" },
          { text: "«Sei intelligente!»", tr: "¡Eres inteligente!" },
          { text: "«La risposta è davanti ai tuoi occhi!»", tr: "¡La respuesta está frente a tus ojos!" }
        ],
        correct: 1,
        feedback:
          "Tu amigo sabe que tú sabes la respuesta y te dice que eres inteligente. Pensar que te llama estúpido es malinterpretar la seña y te " +
          "desmotivaría en pleno examen (el gesto para «estúpido» es golpearse la cabeza con el puño cerrado). Pensar que la respuesta está frente " +
          "a tus ojos te confundiría y terminarías respondiendo otra cosa.",
        colombia:
          "Los colombianos también hablamos mucho con el cuerpo, pero con otros gestos: señalar con la boca («la trompita») para indicar dónde está algo, " +
          "o golpearse el codo con la mano para decir que alguien es «codo» (tacaño)."
      },
      {
        context:
          "Tu amigo te motivó y te acordaste de la respuesta, así que empiezas a hablar frente al profesor. ¿Cómo empiezas tu respuesta?",
        options: [
          { text: "«Beh, guarda…»", tr: "Bueno, mira…" },
          { text: "«Mi faccia pensare…»", tr: "Déjeme pensar… (formal)" },
          { text: "«Fammi pensare…»", tr: "Déjame pensar… (informal)" }
        ],
        correct: 1,
        feedback:
          "«Mi faccia pensare…» (déjeme pensar…) es una muletilla muy común en exposiciones y exámenes porque usa el trato formal. " +
          "«Beh, guarda…» (bueno, mira…) y «Fammi pensare…» (déjame pensar…) también sirven para ganar tiempo, pero son informales: perfectas con amigos, no con el profesor.",
        colombia:
          "Un colombiano en un examen arrancaría con «Bueno, profe, digamos que…», «O sea…» o «¿Cómo le dijera?». " +
          "Son muletillas que en Colombia se aceptan casi en cualquier contexto."
      },
      {
        context: "Sales del examen y tu amigo te pregunta cómo te fue. No te fue ni bien ni mal. ¿Qué respondes?",
        speaker: "Amigo",
        line: "Allora? Com'è andato?",
        lineTr: "¿Y entonces? ¿Cómo te fue?",
        options: [
          { text: "«Insomma…»", tr: "Más o menos…" },
          { text: "«Magari!»", tr: "¡Ojalá!" },
          { text: "«Mannaggia, benissimo!»", tr: "¡Rayos, buenísimo!" }
        ],
        correct: 0,
        feedback:
          "«Insomma» literalmente es «en suma», pero dicho solo y alargado («insommaaa…») significa «más o menos, regular». " +
          "«Magari» significa «¡ojalá!» y no responde la pregunta. «Mannaggia» es una queja (¡rayos!, ¡caramba!), así que no combina con «benissimo».",
        colombia:
          "En Colombia diríamos «Ahí, más o menos», «Regular, ahí vamos» o el clásico «Pues… ahí». Y para «¡ojalá!» también decimos «¡Ojalá!» o «¡Dios quiera!»."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 3,
    title: "Il regalo",
    subtitle: "1:00 p. m. · Después de clase",
    icon: "💐",
    intro:
      "Luego de clase te enteras de que la persona que te gusta está de cumpleaños, pero te cuenta que está enferma. Quieres llevarle un detalle.",
    questions: [
      {
        context: "¿Qué le comprarías?",
        options: [
          { text: "Una planta en maceta." },
          { text: "Un perfume." },
          { text: "Unas flores." }
        ],
        correct: 2,
        feedback:
          "Regalar una planta con raíces a una persona enferma puede interpretarse como desearle que siga enferma para siempre: " +
          "las raíces simbolizan quedar atado a la enfermedad. Regalar perfume a alguien que te gusta simboliza que el amor se esfuma. " +
          "Las flores son la mejor opción, pero procura que sean una docena o un número impar: un número par suele asociarse con funerales " +
          "(y evita los crisantemos, que son flores de cementerio).",
        colombia:
          "En Colombia una matica, un perfume o unas flores son regalos perfectos para cualquier ocasión, y nadie cuenta cuántas flores hay en el ramo. " +
          "Eso sí, aquí también hay agüeros: regalar zapatos a la pareja «hace que se vaya caminando»."
      },
      {
        context: "Llegas a su casa y la puerta está abierta. Antes de entrar, ¿qué dices?",
        options: [
          { text: "«Permesso?»", tr: "¿Con permiso? / ¿Se puede?" },
          { text: "«Eccomi! Sono arrivato!»", tr: "¡Aquí estoy! ¡Llegué!" },
          { text: "Entras directamente sin decir nada para darle una sorpresa." }
        ],
        correct: 0,
        feedback:
          "En Italia, al entrar a la casa de otra persona se pregunta «Permesso?» (¿con permiso?), y el anfitrión responde «Avanti!» o «Prego, accomodati!» " +
          "(adelante, ponte cómodo). Entrar sin pedir permiso se considera de mala educación.",
        colombia:
          "¡Aquí nos parecemos! En Colombia uno dice «¿Se puede?» o «Con permiso», y el anfitrión contesta con el clásico «¡Siga, siga, que está en su casa!»."
      },
      {
        context: "Le entregas las flores. Sonríe y te dice:",
        speaker: "La persona que te gusta",
        line: "Che pensiero carino! Sei un tesoro!",
        lineTr: "¡Qué detalle tan lindo! ¡Eres un tesoro!",
        options: [
          { text: "Te está diciendo que eres muy lindo/a y detallista." },
          { text: "Te está diciendo que el regalo seguro fue muy caro." },
          { text: "Te está preguntando si eres rico/a." }
        ],
        correct: 0,
        feedback:
          "«Sei un tesoro» es una expresión cariñosa para decir que alguien es un amor, una persona muy especial. " +
          "No tiene nada que ver con el dinero. «Che pensiero carino» significa literalmente «qué pensamiento tan lindo», es decir, «qué detalle».",
        colombia:
          "En Colombia diríamos «¡Ay, qué detallista! ¡Eres un amor!» o «¡Qué divino/a!». Y si el detalle es muy bueno, «¡Uy, qué chimba de detalle!» (muy informal)."
      },
      {
        context: "Te invita a ponerte cómodo/a. ¿Dónde dejas tu gorra?",
        options: [
          { text: "En la mesita de noche." },
          { text: "En la cama." },
          { text: "En el suelo." }
        ],
        correct: 0,
        feedback:
          "Si pones la gorra en el suelo puede verse como desordenado y como una falta de respeto. " +
          "Si la pones encima de la cama puede asociarse con desear la muerte a alguien, por una antigua costumbre de los marineros. " +
          "Lo correcto es dejarla en la mesita.",
        colombia:
          "En Colombia nadie se fija mucho dónde pones la gorra (aunque más de una mamá te diría «¡quítese la gorra bajo techo, mijo!»). " +
          "Los agüeros colombianos van por otro lado: abrir un paraguas dentro de la casa o poner el bolso en el piso «porque se va la plata»."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 4,
    title: "A tavola",
    subtitle: "8:00 p. m. · Cena con la familia",
    icon: "🍝",
    intro:
      "¡Le encantó tu detalle! Tanto, que te invita a cenar con su familia. La nonna (abuela) cocinó toda la tarde. ¡No la decepciones!",
    questions: [
      {
        context: "Todos se sientan a la mesa y el papá dice:",
        speaker: "Papá",
        line: "Buon appetito a tutti!",
        lineTr: "¡Buen provecho a todos!",
        options: [
          { text: "«Altrettanto!»", tr: "¡Igualmente!" },
          { text: "«Salute!»", tr: "¡Salud!" },
          { text: "«Grazie, ho una fame da lupi!» y empiezas a comer antes que todos.", tr: "¡Gracias, tengo un hambre de lobo!" }
        ],
        correct: 0,
        feedback:
          "A «Buon appetito» se responde «Altrettanto!» o «Grazie, altrettanto!» (gracias, igualmente). " +
          "«Salute!» se dice cuando alguien estornuda o al brindar. Y empezar a comer antes de que todos estén servidos, especialmente antes que la nonna, es de mala educación.",
        colombia:
          "En Colombia decimos «¡Buen provecho!» y respondemos «¡Gracias, igualmente!». Además, los colombianos dicen «buen provecho» " +
          "al pasar al lado de alguien que está comiendo, y al terminar se dice «¡Gracias, estaba muy rico!»."
      },
      {
        context: "La nonna sirve spaghetti alle vongole (con almejas). Ella te pregunta si quieres algo más. ¿Qué respondes?",
        speaker: "Nonna",
        line: "Vuoi qualcosa, tesoro?",
        lineTr: "¿Quieres algo, cariño?",
        options: [
          { text: "«Mi passa il parmigiano, per favore?»", tr: "¿Me pasa el parmesano, por favor?" },
          { text: "«Avete del ketchup?»", tr: "¿Tienen salsa de tomate?" },
          { text: "«Niente, è perfetto così!»", tr: "¡Nada, está perfecto así!" }
        ],
        correct: 2,
        feedback:
          "En Italia, ponerle queso a una pasta con pescado o mariscos es casi un sacrilegio: el queso tapa el sabor del mar. " +
          "Y pedir ketchup para la pasta es la forma más rápida de ofender a una nonna. Lo mejor es elogiar la comida tal como está.",
        colombia:
          "En Colombia todo se acompaña: ají, salsa de tomate, salsa rosada, suero costeño o una arepita al lado. Pedir «¿me pasas el ají?» es lo más normal del mundo."
      },
      {
        context: "Terminaste la pasta y queda salsa en el plato. La nonna te guiña el ojo y te dice:",
        speaker: "Nonna",
        line: "Dai, fai la scarpetta!",
        lineTr: "¡Anda, haz el zapatito!",
        options: [
          { text: "Que te pongas los zapatos porque ya es hora de irte." },
          { text: "Que limpies la salsa del plato con un pedazo de pan." },
          { text: "Que le ayudes a preparar el postre." }
        ],
        correct: 1,
        feedback:
          "«Fare la scarpetta» (hacer el zapatito) es pasar un pedazo de pan por el plato para recoger la salsa. " +
          "En un restaurante elegante no es bien visto, pero en casa y con la nonna es el mayor cumplido que le puedes hacer a su comida.",
        colombia:
          "En Colombia diríamos «rebañar el plato» o «limpiar el plato con el pan (o con la arepa)». Y la abuela colombiana dice «¡Coma, mijo, que está muy flaco!», igualito a la nonna."
      },
      {
        context: "Después de la cena el papá te ofrece algo de tomar. ¿Qué pides?",
        options: [
          { text: "«Un cappuccino, grazie.»" },
          { text: "«Un caffè, grazie.»" },
          { text: "«Un caffè con tanto latte e zucchero.»", tr: "Un café con mucha leche y azúcar." }
        ],
        correct: 1,
        feedback:
          "Para los italianos, el cappuccino y los cafés con mucha leche son para el desayuno; pedirlos después de almorzar o cenar es un error típico de turista " +
          "(dicen que la leche «cae pesada» después de comer). Después de la comida lo correcto es un espresso, que «ayuda a la digestión».",
        colombia:
          "En Colombia un tinto o un café con leche se toman a cualquier hora: con el desayuno, a media tarde con pandebono o antes de dormir. Nadie te mirará raro."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 5,
    title: "I proverbi della nonna",
    subtitle: "10:00 p. m. · Sobremesa",
    icon: "👵",
    intro:
      "En la sobremesa la nonna empieza a soltar refranes italianos. Para ganártela, demuestra que entiendes cada uno eligiendo su equivalente colombiano.",
    questions: [
      {
        context: "Su nieto dice que mañana se levantará tarde. La nonna responde:",
        speaker: "Nonna",
        line: "Chi dorme non piglia pesci!",
        lineTr: "Literal: «Quien duerme no atrapa peces».",
        options: [
          { text: "«Camarón que se duerme se lo lleva la corriente.»" },
          { text: "«Más vale pájaro en mano que cien volando.»" },
          { text: "«No hay mal que por bien no venga.»" }
        ],
        correct: 0,
        feedback:
          "«Chi dorme non piglia pesci» quiere decir que si eres perezoso o te descuidas, pierdes las oportunidades.",
        colombia:
          "El equivalente colombiano es «Camarón que se duerme se lo lleva la corriente», o también «Al que madruga, Dios le ayuda». ¡Hasta el animal es acuático en los dos!"
      },
      {
        context: "El papá promete que este año sí va a arreglar el jardín. La nonna se ríe y dice:",
        speaker: "Nonna",
        line: "Tra il dire e il fare c'è di mezzo il mare.",
        lineTr: "Literal: «Entre el decir y el hacer está de por medio el mar».",
        options: [
          { text: "«A caballo regalado no se le mira el colmillo.»" },
          { text: "«Del dicho al hecho hay mucho trecho.»" },
          { text: "«Dime con quién andas y te diré quién eres.»" }
        ],
        correct: 1,
        feedback:
          "Significa que es fácil prometer algo, pero cumplirlo es otra historia. En italiano rima «dire», «fare» y «mare».",
        colombia:
          "En Colombia decimos «Del dicho al hecho hay mucho trecho». También lo diríamos con humor: «Sí, claro, y yo soy la reina de Inglaterra»."
      },
      {
        context: "Tú cuentas que siempre andas a las carreras. La nonna te aconseja:",
        speaker: "Nonna",
        line: "Chi va piano va sano e va lontano.",
        lineTr: "Literal: «Quien va despacio va sano y llega lejos».",
        options: [
          { text: "«El que no corre, vuela.»" },
          { text: "«Al que no quiere caldo, se le dan dos tazas.»" },
          { text: "«Despacio, que voy de afán.»" }
        ],
        correct: 2,
        feedback:
          "El refrán dice que hacer las cosas con calma y cuidado da mejores resultados que hacerlas a la carrera.",
        colombia:
          "El equivalente colombiano es «Despacio, que voy de afán» (o «Vísteme despacio que tengo prisa»). ¡Cuidado! «El que no corre, vuela» significa justo lo contrario: hay que ser rápido y avispado."
      },
      {
        context: "La tarta de postre se quemó un poquito. La nonna, que nunca falla, suspira:",
        speaker: "Nonna",
        line: "Eh… non tutte le ciambelle riescono col buco.",
        lineTr: "Literal: «No todas las rosquillas salen con el hueco».",
        options: [
          { text: "«Cría cuervos y te sacarán los ojos.»" },
          { text: "«Al mejor mico se le cae el zapote.»" },
          { text: "«Camarón que se duerme se lo lleva la corriente.»" }
        ],
        correct: 1,
        feedback:
          "Significa que no todo sale siempre como uno espera, ni siquiera a los expertos.",
        colombia:
          "En Colombia decimos «Al mejor mico se le cae el zapote» o «Al mejor cazador se le va la liebre». ¡Cambiamos la rosquilla por un mico y una fruta!"
      },
      {
        context: "Le preguntas a la nonna si su hijo la visita seguido. Ella responde con ironía:",
        speaker: "Nonna",
        line: "Viene a trovarmi ogni morte di papa!",
        lineTr: "Literal: «Viene a visitarme cada muerte de papa».",
        options: [
          { text: "«Cuando las ranas críen pelo.»" },
          { text: "«A cada rato, todos los días.»" },
          { text: "«Cada muerte de obispo.»" }
        ],
        correct: 2,
        feedback:
          "«Ogni morte di papa» significa que algo pasa muy rara vez, porque un papa muere pocas veces.",
        colombia:
          "En Colombia bajamos de rango al pobre difunto y decimos «Cada muerte de obispo». Ojo: «Cuando las ranas críen pelo» significa «nunca», que no es lo mismo que «muy rara vez»."
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 6,
    title: "La notte in città",
    subtitle: "11:00 p. m. · De vuelta a casa y la fiesta",
    icon: "🛵",
    intro:
      "Después de la cena tus amigos te escriben: hay una fiesta en el centro. Te vas a la estación… y empiezan los problemas.",
    questions: [
      {
        context: "Llegas a la estación y ves un cartel enorme. Un señor te dice:",
        speaker: "Señor en la estación",
        line: "Oggi c'è sciopero, ragazzo. Niente treni.",
        lineTr: "Hoy hay «sciopero», muchacho. No hay trenes.",
        options: [
          { text: "Que hoy los trenes son gratis." },
          { text: "Que hay huelga de transporte." },
          { text: "Que los trenes vienen muy llenos." }
        ],
        correct: 1,
        feedback:
          "«Sciopero» significa huelga. En Italia las huelgas de transporte son frecuentes y suelen anunciarse con anticipación, " +
          "así que los italianos revisan si hay «sciopero» antes de salir.",
        colombia:
          "En Colombia diríamos que hay «paro» (paro de transportadores, paro nacional). La frase típica sería: «¡Uy no, hay paro! Toca caminar o pedir un carro»."
      },
      {
        context: "Te toca esperar un bus nocturno por una hora. Tu amigo, aburrido, exclama:",
        speaker: "Amigo",
        line: "Che palle!",
        lineTr: "Literal: «¡Qué pelotas!».",
        options: [
          { text: "Está diciendo que qué fastidio, qué aburrimiento." },
          { text: "Está proponiendo jugar fútbol mientras esperan." },
          { text: "Está diciendo que la fiesta va a estar buenísima." }
        ],
        correct: 0,
        feedback:
          "«Che palle!» es una expresión informal (un poco vulgar) para decir «¡qué fastidio!», «¡qué aburrimiento!». " +
          "No tiene nada que ver con balones. Una versión más suave es «Che noia!» (¡qué aburrido!).",
        colombia:
          "En Colombia diríamos «¡Qué jartera!», «¡Qué pereza!» o «¡Qué mamera!» (este último muy informal)."
      },
      {
        context:
          "Un desconocido se te cuela en la fila del bus. Tu amigo junta todas las yemas de los dedos de una mano apuntando hacia arriba (la «mano a borsa») y la mueve de arriba abajo mirando al señor. ¿Qué le está diciendo?",
        options: [
          { text: "«¡Esto está delicioso!»" },
          { text: "«¿Pero qué quieres? ¿Qué estás haciendo?»" },
          { text: "«Espera un momentico, ya vuelvo.»" }
        ],
        correct: 1,
        feedback:
          "La «mano a borsa» (mano en forma de bolsa) es quizá el gesto italiano más famoso. Equivale a «Ma che vuoi?» o «Ma che dici?»: " +
          "¿pero qué quieres?, ¿qué estás diciendo? Se usa cuando algo no tiene sentido o te molesta. El gesto de «delicioso» es besarse las yemas de los dedos.",
        colombia:
          "Este gesto no significa nada especial en Colombia. Un colombiano diría «¿Cómo así?», «¿Qué le pasa, pues?» o «¡Hágale a la fila!», y quizás lo señalaría con la trompita."
      },
      {
        context: "Por fin llegas a la fiesta. Alguien te pregunta dónde está Marco, el anfitrión. No tienes ni idea. ¿Qué respondes?",
        speaker: "Invitada",
        line: "Scusa, sai dov'è Marco?",
        lineTr: "Disculpa, ¿sabes dónde está Marco?",
        options: [
          { text: "«Magari!»", tr: "¡Ojalá!" },
          { text: "«Boh!» (encogiendo los hombros)", tr: "¡Ni idea!" },
          { text: "«Mannaggia!»", tr: "¡Rayos!" }
        ],
        correct: 1,
        feedback:
          "«Boh» es la muletilla italiana por excelencia para decir «no sé», casi siempre acompañada de un encogimiento de hombros. " +
          "«Magari» significa «ojalá» y «Mannaggia» es una queja tipo «¡rayos!».",
        colombia:
          "En Colombia diríamos «Ni idea», «Ni papa» o «¿Yo qué voy a saber?». Y si es un costeño, quizás «¡Ajá, y yo qué sé!»."
      },
      {
        context: "Tu amigo te presenta a su hermana en la fiesta, en un ambiente informal entre amigos. ¿Cómo la saludas?",
        options: [
          { text: "Con un solo beso en la mejilla." },
          { text: "Con dos besos, uno en cada mejilla." },
          { text: "Con un abrazo fuerte y largo." }
        ],
        correct: 1,
        feedback:
          "En Italia, entre amigos y en ambientes informales, se saluda con dos besos (uno en cada mejilla), tanto entre mujeres como entre hombres y mujeres, " +
          "y a menudo también entre hombres que son amigos. En contextos formales o de trabajo se da la mano. Un abrazo largo a alguien que acabas de conocer es demasiado.",
        colombia:
          "En Colombia se da un solo beso en la mejilla (entre mujeres o entre hombre y mujer), y entre hombres se da la mano o un abrazo con palmadita. " +
          "¡Más de un colombiano ha quedado en el aire esperando el segundo beso!"
      },
      {
        context: "Al final de la noche tu amigo te confiesa que también le gusta alguien del grupo y termina diciendo:",
        speaker: "Amigo",
        line: "Però acqua in bocca, eh!",
        lineTr: "Literal: «Pero agua en la boca, ¿eh?».",
        options: [
          { text: "Que tiene sed y quiere agua." },
          { text: "Que no le cuentes a nadie." },
          { text: "Que te calles y sigas comiendo." }
        ],
        correct: 1,
        feedback:
          "«Acqua in bocca» significa «no se lo digas a nadie», «guarda el secreto». La imagen es tener la boca llena de agua: si la abres, se derrama.",
        colombia:
          "En Colombia diríamos «¡Punto en boca!», «Esto queda entre nos» o «De esto, ni mu». ¡Y ojalá no seas de los que «no se aguantan el chisme»!"
      }
    ]
  }
];

/* Glosario de contraste Italia ↔ Colombia (se muestra en el menú y al final) */
const GLOSSARY = [
  { cat: "Expresiones", it: "In bocca al lupo! → Crepi il lupo!", lit: "En la boca del lobo → ¡Que muera el lobo!", co: "¡Éxitos! / ¡Rómpala! → ¡Gracias!" },
  { cat: "Expresiones", it: "Andiamo al bar?", lit: "¿Vamos al bar?", co: "¿Vamos por un tinto?" },
  { cat: "Expresiones", it: "Un caffè", lit: "Un café (espresso)", co: "Un tinto / un perico" },
  { cat: "Expresiones", it: "Che palle! / Che noia!", lit: "¡Qué pelotas! / ¡Qué aburrimiento!", co: "¡Qué jartera! / ¡Qué pereza!" },
  { cat: "Expresiones", it: "Che figata!", lit: "¡Qué cosa tan buena!", co: "¡Qué bacano! / ¡Qué chévere!" },
  { cat: "Expresiones", it: "Acqua in bocca!", lit: "Agua en la boca", co: "¡Punto en boca! / Esto queda entre nos" },
  { cat: "Expresiones", it: "Sei un tesoro!", lit: "¡Eres un tesoro!", co: "¡Eres un amor! / ¡Qué detallista!" },
  { cat: "Expresiones", it: "Fare la scarpetta", lit: "Hacer el zapatito", co: "Rebañar el plato (con pan o arepa)" },
  { cat: "Expresiones", it: "Sciopero", lit: "Huelga", co: "Paro" },
  { cat: "Expresiones", it: "Buon appetito! → Altrettanto!", lit: "¡Buen apetito! → ¡Igualmente!", co: "¡Buen provecho! → ¡Gracias, igualmente!" },
  { cat: "Expresiones", it: "Permesso? → Avanti! Accomodati!", lit: "¿Permiso? → ¡Adelante! ¡Acomódate!", co: "¿Se puede? → ¡Siga, siga, que está en su casa!" },
  { cat: "Refranes", it: "Chi dorme non piglia pesci", lit: "Quien duerme no atrapa peces", co: "Camarón que se duerme se lo lleva la corriente" },
  { cat: "Refranes", it: "Tra il dire e il fare c'è di mezzo il mare", lit: "Entre el decir y el hacer está el mar", co: "Del dicho al hecho hay mucho trecho" },
  { cat: "Refranes", it: "Chi va piano va sano e va lontano", lit: "Quien va despacio va sano y llega lejos", co: "Despacio, que voy de afán" },
  { cat: "Refranes", it: "Non tutte le ciambelle riescono col buco", lit: "No todas las rosquillas salen con hueco", co: "Al mejor mico se le cae el zapote" },
  { cat: "Refranes", it: "Ogni morte di papa", lit: "Cada muerte de papa", co: "Cada muerte de obispo" },
  { cat: "Muletillas", it: "Boh", lit: "(no sé)", co: "Ni idea / Ni papa" },
  { cat: "Muletillas", it: "Magari!", lit: "¡Ojalá!", co: "¡Ojalá! / ¡Dios quiera!" },
  { cat: "Muletillas", it: "Insomma…", lit: "En suma… (más o menos)", co: "Ahí, más o menos / Pues… ahí" },
  { cat: "Muletillas", it: "Mannaggia!", lit: "¡Rayos! / ¡Caramba!", co: "¡Uy, no! / ¡Qué embarrada!" },
  { cat: "Muletillas", it: "Allora…", lit: "Entonces…", co: "Bueno… / Entonces qué, pues" },
  { cat: "Muletillas", it: "Beh, guarda… / Fammi pensare… / Mi faccia pensare…", lit: "Bueno, mira… / Déjame pensar… / Déjeme pensar…", co: "O sea… / ¿Cómo le dijera? / Digamos que…" },
  { cat: "Gestos", it: "Mano a borsa", lit: "Mano en bolsa: «Ma che vuoi?»", co: "¿Cómo así? / ¿Qué le pasa, pues?" },
  { cat: "Gestos", it: "Dos besos al saludar", lit: "Uno en cada mejilla", co: "Un solo beso en la mejilla" },
  { cat: "Costumbres", it: "Café en la barra, de un sorbo", lit: "Pagar en la caja", co: "Tinto sentado, charlando, cuenta a la mesa" },
  { cat: "Costumbres", it: "Cappuccino solo en el desayuno", lit: "Espresso después de comer", co: "Tinto o café con leche a cualquier hora" },
  { cat: "Costumbres", it: "Nada de queso en pasta con mariscos", lit: "¡Ni ketchup en la pasta!", co: "Ají, salsa rosada o suero con todo" },
  { cat: "Agüeros", it: "No silbar bajo techo, no gorra en la cama, flores en número impar, no plantas a enfermos", lit: "Mala suerte, muerte o enfermedad", co: "No abrir paraguas en la casa, no poner el bolso en el piso, no barrer los pies" }
];

/* Títulos según el porcentaje de aciertos */
const RANKS = [
  { min: 0.9, title: "Italiano vero 🇮🇹", text: "¡Pareces nacido en Roma! La nonna ya te considera de la familia." },
  { min: 0.7, title: "Mezzo italiano", text: "Te defiendes muy bien. Un par de cafés más y nadie notará que eres colombiano." },
  { min: 0.5, title: "Erasmus en proceso", text: "Vas por buen camino, pero todavía se te sale el «¿vamos por un tinto?»." },
  { min: 0, title: "Turista despistado", text: "Sobreviviste, pero de milagro. ¡Repasa el glosario antes del próximo viaje!" }
];
