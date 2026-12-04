/* =====================================================================
   RoboLab — python-worker.js
   Code du « Web Worker » qui fait tourner Python (Pyodide) en arrière-plan.
   Avantages : la page ne se fige jamais, et le bouton « Arrêter » peut
   couper une boucle infinie (on détruit simplement le worker).

   Ce fichier sert de deux façons :
   - en http(s) : il est lancé tel quel avec new Worker("js/python-worker.js")
     (le service worker peut alors le mettre en cache avec Pyodide) ;
   - en ouvrant index.html directement (file://), les navigateurs refusent
     new Worker(fichier) : la page charge ce fichier avec <script>, récupère
     la fonction codeWorker et crée le worker à partir de son texte (Blob).

   input() : Python attend normalement une réponse « tout de suite », ce qui
   est impossible dans un navigateur sans réglage spécial du serveur. On
   transforme donc le programme de l'élève (module ast) : chaque input(...)
   devient « await input(...) » et les fonctions qui l'utilisent deviennent
   « async ». Les numéros de ligne des erreurs restent ceux de l'élève.
   ===================================================================== */

function codeWorker() {
  var VERSION_PYODIDE = "0.29.5";
  var URL_PYODIDE = "https://cdn.jsdelivr.net/pyodide/v" + VERSION_PYODIDE + "/full/";

  var pyodide = null;
  var chargement = null;
  var reponseSaisie = null;   // fonction qui débloque l'input() en attente

  function envoyer(msg) { self.postMessage(msg); }

  /* Code Python préparé une seule fois : transformation de input() et exécution */
  var PREPARATION = [
    "import ast, builtins, sys, random",
    "",
    "class _RLAsync(ast.NodeTransformer):",
    "    def __init__(self, noms):",
    "        self.noms = noms",
    "    def visit_Call(self, noeud):",
    "        self.generic_visit(noeud)",
    "        f = noeud.func",
    "        if isinstance(f, ast.Name) and (f.id == 'input' or f.id in self.noms):",
    "            if f.id == 'input':",
    "                noeud.func = ast.copy_location(ast.Name(id='__rl_input', ctx=ast.Load()), f)",
    "            return ast.copy_location(ast.Await(value=noeud), noeud)",
    "        return noeud",
    "    def visit_FunctionDef(self, noeud):",
    "        self.generic_visit(noeud)",
    "        if noeud.name in self.noms:",
    "            nouveau = ast.AsyncFunctionDef(**{k: getattr(noeud, k) for k in noeud._fields if hasattr(noeud, k)})",
    "            return ast.copy_location(nouveau, noeud)",
    "        return noeud",
    "",
    "def _rl_noms_async(arbre):",
    "    # fonctions qui appellent input(), ou une fonction qui l'appelle (point fixe)",
    "    defs = [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]",
    "    noms = set()",
    "    change = True",
    "    while change:",
    "        change = False",
    "        for d in defs:",
    "            if d.name in noms:",
    "                continue",
    "            for n in ast.walk(d):",
    "                if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and (n.func.id == 'input' or n.func.id in noms):",
    "                    noms.add(d.name)",
    "                    change = True",
    "                    break",
    "    return noms",
    "",
    "def _rl_compiler(source):",
    "    arbre = ast.parse(source, '<exercice>')",
    "    arbre = _RLAsync(_rl_noms_async(arbre)).visit(arbre)",
    "    ast.fix_missing_locations(arbre)",
    "    return compile(arbre, '<exercice>', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)",
    "",
    "def _rl_trace():",
    "    # message d'erreur court : seulement les lignes du programme de l'élève",
    "    import traceback",
    "    t, v, tb = sys.exc_info()",
    "    lignes = [l for l in traceback.format_exception(t, v, tb)]",
    "    garde = []",
    "    for bloc in lignes:",
    "        if bloc.startswith('Traceback'):",
    "            garde.append(bloc)",
    "        elif '<exercice>' in bloc or not bloc.startswith('  File'):",
    "            garde.append(bloc)",
    "    return ''.join(garde)",
    "",
    "async def __rl_input(invite=''):",
    "    r = await __rl_js_input(invite)",
    "    if r is None:",
    "        raise EOFError('EOF when reading a line')",
    "    return str(r)",
    "",
    "async def _rl_executer(source, graine):",
    "    import linecache",
    "    linecache.cache['<exercice>'] = (len(source), None, source.splitlines(True), '<exercice>')",
    "    if graine is not None:",
    "        random.seed(graine)",
    "    espace = {'__name__': '__main__', '__rl_input': __rl_input}",
    "    try:",
    "        code = _rl_compiler(source)",
    "    except SyntaxError:",
    "        import traceback",
    "        return ''.join(traceback.format_exception_only(*sys.exc_info()[:2]))",
    "    try:",
    "        r = eval(code, espace)",
    "        if r is not None and hasattr(r, '__await__'):",
    "            await r",
    "    except SystemExit:",
    "        pass",
    "    except BaseException:",
    "        return _rl_trace()",
    "    finally:",
    "        sys.stdout.flush()",
    "    return ''"
  ].join("\n");

  function charger() {
    if (chargement) return chargement;
    chargement = new Promise(function (ok, echec) {
      try {
        importScripts(URL_PYODIDE + "pyodide.js");
      } catch (e) {
        echec(e);
        return;
      }
      self.loadPyodide({ indexURL: URL_PYODIDE }).then(function (py) {
        pyodide = py;
        // Sortie écrite immédiatement (même sans retour à la ligne : utile pour les invites)
        var decodeur = new TextDecoder();
        function sortie(type) {
          return {
            write: function (octets) {
              envoyer({ type: type, texte: decodeur.decode(octets, { stream: true }) });
              return octets.length;
            }
          };
        }
        py.setStdout(sortie("sortie"));
        py.setStderr(sortie("erreur"));
        py.globals.set("__rl_js_input", saisie);
        py.runPython(PREPARATION);
        ok();
      }, echec);
    });
    return chargement;
  }

  /* Variables du « run » en cours */
  var entreesTest = null;   // liste d'entrées prévues (vérification automatique)

  /** Appelée par Python à la place de input() : renvoie une Promise. */
  function saisie(invite) {
    invite = invite === undefined || invite === null ? "" : String(invite);
    if (entreesTest) {
      // Vérification : on n'affiche ni l'invite ni la réponse, pour ne comparer que les print()
      if (!entreesTest.length) return Promise.resolve(null);   // → EOFError dans Python
      return Promise.resolve(String(entreesTest.shift()));
    }
    envoyer({ type: "sortie", texte: invite });
    envoyer({ type: "saisie" });
    return new Promise(function (ok) {
      reponseSaisie = function (texte) {
        reponseSaisie = null;
        envoyer({ type: "echo", texte: texte + "\n" });
        ok(texte);
      };
    });
  }

  self.onmessage = function (ev) {
    var m = ev.data || {};
    if (m.type === "charger") {
      charger().then(function () { envoyer({ type: "pret" }); },
        function (e) { envoyer({ type: "echec-chargement", texte: String(e && e.message || e) }); });
    } else if (m.type === "reponse") {
      if (reponseSaisie) reponseSaisie(String(m.texte || ""));
    } else if (m.type === "executer") {
      charger().then(function () {
        entreesTest = Array.isArray(m.entrees) ? m.entrees.slice() : null;
        var f = pyodide.globals.get("_rl_executer");
        // undefined devient None en Python (null deviendrait JsNull : refusé par random.seed)
        var graine = typeof m.graine === "number" ? m.graine : undefined;
        return f(m.code, graine).then(function (erreur) {
          f.destroy();
          envoyer({ type: "fin", erreur: erreur || "" });
        });
      }).catch(function (e) {
        var txt = String(e && e.message || e);
        if (!pyodide) envoyer({ type: "echec-chargement", texte: txt });
        else envoyer({ type: "fin", erreur: txt });
      });
    }
  };
}

/* Dans un worker : on démarre. Dans la page : on garde la fonction (mode file://). */
if (typeof window === "undefined") {
  codeWorker();
} else {
  window.RL = window.RL || {};
  RL.codeWorker = codeWorker;
}
