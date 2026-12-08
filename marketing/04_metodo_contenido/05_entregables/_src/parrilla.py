# -*- coding: utf-8 -*-
"""Parrillas de contenido con calendario (estilo Meta Business Suite).

Parrilla A — estrategia orgánica del Método Definitivo (LCSOLARTE): se genera
desde PLAN_PRUEBAS + las secciones de estrategia.py (R1-R3 en días consecutivos).
Parrilla B — lanzamiento MIFA Startup Funnel (Matías Devia): fases de un
lanzamiento semilla hacia una masterclass en vivo, para vender la Comunidad +
Sprint y llevar el MRR a USD 5.000-10.000.

Editar aquí; el dashboard se regenera con build_all.sh.
"""
from datetime import date, timedelta

from estrategia import PILARES, PLAN_PRUEBAS

# ---------------------------------------------------------------------------
# Utilidades
# ---------------------------------------------------------------------------
SEC = {}  # nombre de sección → (pilar, topico, seccion)
for _p in PILARES:
    for _t in _p["topicos"]:
        SEC[_t["seccion"]["nombre"]] = (_p, _t, _t["seccion"])

# Intención por sección (indicador estilo parrilla de Meta)
#  Atraer = alcance en frío · Captar = anzuelo/lead · Nutrir = confianza/demo ·
#  Convertir = registro, membresía, Sprint o diagnóstico
INTENCION = {
    "IA sin Humo": "Atraer", "Noticiero IA: ¿te sirve?": "Atraer",
    "Misma Tarea, 3 Asistentes": "Captar", "Prompt Antes/Ahora": "Captar",
    "Dale Contexto": "Captar", "De la Bóveda": "Captar",
    "Segundo Cerebro en 60 s": "Captar", "Automatiza Esto": "Captar",
    "Pregúntale al Cerebro": "Nutrir", "Detrás del Agente": "Nutrir",
    "Avatar en Acción": "Nutrir", "Yo Apruebo": "Nutrir",
    "Anuncio Desmontado": "Captar", "Agente de la Semana": "Convertir",
    "Del Piso de Ventas": "Convertir", "Departamento de IA": "Convertir",
}

BP_PILAR = {"P1": "BP1", "P2": "BP1·BP2", "P3": "BP2", "P4": "BP3·BP2"}

PALABRA_CTA = {"SISTEMA": "SISTEMA", "CEREBRO": "CEREBRO", "AGENTE": "AGENTE",
               "FLUJO": "FLUJO", "DIAGNÓSTICO": "DIAGNÓSTICO"}


def _palabra(cta):
    for w in PALABRA_CTA:
        if w in (cta or "").upper():
            return w
    return None


def _ads_post(seccion, intencion, nivel):
    """Recomendación de pauta por publicación (regla del método: se pauta el top orgánico)."""
    if intencion == "Atraer":
        return {"recomendado": False, "accion": "Solo si es el top orgánico de la semana: campaña de interacción", "presupuesto": "USD 10 · 3 días", "objetivo": "Interacción/alcance"}
    if intencion == "Captar":
        return {"recomendado": True, "accion": "Si supera la interacción ideal a 24 h: pautar como campaña de interacción (comentarios con palabra clave)", "presupuesto": "USD 10 · 3 días", "objetivo": "Interacción → DM"}
    if intencion == "Nutrir":
        return {"recomendado": False, "accion": "No pautar: alimenta remarketing (guardar público de interacción 30 días)", "presupuesto": "—", "objetivo": "Público de remarketing"}
    # Convertir
    if "N4" in (nivel or ""):
        return {"recomendado": True, "accion": "Pautar a público de remarketing (interacción 30 días) hacia agenda de diagnóstico", "presupuesto": "USD 10-15 · 5 días", "objetivo": "Leads (diagnóstico)"}
    return {"recomendado": True, "accion": "Pautar a remarketing hacia registro del taller / comunidad", "presupuesto": "USD 10 · 4 días", "objetivo": "Tráfico (agenticos.club)"}


# ---------------------------------------------------------------------------
# PARRILLA A · Método Definitivo (orgánico + prueba de USD 10)
# Cada semana prueba 4 secciones (1 por pilar): R1-R3 en 3 días consecutivos
# a la misma hora. P1 lun-mié 08:30 · P2 lun-mié 19:00 · P3 jue-sáb 08:30 ·
# P4 jue-sáb 19:00.
# ---------------------------------------------------------------------------
_LUNES = {  # lunes de cada semana del plan
    "S1": date(2026, 11, 30), "S2": date(2026, 12, 7),
    "S3": date(2026, 12, 14), "S4": date(2026, 12, 21),
}


