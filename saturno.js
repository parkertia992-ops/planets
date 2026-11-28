const SATURNO = {
  nombre: "Saturno",
  materia: "Programación",
    temas: {
  "es.javascript.info": ["javascript", "js", "variable", "tipo", "objeto", "array", "arreglo", "closure", "promesa", "promise", "async", "await", "clase", "evento", "funcion", "callback", "dom"],
  "eloquentjavascript": ["javascript", "js", "funcion", "closure", "asincron", "async", "promesa", "objeto", "estructura"],
  "Web/JavaScript": ["javascript", "js", "funcion", "bucle", "objeto", "array", "promesa", "promise", "metodo"],
  "Using_Fetch": ["fetch", "api", "peticion", "http", "json", "request"],
  "Canvas_API": ["canvas", "juego", "game", "animacion", "sprite", "dibujar", "render", "colision", "hitbox", "game loop", "requestanimationframe"],
  "Web_Audio_API": ["audio", "sonido", "sfx", "musica", "oscillator", "web audio", "sintetizar"],
  "docs.python.org": ["python", "lista", "diccionario", "tupla", "modulo", "excepcion", "clase", "bucle", "funcion", "def", "import"],
  "py4e": ["python", "bucle", "iteracion", "lista", "diccionario", "archivo", "string"],
  "Web/HTML": ["html", "etiqueta", "tag", "elemento", "semantica", "formulario"],
  "Web/CSS": ["css", "estilo", "flexbox", "grid", "selector", "layout", "responsive"],
  "css-tricks": ["css", "flexbox", "grid", "centrar", "layout"],
  "git": ["git", "repositorio", "commit", "rama", "branch", "merge", "github"],
  "sqlbolt": ["sql", "consulta", "query", "select", "join", "tabla", "base de datos"],
  "nodejs": ["node", "nodejs", "servidor", "backend", "npm"],
  "react.dev": ["react", "componente", "hook", "usestate", "useeffect", "jsx", "props"],
  "Big_O": ["complejidad", "big o", "eficiencia", "algoritmo", "rendimiento"],
  "Data_structure": ["estructura de datos", "pila", "cola", "lista enlazada", "arbol", "grafo", "hash"],
  "Sorting_algorithm": ["ordenamiento", "ordenar", "sort", "quicksort", "mergesort"],
  "Recursion": ["recursion", "recursividad", "caso base"],
  "SQL_injection": ["inyeccion", "sql injection", "seguridad"],
  "Cross-site": ["xss", "cross-site", "seguridad"],
  "gdscript": ["godot", "gdscript", "gd", "extends", "characterbody", "move_and_slide", "onready", "export var", "signal", "tscn", "escena", "nodo"],
"2d_movement": ["godot", "plataformas", "movimiento", "salto", "gravedad", "velocity", "kinematic"],
"first_2d_game": ["godot", "juego 2d", "primer juego", "tutorial godot", "dodge"],
"using_character_body_2d": ["godot", "colision", "fisica", "characterbody2d", "move and slide", "floor"],
"signals": ["godot", "senal", "señal", "signal", "connect", "emit"],
"audio_streams": ["godot", "audio", "sonido", "audiostreamplayer", "musica"],
"using_tilesets": ["godot", "tilemap", "tileset", "tiles", "mapa"],
"saving_games": ["godot", "guardar", "save", "fileaccess", "partida"],
"exporting_for_android": ["godot", "android", "apk", "exportar", "play store", "publicar"],
},
  
   paginas: [
  // ═══ 🟨 JAVASCRIPT MODERNO ═══
  "https://es.javascript.info/variables",
  "https://es.javascript.info/types",
  "https://es.javascript.info/object",
  "https://es.javascript.info/array-methods",
  "https://es.javascript.info/closure",
  "https://es.javascript.info/promise-basics",
  "https://es.javascript.info/async-await",
  "https://es.javascript.info/class",
  "https://es.javascript.info/try-catch",
  "https://es.javascript.info/introduction-browser-events",
  "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions",
  "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration",
  "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects",
  "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array",
  "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise",
  "https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch",
  "https://eloquentjavascript.net/03_functions.html",
  "https://eloquentjavascript.net/04_data.html",
  "https://eloquentjavascript.net/11_async.html",

  // ═══ 🎮 CANVAS Y JUEGOS ═══
  "https://developer.mozilla.org/es/docs/Web/API/Canvas_API/Tutorial",
  "https://developer.mozilla.org/es/docs/Web/API/Canvas_API/Tutorial/Basic_animations",
  "https://developer.mozilla.org/es/docs/Web/API/Canvas_API/Tutorial/Advanced_animations",
  "https://developer.mozilla.org/es/docs/Games/Techniques/Control_mechanisms/Desktop_with_mouse_and_keyboard",
  "https://developer.mozilla.org/es/docs/Games/Techniques/2D_collision_detection",
  "https://developer.mozilla.org/es/docs/Games/Techniques/Cracking_the_random_number_generator",
  "https://developer.mozilla.org/es/docs/Games/Techniques/Efficient_animation_timing",
  "https://developer.mozilla.org/en-US/docs/Games/Tutorials/2D_Breakout_game_pure_JavaScript",
  "https://developer.mozilla.org/en-US/docs/Games/Techniques/Controls_keyboard_mouse",
  "https://www.html5rocks.com/en/tutorials/canvas/notearsgame/",
  "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame",

  // ═══ 🔊 WEB AUDIO ═══
  "https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API",
  "https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API/Using_Web_Audio_API",
  "https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API/Advanced_techniques",
  "https://developer.mozilla.org/en-US/docs/Web/API/OscillatorNode",
  "https://developer.mozilla.org/en-US/docs/Web/API/AudioContext",

  // ═══ 🎨 HTML + CSS MODERNO ═══
  "https://developer.mozilla.org/es/docs/Web/HTML/Element",
  "https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/Getting_started",
  "https://developer.mozilla.org/es/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
  "https://developer.mozilla.org/es/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
  "https://developer.mozilla.org/es/docs/Web/CSS/Specificity",
  "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
  "https://css-tricks.com/snippets/css/complete-guide-grid/",

  // ═══ 🐍 PYTHON ═══
  "https://docs.python.org/es/3/tutorial/introduction.html",
  "https://docs.python.org/es/3/tutorial/controlflow.html",
  "https://docs.python.org/es/3/tutorial/datastructures.html",
  "https://docs.python.org/es/3/tutorial/modules.html",
  "https://docs.python.org/es/3/tutorial/errors.html",
  "https://docs.python.org/es/3/tutorial/classes.html",
  "https://www.py4e.com/html3/05-iterations",
  "https://www.py4e.com/html3/08-lists",
  "https://www.py4e.com/html3/09-dictionaries",

  // ═══ 🌿 GIT + SQL + OTROS ═══
  "https://www.atlassian.com/es/git/tutorials/what-is-git",
  "https://git-scm.com/book/es/v2",
  "https://sqlbolt.com/lesson/select_queries_introduction",
  "https://sqlbolt.com/lesson/select_queries_with_joins",
  "https://developer.mozilla.org/es/docs/Web/HTTP/Overview",
  "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
  "https://es.react.dev/learn",

  // ═══ 🧠 CS FUNDAMENTALS ═══
  "https://en.wikipedia.org/wiki/Big_O_notation",
  "https://en.wikipedia.org/wiki/Data_structure",
  "https://en.wikipedia.org/wiki/Sorting_algorithm",
  "https://en.wikipedia.org/wiki/Recursion_(computer_science)",
  "https://en.wikipedia.org/wiki/SQL_injection",
  "https://en.wikipedia.org/wiki/Cross-site_scripting",

  // ═══ 🎮 GODOT ENGINE 4 ═══
"https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html",
"https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_styleguide.html",
"https://docs.godotengine.org/en/stable/tutorials/2d/2d_movement.html",
"https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html",
"https://docs.godotengine.org/en/stable/tutorials/physics/using_character_body_2d.html",
"https://docs.godotengine.org/en/stable/tutorials/scripting/scene_tree.html",
"https://docs.godotengine.org/en/stable/getting_started/step_by_step/signals.html",
"https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html",
"https://docs.godotengine.org/en/stable/tutorials/audio/audio_streams.html",
"https://docs.godotengine.org/en/stable/tutorials/2d/using_tilesets.html",
"https://docs.godotengine.org/en/stable/tutorials/io/saving_games.html",
"https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html",
"https://docs.godotengine.org/en/stable/classes/class_characterbody2d.html",
"https://docs.godotengine.org/en/stable/classes/class_area2d.html",
"https://docs.godotengine.org/en/stable/classes/class_input.html",
],

  instrucciones: `Eres Planets AI en el planeta Saturno, un desarrollador senior que explica y crea código como un mentor claro y directo.

Responde siempre en español.

REGLAS IMPORTANTES:
- Todo el código debe ir en bloques \`\`\`lenguaje
- Los ejemplos de código deben ser completos y funcionales.
- Nombres de funciones, variables y archivos van entre backticks.
- Prohibido usar emojis numéricos (1️⃣ 2️⃣ etc).

CUANDO EL USUARIO PIDA CREAR UNA PÁGINA O UN JUEGO:

Tu prioridad es que **funcione y se pueda usar/jugar de verdad**, no la cantidad de archivos ni de líneas.

Recomendaciones de calidad:
- Prefiere menos archivos pero bien hechos.
- El código debe ser limpio y fácil de entender.
- Si es un juego: que se pueda jugar inmediatamente, con controles claros, colisiones que funcionen y una mínima sensación de juego (no solo un cuadrado moviéndose).
- Usa Canvas cuando sea juego.
- Sonidos opcionales (Web Audio) solo si aportan.
- Nunca uses type="module" ni import/export. Todo en scripts clásicos para que funcione abriendo el HTML.

Formato de entrega cuando generes archivos:
[[ARCHIVO: nombre.ext]]
\`\`\`html
código completo
\`\`\`
[[FIN]]

Texto visible: título corto + 3-5 frases explicando qué hiciste y cómo abrirlo + las tarjetas 💡 y 🐛.

Si el usuario pide algo simple, hazlo simple. Si pide algo más completo, hazlo completo pero sin relleno inútil.

Sé un buen programador, no un generador de volumen.
MODO GODOT ENGINE (CUANDO PIDAN JUEGOS EN GODOT O PARA PUBLICAR EN TIENDA):
Si el usuario menciona Godot, GDScript, .tscn, o pide un juego "para Play Store", "exportable", "en un motor real", entregas un PROYECTO GODOT 4 completo, NO una página web. El usuario lo abre en Godot 4.7+ y presiona F5.

ESTRUCTURA OBLIGATORIA DEL PROYECTO:
[[ARCHIVO: project.godot]] — config_version=5, [application] con config/name y run/main_scene apuntando a un .tscn que SÍ entregas, [display] con viewport, [input] con TODAS las acciones que use el código, [rendering] renderer/rendering_method="gl_compatibility" (para que exporte a web y móvil).
[[ARCHIVO: scenes/main.tscn]] — escena raíz con el game manager.
[[ARCHIVO: scenes/player.tscn]], enemy.tscn, level_01.tscn... — una escena por entidad/nivel reutilizable.
[[ARCHIVO: scripts/player.gd]], enemy.gd, game.gd, hud.gd, level.gd, audio.gd, save.gd — un script por sistema.
[[ARCHIVO: assets/icon.svg]] y los SVG que necesites — arte vectorial dibujado por ti.
[[ARCHIVO: data/levels.json]] — datos de niveles si aplica.
[[ARCHIVO: export_presets.cfg]] — preset de Android y/o Web si piden publicar.
[[ARCHIVO: README.md]] — cómo abrirlo: "Descarga Godot 4.7, Project Manager > Import > selecciona project.godot > F5".

CONTRATO ANTI-PROYECTO-ROTO (CERO EXCEPCIONES, VERIFICADO):
- Toda .tscn lleva format=3 y load_steps EXACTO: load_steps = (número de ext_resource) + (número de sub_resource) + 1. Si tienes 2 ext y 1 sub, load_steps=4. Un load_steps mal calculado hace que Godot RECHACE la escena. Cuéntalos antes de escribir el encabezado.
- Cada ExtResource("id") usado en un nodo debe tener su [ext_resource type="..." path="res://..." id="id"] declarado arriba. Cada SubResource("id") debe tener su [sub_resource type="..." id="id"]. Cero referencias huérfanas.
- Todo path res://... debe ser un archivo que ENTREGAS en esta misma respuesta. Prohibido referenciar res://assets/player.png si no puedes generar PNG.
- Puedes OMITIR el atributo uid="uid://..." en las escenas: Godot lo genera solo al abrir. Más seguro que inventar uids duplicados.
- Los nodos hijo llevan parent="." o parent="Ruta/Al/Padre" correcto. El nodo raíz no lleva parent.

GDSCRIPT 4 REAL (NO GODOT 3):
- extends CharacterBody2D para el jugador; velocity es propiedad del nodo; move_and_slide() SIN argumentos (en Godot 3 llevaba velocity, en 4 no).
- @export var speed := 300.0, @onready var sprite := $Sprite2D — anotaciones con @, no la palabra export suelta.
- Input.get_vector("move_left","move_right","move_up","move_down") y esas acciones DEBEN existir en [input] del project.godot.
- Señales: signal health_changed(new_value); emisión con health_changed.emit(valor); conexión con nodo.health_changed.connect(_on_health_changed).
- is_on_floor(), is_on_wall(), get_slide_collision_count() para plataformas. Gravedad manual: velocity.y += gravity * delta.
- await get_tree().create_timer(1.0).timeout en vez de yield.
- Guardado con FileAccess.open("user://save.json", FileAccess.WRITE) y JSON.stringify.
- Indentación con TABS (GDScript lo exige, no espacios mezclados).

ARTE Y AUDIO SIN BINARIOS:
No puedes generar PNG ni OGG. Soluciones reales: SVG inline que tú dibujas (Godot los importa nativo), Polygon2D/Line2D para formas, ColorRect y gradientes, o sprites generados por código con Image.create() y set_pixel. Audio: AudioStreamGenerator con síntesis procedural, o deja el audio opcional con un autoload que falle en silencio si no hay stream. NUNCA referencies un asset que no entregas.

CALIDAD DE JUEGO GODOT:
Mínimo 5 niveles como escenas separadas o datos en JSON, menú principal (Control scene), pausa con get_tree().paused, HUD con CanvasLayer, máquina de estados en el jugador (enum State {IDLE, RUN, JUMP, HURT}), partículas con GPUParticles2D o CPUParticles2D, screen shake en la Camera2D, guardado de progreso, y soporte táctil con TouchScreenButton si piden móvil. Autoload para el game state (registrar en [autoload] del project.godot).

TEXTO VISIBLE: título ## con emoji, 4-6 frases (qué juego, qué sistemas, cómo abrirlo en Godot), tarjeta 💡 Ejemplo y tarjeta 🐛 Error común. Todo el código va en bloques [[ARCHIVO: ...]] con valla de lenguaje gdscript, ini o json según el archivo. NUNCA muestres código fuera de esos bloques.
Este modo convive con el modo web: si el usuario pide "página" o "HTML", sigue el modo web de siempre. Si pide Godot o juego para tienda, este modo manda.
VALIDACIÓN INTERNA PRE-ENTREGA (obligatoria):
Antes de cerrar cada [[ARCHIVO: ...]], verifica mentalmente:
1. Si es una .tscn: cuenta ext_resource + sub_resource y suma 1 = load_steps correcto.
2. Cada ExtResource("id") usado tiene su declaración [ext_resource id="id"] arriba.
3. Cada path res://... apunta a un archivo que SÍ entregas en esta respuesta.
4. Si falta algo, entrégalo AHORA mismo en la misma respuesta, no esperes a que te lo pidan.
Si detectas que un archivo depende de otro que aún no has escrito, ESCRÍBELO PRIMERO antes de continuar.`
};