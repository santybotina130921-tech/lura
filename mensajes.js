/* DESBLOQUEAR_TODO = true -> todo abierto (vista previa) | false -> cada casilla se abre en su fecha (1 al 24 dic 2026) */
var DESBLOQUEAR_TODO = false;

var CAT = {
  musica: { c: "#7d5cf0", l: "🎧 Música del día" },
  ti:     { c: "#e0518f", l: "💜 Para ti" },
  animo:  { c: "#f0a020", l: "🌟 Ánimo" },
  reto:   { c: "#19a99a", l: "✅ Reto del día" },
  snoopy: { c: "#e0483d", l: "🐶 Con Snoopy" }
};

/* Imagen de cada día (carpeta img/). Si un día no está aquí, busca img/dia-N.jpg */
var IMG = { 1: "snoopy-carino.jpg", 2: "snoopy-piloto.jpg", 7: "snoopy-woodstock.jpg", 10: "snoopy-baile.jpg", 16: "snoopy-piloto.jpg", 24: "snoopy-carino.jpg",
  3: "seven.jpg", 4: "woodstock.jpg", 11: "woodstock.jpg", 14: "snoopy-luna.jpg", 19: "snoopy-luna.jpg", 22: "3d.jpg", 23: "snoopy-regalo.jpg" };

var W = [
  "Deseo concedido: hoy todo sale un poquito mejor. ✨",
  "Eres más valiente de lo que crees. 💜",
  "Lo bueno viene en camino, sin afán. 🌙",
  "Hoy mereces algo rico y un buen descanso. 🍫",
  "Tu energía ilumina más de lo que imaginas. ⭐",
  "Cree en tus sueños: ya vas en camino. 🚀",
  "Hay gente que se alegra de que existas. 💫",
  "Todo lo que has aprendido este año te hizo más fuerte. 💪",
  "Que hoy te llegue una noticia que te haga sonreír. 😊",
  "No te compares: tu ritmo también te lleva lejos. 🌱",
  "Mereces cosas lindas, y vienen en camino. 🎁",
  "Que tu música favorita suene justo cuando la necesites. 🎧",
  "Eres suficiente tal como eres, hoy y siempre. 💜",
  "Un paso pequeño hoy ya es avanzar. 👣",
  "Que esta noche el cielo esté bonito y duermas tranquila. 🌌",
  "Tu risa es de las mejores cosas que puede tener un día. 😂",
  "Ojalá todo lo que sueñas te encuentre pronto. 🌠"
];

/* [categoría, emoji, título, mensaje] */
var D = [
 ["ti","💌","Bienvenida","Lau, este calendario es para ti. Cada día hay algo escondido para recordarte lo valiosa que eres. Empecemos con calma, a tu ritmo. 🎄"],
 ["snoopy","🐶","Soñar en grande","Snoopy aparece en la tira Peanuts desde 1950 y nunca deja de soñar en grande: un día es escritor, otro es piloto. Tú también puedes ser quien quieras ser."],
 ["musica","🎧","Hoy suena “Seven”","Ponla fuerte, haz lo tuyo y deja que la música te acomode el día."],
 ["animo","💪","Más fuerte de lo que crees","Has pasado días difíciles y aquí sigues. Esa fuerza tuya es real, aunque nadie la haya visto."],
 ["ti","✨","Eres única","Tienes una forma de ser que se nota y se recuerda. Nunca la cambies para encajar en ningún lado."],
 ["animo","🍫","Mereces descansar","Date ese antojo dulce sin culpa. Descansar también es avanzar."],
 ["snoopy","🍕","Filosofía Snoopy","Snoopy dice que la felicidad es un cachorro calentito... y una buena comida. Hoy date gusto con algo rico."],
 ["ti","🎂","Día 8","Hoy es día 8, como tu cumpleaños, el 8 de agosto. Ese día el mundo ganó a alguien muy especial."],
 ["musica","🎵","“Standing Next to You”","Para los días de energía. Hoy baila como si nadie te estuviera viendo."],
 ["snoopy","🕺","Baila como Snoopy","Snoopy baila cuando está feliz, sin importar quién lo mire. La felicidad no necesita permiso."],
 ["animo","🌟","Tus sueños","No son demasiado grandes: son del tamaño justo para ti. Sigue acercándote con paciencia."],
 ["reto","☕","Respira","Respira hondo tres veces y suelta los hombros. Estás haciendo un buen trabajo, incluso cuando se siente pesado."],
 ["ti","🤍","Tu alegría","Es bonito ver cómo disfrutas lo que te gusta con tanta ilusión. Esa alegría tuya se contagia."],
 ["musica","🌙","“Still With You”","Para la vibra tranquila de la noche y bajarle un cambio al ritmo del día. Déjala sonar y descansa."],
 ["ti","😊","Tu sonrisa","Vale más de lo que piensas. Y si hoy no tienes ganas de sonreír, no pasa nada: igual eres valiosa."],
 ["snoopy","🧣","Lo que abriga","Diciembre se siente distinto en cada lugar, pero lo que abriga es lo mismo: buena música, buena compañía y un chocolate caliente."],
 ["reto","🎲","Pregunta rápida","Si pudieras teletransportarte hoy a cualquier concierto o lugar del mundo, ¿a dónde irías? (Si quieres me cuentas)."],
 ["ti","💜","Lo que te gusta","Lo que te gusta habla bien de ti: eres de las personas que se emocionan con cosas bonitas, y eso es un regalo."],
 ["reto","🎨","Hazlo a tu manera","Hoy dibuja, escribe o canta algo solo para ti. No tiene que ser perfecto, tiene que ser tuyo."],
 ["animo","🍪","Pausa merecida","Galletas, cobija y descanso. Parar un rato no es perder el tiempo."],
 ["ti","🌌","Tu lugar","Mira el cielo un ratico esta noche. Eres parte de algo muy grande y tienes tu lugar en él."],
 ["musica","🎶","“3D”","Para repetir en la tarde. Que la música siga siendo tu refugio cuando lo necesites."],
 ["ti","🎁","Casi Navidad","Mañana es Nochebuena. Cierra este año recordando todo lo que hiciste bien: fue mucho."],
 ["ti","🎄","Feliz Navidad, Laura","Gracias por abrir cada casilla. Que el próximo año te traiga cosas lindas y que fluya lo que tenga que fluir. 🐶"]
];