def _eventos_a():
    evs = []
    for w in PLAN_PRUEBAS:
        sid = w["semana"][:2]
        lunes = _LUNES[sid]
        for i, nombre in enumerate(w["secciones"]):
            p, t, s = SEC[nombre]
            base = lunes if i < 2 else lunes + timedelta(days=3)  # lun-mié / jue-sáb
            hora = "08:30" if i % 2 == 0 else "19:00"
            inten = INTENCION[nombre]
            for r in range(3):
                d = base + timedelta(days=r)
                evs.append({
                    "fecha": d.isoformat(), "hora": hora, "canal": "IG + FB",
                    "titulo": s["temas"][r], "seccion": nombre, "ronda": f"R{r+1}",
                    "semana": w["semana"], "foco": w["foco"],
                    "pilar": p["id"], "topico": t["id"], "formato": s["formato"],
                    "tipo": s["tipo"], "nivel": s["nivel"], "bp": BP_PILAR[p["id"]],
                    "intencion": inten, "cta": s["cta"], "palabra": _palabra(s["cta"]),
                    "plantilla": s["plantilla"],
                    "ads": _ads_post(nombre, inten, s["nivel"]),
                    "nota": "Si R1 no llega a la interacción ideal, en R2 cambia hora, plantilla o formato (nunca los 3 iguales)." if r == 0 else "",
                })
    return evs


HITOS_A = [
    {"fecha": "2026-12-15", "hora": "19:00", "titulo": "Taller gratuito en vivo (90 min) — agenticos.club/taller", "tipo": "evento",
     "nota": "CDMX. El embudo de S1-S2 apunta aquí. Grupo de WhatsApp del taller como sala de espera."},
    {"fecha": "2026-12-19", "hora": "21:00", "titulo": "Cierre de la Cohorte Fundadora (30 cupos)", "tipo": "cierre",
     "nota": "Último día del precio de fundador propuesto (USD 29/mes o 297/año). [DECIDIR] precio sin firmar."},
    {"fecha": "2027-01-12", "hora": "19:00", "titulo": "Arranque del Sprint «Tu primer agente» (cohorte DWY)", "tipo": "evento",
     "nota": "Se construye en vivo el curso «Diseña tu ayudante de IA». Precio USD 300-1.000 [DECIDIR]."},
]

CAMPANAS_A = [
    {"id": "A-C1", "nombre": "Registro al taller del 15-dic", "inicio": "2026-12-01", "fin": "2026-12-14",
     "objetivo": "Tráfico / registros a agenticos.club/taller", "publico": "Frío por intereses (IA, emprendimiento, México) + visitantes del perfil",
     "presupuesto": "USD 10-20/día", "creativos": "Top orgánico de S1 + anuncio directo del taller con fecha y hora visibles (los anuncios de taller que duran muestran la hora)",
     "estado": "Recomendada — requiere OK y pixel instalado"},
    {"id": "A-C2", "nombre": "Pauta tu mejor post (siempre activa)", "inicio": "2026-12-01", "fin": "2026-12-26",
     "objetivo": "Interacción", "publico": "Frío amplio MX",
     "presupuesto": "USD 10 por post ganador · 3 días", "creativos": "El top orgánico de cada semana (regla del método)",
     "estado": "Recomendada — regla fija del método"},
    {"id": "A-C3", "nombre": "Remarketing cierre Cohorte Fundadora", "inicio": "2026-12-16", "fin": "2026-12-19",
     "objetivo": "Conversión (unirse a Skool)", "publico": "Interacción 30 días + registrados al taller que no compraron",
     "presupuesto": "USD 15/día", "creativos": "Resumen del taller + «quedan X cupos de fundador» (solo cupos reales)",
     "estado": "Recomendada — depende del taller"},
]

PARRILLA_A = {
    "id": "A", "nombre": "Método Definitivo · orgánico",
    "estrategia": "Contenido orgánico por secciones con prueba R1-R3 y pauta solo del top orgánico (USD 10). Embudo: contenido → palabra clave → taller 15-dic → Cohorte Fundadora → Sprint.",
    "fuente": "estrategia.py · ESTRATEGIA_CONTENIDO_AGENTICOS.md",
    "kpi": "Interacción ideal a 24 h · registros al taller · miembros de la cohorte (30 cupos)",
    "eventos": _eventos_a(), "hitos": HITOS_A, "campanas": CAMPANAS_A, "fases": [],
}

