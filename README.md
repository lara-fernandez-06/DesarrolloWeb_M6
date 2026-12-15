# DesarrolloWeb_M6

Misión M6 · Final Boss — Web Development I.

## Cómo probarlo

Ejecuta npm dev y podrás ver la landing page de este proyecto: Una app para poder llevar recuento de tus sesiones de estudio mediante la técnica pomodoro, que consiste en alternar sesiones de estudio con sesiones de descanso controladas. En este caso, las sesiones son de 25 minutos alternadas con descansos cortos de 5 minutos, y algún descanso largo de 15. En la página de inicio se pueden ver varias cosas: el tiempo has estudiado esta semana y la racha de días de estudio, que se reinicia si no tienes datos de estudio en un día. Luego tenemos la página de asignaturas, donde puedes ver cúanto has estudiado de cada una, el progreso de esta semana, pues tienes un objetivo de tiempo de estudio por asignatura, y si eliges una en concreto en la barra de navegación lateral, te enseñará el historial de sesiones de estudio. En caso de que alguna de estas sea incorrecta, hay un botón de borrado. Por último tenemos el temporizador, que controla los tiempos de los que he hablado antes. Además, tienes un pequeño menú drop down para que eligas la asignatura correcta, y un botón para reiniciar la sesión, por si hiciera falta.

## Uso de IA

En este proyecto hice una mezcla de las dos opciones: utilicé IA agéntica (con Claude) para hacer el primer prototipo de la página, y después trabajé con el bot conversacional normal para adaptarla a lo que yo quería.
Por ello realmente solo supervisé al principio. Utilicé el agente que tenía un compañero, el cual tenía un rol que era "el constructor", al que le pasaba la información de cómo quería la página web. Generé este documento (con ayuda de Claude) con la información de mi web, y aprobé las cuestiones que planteó el agente. Tras eso, devolvió la base sobre la que trabajé en el resto del proyecto con Claude conversacional que todos conocemos. 

Esta tarea consistió en simplificar y recortar la base que tenía, pues esta era muy compleja y extensa, y quería tener algo que pueda entender y explicar. Mencionaré ejemplos de esto en la autopsia.
Adaptamos la página al temario de clase, y rehicimos los tests para que fuesen algo que, por una parte, me sirviese a mí para comprobar que todo iba bien, y por otra, que pudiese explicar.

Según se acercaba el final del proyecto, también utilicé la IA para ayudarme a corregir fallos y repasar conceptos del temario.

Ejemplos:
"vamos a adaptarnos al tema, y minimizar las pruebas"
"si fueses a explicarle a un agente este proyecto para que lo haga, como lo harías"
"ese principio es ts?"

## Autopsia
Originalmente, había una pestaña de calendario que te enseñaba de forma clara cuando y cuánto habías estudiado: podrías filtrarlo por asignatura, y la intensidad del color de la casilla del día variaba según la cantidad de minutos. Aunque me parece una muy buena idea para la app, y me gustaría retomarla en el futuro, ahora prefiero priorizar mi aprendizaje.