# ---------------------------------------------------------------------------
# PARRILLA B · MIFA Startup Funnel — lanzamiento semilla AgenticOS (enero 2027)
# Fuente: 00_insumos/METODO_MIFA_STARTUP_FUNNEL.md (destilado del cerebro
# matias-devia-mifa; las (L#) citan fichas del curso Startup Funnel).
# Producto del lanzamiento: Comunidad AgenticOS «miembros fundadores», ANUAL
# (regla L21: anualidad/semestre, nunca mensualidad) + bono-bootcamp que vende
# el Sprint (L07: «disfrazo mi segunda venta de un bono»).
# Ingeniería inversa (L23): meta USD 3.000 ÷ 297 ≈ 10 compradores → ~100
# asistentes (10 % convierte en vivo) → ~650 inscritos (15 % show up) →
# ~USD 650 de pauta a CPL 1 USD.
# ---------------------------------------------------------------------------
from estrategia import MARCA

_MIFA_BASE = (
    f"Eres el copywriter del lanzamiento semilla de {MARCA['nombre']} ({MARCA['tagline']}). "
    f"Regla de oro de la marca: {MARCA['regla_de_oro']}. Mercado: {MARCA['mercado']}. Tono: {MARCA['tono']}.\n"
    "Metodología: Startup Funnel de Matías Devia (MIFA) — lanzamiento semilla: captación con Meta Ads a un "
    "grupo de WhatsApp, calentamiento, UNA masterclass en vivo y carrito de 3-5 días con fecha tope inamovible.\n"
    "Oferta del lanzamiento: Comunidad AgenticOS «miembros fundadores» USD 297/año (ancla: armarlo solo ~USD 10.000 "
    "en cursos y consultores / una agencia ~USD 1.000-3.000 / hoy 297) + garantía incondicional de 7 días + "
    "bono-bootcamp «Tu primer agente» (que después vende el Sprint DWY).\n"
    "Reglas duras: copy PAS (problema, agitación, solución) mid-form; el anuncio NO debe parecer anuncio; "
    "sin cifras ni testimonios inventados; una sola CTA; español mexicano neutro; nicho explícito en la primera frase "
    "(profesionales y dueños de micronegocio en México que ya usan ChatGPT pero no tienen un sistema).\n\n"
)

_B_EV = []


def _b(fecha, hora, canal, titulo, fase, intencion, **kw):
    e = {"fecha": fecha, "hora": hora, "canal": canal, "titulo": titulo, "fase": fase,
         "intencion": intencion, "bp": kw.pop("bp", "BP2·BP1"), "nivel": kw.pop("nivel", "N2-N3")}
    e.update(kw)
    _B_EV.append(e)


# --- F0 · Planificación (lun 4 → dom 10 ene) — «el 75 % del trabajo» (L22-L23)
_b("2027-01-04", "10:00", "Producción", "Ingeniería inversa del presupuesto: meta USD 3.000 → 10 compradores → 100 asistentes → ~650 inscritos → ~USD 650 de pauta (CPL 1 USD)", "F0", "Preparar",
   copy="Fijar meta, fechas y presupuesto sin descuadrarse (L21/L23). Primer lanzamiento = investigación de mercado, no caja.")
_b("2027-01-04", "16:00", "Producción", "Definir la oferta fundadora: Comunidad ANUAL USD 297 + garantía 7 días + bono-bootcamp (el upsell del Sprint disfrazado de bono)", "F0", "Preparar",
   copy="Anualidad, no mensualidad: «te financias con el dinero de otros» (L21). Precio alineado con la escalera AgenticOS ya propuesta.")
_b("2027-01-05", "10:00", "Producción", "Grabar los 5 anuncios disruptivos: entrevista, podcast, POV, selfie natural y uno muy editado — mismo copy, solo cambia el video", "F0", "Preparar",
   prompt=_MIFA_BASE + "Escribe el guion de los 5 anuncios de captación (formato entrevista callejera, podcast con gancho negativo y ranking desordenado, POV cámara subjetiva, selfie natural con subtítulos, y versión muy editada). Mismo mensaje PAS de fondo; CTA única: «Regístrate a la masterclass gratuita». Nunca des la ruta completa: anzuelo.")
_b("2027-01-06", "10:00", "Producción", "Landing en Lovable con los 7 prompts fijos (promesa, 3 dolores, para quién, qué aprenderás, testimonios, quién soy, CTA)", "F0", "Preparar",
   prompt=_MIFA_BASE + "Genera el texto de la landing con la estructura de 7 bloques de MIFA: hero «Descubre cómo montar tu primer sistema de IA con agentes supervisados para tu negocio desde México sin volverte técnico», bloque «aunque hoy…» con 3 dolores reales, para quién es, qué aprenderás (vende lo que hace el sistema, no el software), testimonios (solo reales o sección vacía), quién somos (Chris 15+ años en ventas, Roger opera agentes en producción) y CTA final al grupo de WhatsApp.",
   copy="«Que la estética sea lo último» (L24). Botón → comunidad de WhatsApp (crear.wa.link).")
_b("2027-01-07", "10:00", "Producción", "Píxel con 2 eventos: /gracias → «Registro completado» · botón de WhatsApp → «Cliente potencial». Verificar con Probar eventos", "F0", "Preparar",
   copy="Optimizar la campaña a «Registro completado» por volumen (L34). API de conversiones todavía no (L25).")
_b("2027-01-08", "10:00", "Producción", "Comunidad de WhatsApp (no grupo simple) + formulario post-captación de 5 preguntas a cambio de un recurso de la Bóveda", "F0", "Preparar",
   copy="Preguntas: nombre y país, situación actual, experiencia con IA, motivación, obstáculo principal. «La mayoría de los lanzamientos se caen por no medir a tiempo la calidad de los leads» (L27).")
_b("2027-01-09", "10:00", "Producción", "Montar campaña ABO de clientes potenciales: 5 conjuntos (1 anuncio por conjunto) × USD 10/día · MX-CO-CL · 25+ sin intereses · programada para el lunes 5:30 am", "F0", "Preparar",
   copy="Nomenclatura ABO-MASTERCLASS-TESTING-1101; AD1-TEST-entrevista, etc. (L34). Nunca arrancar en viernes.")

# --- F1 · Captación (lun 11 → vie 22 ene) — 10-14 días (L21)
_b("2027-01-11", "05:30", "Meta Ads", "🚀 Arranque de la campaña de clientes potenciales (5:30 am, nunca viernes)", "F1", "Captar",
   ads={"recomendado": True, "accion": "Campaña núcleo del funnel: clientes potenciales (nunca tráfico ni reconocimiento)", "presupuesto": "USD 50/día (5 × 10)", "objetivo": "Registro completado → grupo de WhatsApp"})
_b("2027-01-12", "09:00", "Meta Ads", "Prueba de 24 h: costo por persona en el grupo ≤ USD 4 sigue · ≥ USD 5 se corta el anuncio", "F1", "Captar",
   copy="Umbral declarado en Clase 2: USD 1-4 por persona dentro del grupo; prueba de USD 10 en 24 h.")
_b("2027-01-13", "19:00", "IG Live", "Live de pre-lanzamiento: el tema de la masterclass + invitación al grupo", "F1", "Atraer", nivel="N1-N2",
   copy="Lives de Instagram de pre-lanzamiento invitando al grupo (L22). La parrilla A sigue publicando en paralelo.")
_b("2027-01-14", "09:00", "Producción", "Leer el formulario: ¿está llegando el cliente ideal? Decidir ANTES del evento", "F1", "Captar",
   copy="Ruta intermedia (SINTESIS): si no llega el cliente ideal, corregir anuncio/landing ahora, no después.")
_b("2027-01-15", "09:00", "Meta Ads", "Optimización: apagar anuncios perdedores y duplicar el ganador cambiando solo el creativo", "F1", "Captar",
   ads={"recomendado": True, "accion": "Leer por costo por «Registro completado»; una variable por test", "presupuesto": "Reasignar los USD 50/día al ganador", "objetivo": "Bajar el costo por persona en grupo"})
_b("2027-01-18", "09:00", "Meta Ads", "Chequeo de métricas: CPL ~1 USD · CTR ≥ 2 % · CPC < 0,50 USD · frecuencia 2-5", "F1", "Captar")
_b("2027-01-20", "19:00", "IG Live", "Segundo live: responde dudas del grupo en público (siembra de la masterclass)", "F1", "Atraer", nivel="N1-N2")

# --- F2 · Calentamiento (vie 22 → lun 25 ene) — últimos 3-4 días con <1.000 USD (L21); 2 videos/día (L21); guion D1-D3 (L28)
_b("2027-01-22", "10:00", "WhatsApp", "Warm up D1 · video selfie: anuncio de la masterclass (tema, fecha, hora y zona horaria)", "F2", "Nutrir",
   prompt=_MIFA_BASE + "Escribe el guion del video selfie D1 del grupo de WhatsApp (45-60 s, «profesional pero cercano»): anuncia la masterclass del martes 26-ene 19:00 CDMX, qué va a aprender, por qué en vivo, y pide que agenden. Sin vender todavía.")
_b("2027-01-22", "18:00", "WhatsApp", "Video 2 del día: demo corta del cerebro de negocio respondiendo con fuentes (autoridad)", "F2", "Nutrir",
   copy="«Siempre mandas 2 videos por día» (L21). Pruebas del software solo si tu método ES tu software — aquí sí: es el sistema AgenticOS.")
_b("2027-01-23", "10:00", "WhatsApp", "Warm up D2 · para quién es: los 3 avatares (Lucía, Diego, Patricia) + urgencia suave", "F2", "Nutrir",
   prompt=_MIFA_BASE + "Guion del video D2: presenta los 3 perfiles (profesional que usa ChatGPT suelto, emprendedor cuello de botella, dueña de pyme con leads fríos) y qué se lleva cada uno de la masterclass. Cierra con urgencia suave (cupo del Zoom).")
_b("2027-01-23", "18:00", "WhatsApp", "Video 2 del día: quiebre de objeciones — ¿funcionará para mí? ¿es lo que necesito? ¿resuelve mi caso? ¿es real?", "F2", "Nutrir",
   copy="Las 4 respuestas del quiebre de objeciones (L22), con un agente real trabajando en pantalla.")
_b("2027-01-24", "10:00", "WhatsApp", "Historia de los fundadores: 15 años dirigiendo vendedores + agentes operando en producción (viaje del héroe corto)", "F2", "Nutrir",
   copy="Autoridad + empatía + ley del espejo («si él pudo, yo puedo») (L02). Sin cifras inventadas.")
_b("2027-01-25", "10:00", "WhatsApp", "Warm up D3 · «falta un día»: los 3 bloques de la clase + qué vas a lograr + CTA de agendar", "F2", "Nutrir",
   prompt=_MIFA_BASE + "Guion del video D3 con teleprompter: «mañana a las 7 pm»: bloque 1 entender los 3 niveles de IA, bloque 2 tu conocimiento como sistema (demo), bloque 3 tu primer agente supervisado. Qué logrará si asiste en vivo. CTA: responde «VOY».")
_b("2027-01-25", "18:00", "WhatsApp", "Video 2 del día: prueba del sistema — el agente que responde precios sin inventar descuentos", "F2", "Nutrir")

# --- F3 · Evento (mar 26 ene) — martes 7-8 pm, nunca vie-dom (L20, L26)
_b("2027-01-26", "08:30", "WhatsApp", "D4 · mensaje principal del día del evento (video) + agenda de recordatorios", "F3", "Convertir")
_b("2027-01-26", "16:00", "WhatsApp", "6 recordatorios: −3 h · −2 h · −1 h · −30 min · −5 min · «sala abierta»", "F3", "Convertir",
   copy="Los 6 recordatorios del día del evento (L28). Mensajes cortos, el último con el link directo al Zoom.")
_b("2027-01-26", "19:00", "Zoom", "🎥 MASTERCLASS EN VIVO «Monta tu primer sistema de IA con agentes supervisados» + venta en vivo con QR", "F3", "Convertir", bp="BP1·BP2·BP3",
   prompt=_MIFA_BASE + "Arma el punteo slide a slide de la masterclass con la estructura fija de MIFA: (1) rapport 3-5 min con ciudades y premio al primer comentario; (2) viaje del héroe 5-10 min de Chris y Roger con giro y mecanismo (el sistema, no los prompts); (3) contenido real encadenando problema→solución→siguiente problema, con vacío de conocimiento abierto (la herramienta exacta se revela al final), autoclasificación por los 3 niveles y un enemigo (el vendedor de humo del «agente 24/7 mientras duermes»); (4) hacks + Q&A con retención; (5) revelación en orden fijo: «decidí liberarlo» → qué incluye (3 pilares) → cuánto dura → para quién es y para quién NO → valor de referencia → ancla (solo ~10.000 / agencia ~1.000-3.000 / hoy 297 anual fundador, solo esta semana) → bonos para quien compra hoy (bootcamp «Tu primer agente», taller mensual, comunidad con alertas) → QR en pantalla → garantía incondicional de 7 días. Sin testimonios inventados: usar demos reales.",
   copy="El precio se retrasa al máximo; «nuestros caminos se separan» antes de la oferta; bienvenida en voz alta a cada comprador (L05-L07).")

# --- F4 · Carrito (mar 26 → sáb 30 ene) — 3-5 días, fecha tope inamovible (L21)
_b("2027-01-27", "10:00", "WhatsApp", "D5 · post-masterclass: agradecer, replay NO completo y oferta con bonos de primera tanda", "F4", "Convertir",
   copy="Bonos por tandas para concentrar ventas el primer día (L23/L28). Muchas ventas caen la primera hora y el último día.")
_b("2027-01-27", "19:00", "Meta Ads", "Activar remarketing de carrito: registrados que no compraron + interacción 30 días", "F4", "Convertir",
   ads={"recomendado": True, "accion": "Campaña de ventas/tráfico al checkout solo para públicos calientes", "presupuesto": "USD 10-15/día · 4 días", "objetivo": "Compras de la oferta fundadora"})
_b("2027-01-28", "10:00", "WhatsApp", "D6 · «faltan 2 días para cerrar»: urgencia + respuesta pública a las dudas de compra", "F4", "Convertir")
_b("2027-01-29", "10:00", "WhatsApp", "Segunda tanda de bonos + bienvenidas públicas a los compradores (solo reales)", "F4", "Convertir")
_b("2027-01-30", "10:00", "WhatsApp", "D7 · cierre de carrito + downsell en escalera: anual → semestral → trimestral", "F4", "Convertir",
   copy="Downsell «por temas de caja» (L28). La fecha tope no se mueve: «si no entraste, te jodiste» (L21).")

# --- F5 · Post-lanzamiento (dom 31 ene → lun 8 feb)
_b("2027-02-01", "10:00", "Producción", "Medición completa → Ruta 1 (escalar: repetir en 14 días duplicando) o Ruta 2 (volver al nicho: cliente, oferta, presentación, tráfico)", "F5", "Preparar",
   copy="Tabla de umbrales: CPL ~1 · persona en grupo 1-4 · show up 15-20 % · conversión en vivo ~10 % · cierre 10-20 % · break even o ROAS 2 (L23/L35/Clase 2).")
_b("2027-02-02", "10:00", "Producción", "Entrega + guardar 20-30 % de lo vendido para producto; «entre cosechas»: la parrilla A alimenta a la base", "F5", "Nutrir",
   copy="«No hay buen marketing que sostenga un producto malo» (L23). El onboarding de fundadores es la prioridad.")
_b("2027-02-08", "05:30", "Meta Ads", "Si Ruta 1: arranque de la siguiente captación (ciclo de 14 días, presupuesto duplicado)", "F5", "Captar",
   ads={"recomendado": True, "accion": "Repetir el lanzamiento con los creativos ganadores; duplicar presupuesto si los KPI se sostienen", "presupuesto": "USD 100/día (duplicado)", "objetivo": "Camino a USD 5.000-10.000 por lanzamiento (L21) y 10K mensuales (L35)"})

FASES_B = [
    {"id": "F0", "nombre": "Planificación", "rango": "4 → 10 ene", "objetivo": "Definirlo todo antes de gastar un dólar: oferta, anuncios, landing, píxel, WhatsApp («el 75 % del trabajo»)", "metrica": "Checklist completo antes del lunes 11"},
    {"id": "F1", "nombre": "Captación", "rango": "11 → 22 ene", "objetivo": "Máximo de personas dentro del grupo de WhatsApp con campaña de clientes potenciales", "metrica": "CPL ~1 USD · USD 1-4 por persona en grupo"},
    {"id": "F2", "nombre": "Calentamiento", "rango": "22 → 25 ene", "objetivo": "Autoridad + autofiltro del grupo: 2 videos al día, quiebre de objeciones, historia", "metrica": "Show up objetivo 15-20 %"},
    {"id": "F3", "nombre": "Evento", "rango": "mar 26 ene · 19:00", "objetivo": "UNA masterclass en vivo con la estructura de 5 secciones y venta en vivo", "metrica": "~10 % de asistentes compra en el live"},
    {"id": "F4", "nombre": "Carrito", "rango": "26 → 30 ene", "objetivo": "3-5 días de carrito con bonos por tandas y fecha tope inamovible", "metrica": "Cierre 10-20 % · break even o ROAS 2"},
    {"id": "F5", "nombre": "Post / escalar", "rango": "31 ene → 8 feb", "objetivo": "Medir → Ruta 1 (duplicar y repetir cada 14 días) o Ruta 2 (volver al nicho)", "metrica": "Camino al MRR: 10K USD/mes (L35)"},
]

HITOS_B = [
    {"fecha": "2027-01-11", "hora": "05:30", "titulo": "Arranque de pauta", "tipo": "evento", "nota": "Nunca en viernes; 5:30 am (L26/L34)."},
    {"fecha": "2027-01-26", "hora": "19:00", "titulo": "Masterclass en vivo", "tipo": "evento", "nota": "Martes 7 pm CDMX (L20/L26). Zoom."},
    {"fecha": "2027-01-30", "hora": "23:59", "titulo": "Cierre inamovible del carrito", "tipo": "cierre", "nota": "«Si no entraste, te jodiste» (L21)."},
    {"fecha": "2027-02-08", "hora": "05:30", "titulo": "Siguiente lanzamiento (Ruta 1)", "tipo": "evento", "nota": "Ciclo de 14 días con presupuesto duplicado (L21/L35)."},
]

CAMPANAS_B = [
    {"id": "B-C1", "nombre": "Captación · clientes potenciales (núcleo del funnel)", "inicio": "2027-01-11", "fin": "2027-01-22",
     "objetivo": "Clientes potenciales → Registro completado → grupo de WhatsApp", "publico": "MX · CO · CL, 25+, sin intereses (segmentación abierta, L34)",
     "presupuesto": "ABO: 5 conjuntos × USD 10/día ≈ USD 600 totales", "creativos": "5 anuncios disruptivos (entrevista, podcast, POV, selfie, editado), mismo copy PAS",
     "estado": "Núcleo del método — requiere OK, cuenta en USD y píxel con 2 eventos"},
    {"id": "B-C2", "nombre": "Remarketing de carrito", "inicio": "2027-01-27", "fin": "2027-01-30",
     "objetivo": "Compras de la oferta fundadora", "publico": "Registrados sin compra + interacción 30 días",
     "presupuesto": "USD 10-15/día", "creativos": "Extracto de la masterclass + bonos por tanda + contador de cierre",
     "estado": "Recomendada — depende del evento"},
    {"id": "B-C3", "nombre": "Entre cosechas (opcional)", "inicio": "2027-02-01", "fin": "2027-02-07",
     "objetivo": "Interacción con la base ya pagada", "publico": "Toda la base del lanzamiento",
     "presupuesto": "USD 5-10/día", "creativos": "Top orgánico de la parrilla A",
     "estado": "Opcional — solo si sobra presupuesto (L21: con poco, a frío directo)"},
]

PARRILLA_B = {
    "id": "B", "nombre": "MIFA · Startup Funnel (lanzamiento)",
    "estrategia": "Lanzamiento semilla de Matías Devia aplicado a AgenticOS: pauta de clientes potenciales → grupo de WhatsApp → calentamiento → UNA masterclass en vivo (mar 26-ene) → carrito de 4 días de la Comunidad fundadora ANUAL (USD 297) con el Sprint disfrazado de bono. Se repite cada 14 días duplicando presupuesto: ese es el camino MIFA al MRR de USD 5.000-10.000/mes. Meta del ciclo 1 (ingeniería inversa): USD 3.000 ≈ 10 fundadores.",
    "fuente": "00_insumos/METODO_MIFA_STARTUP_FUNNEL.md · cerebro matias-devia-mifa",
    "kpi": "CPL ~1 USD · USD 1-4 por persona en grupo · show up 15-20 % · cierre 10-20 % · break even o ROAS 2",
    "eventos": _B_EV, "hitos": HITOS_B, "campanas": CAMPANAS_B, "fases": FASES_B,
}

PARRILLAS = [PARRILLA_A, PARRILLA_B]
