# -*- coding: utf-8 -*-
"""Prompts del Método Definitivo (LCSOLARTE) adaptados a AgenticOS.

Cada prompt es autocontenido: se puede pegar en un chat nuevo de ChatGPT, Claude o Gemini.
Se recomienda, como enseña el método, usar primero el PROMPT MAESTRO y continuar en la misma conversación.
"""
from estrategia import MARCA, NIVELES, BUYER_PERSONAS, TIPOS

BP = {b["id"]: b for b in BUYER_PERSONAS}


def _contexto_marca():
    return (
        f"MARCA: {MARCA['nombre']} — comunidad-laboratorio en Skool para pasar de usar la IA como chat a ponerla a trabajar "
        f"(avatares, agentes, automatizaciones y sistemas) siempre con una persona que dirige y revisa.\n"
        f"Tagline: «{MARCA['tagline']}». Principio: «{MARCA['principio']}». Regla de oro: «{MARCA['regla_de_oro']}».\n"
        f"Fundadores: {MARCA['fundadores']}.\n"
        f"Mercado: {MARCA['mercado']}. Canales: {MARCA['canales']}.\n"
        f"Tono: {MARCA['tono']}.\n"
        f"Diferencia frente al mercado: {MARCA['contra_angulo']}.\n"
    )


def _niveles():
    return "\n".join(f"- {n['id']} {n['nombre']}: {n['quien']}. CTA típica: {n['cta']}." for n in NIVELES)


def _personas():
    return "\n".join(
        f"- {b['id']} {b['nombre']} ({b['modelo']} · {b['modelo_nombre']}, {b['niveles']}): {b['perfil']} Dolores: {'; '.join(b['dolores'][:3])}."
        for b in BUYER_PERSONAS)


REGLAS = (
    "REGLAS DE CALIDAD (obligatorias):\n"
    "1. Nada de cifras, testimonios ni casos inventados. Si algo es ilustrativo, rotúlalo como «ejemplo ilustrativo». Si citas un dato, di la fuente o márcalo [VERIFICAR].\n"
    "2. Una sola CTA por pieza.\n"
    "3. Cada pieza debe cumplir al menos 2 de los 6 elementos SUCCES (simple, inesperada, concreta, creíble, emocional, historia).\n"
    "4. Gancho honesto: una brecha de curiosidad real o una pregunta a la que la persona responda «sí»; nada de clickbait ni miedo a ser reemplazado.\n"
    "5. Mostrar antes que afirmar: preferir demos, pantallazos y ejemplos concretos.\n"
    "6. Español de México, cercano, sin tecnicismos sin explicar.\n"
    "7. Siempre que haya un agente actuando, deja claro qué revisa o aprueba una persona.\n"
)


def prompt_maestro():
    return (
        "Soy estratega de contenido de AgenticOS y desde ahora eres mi ayudante.\n\n"
        "Mi método (Método Definitivo para Crear Contenido) se basa en crear pilares, tópicos, temas y secciones:\n"
        "- Un PILAR es una categoría grande de contenido (como las áreas de un supermercado).\n"
        "- Un TÓPICO es una subcategoría del pilar.\n"
        "- Un TEMA es una idea de post concreta de un tópico, adaptable a varias redes.\n"
        "- Una SECCIÓN es un tema que se puede repetir con periodicidad y una plantilla fija, donde solo cambia la información (p. ej. «Prompt Antes/Ahora #001, #002…»).\n"
        "Siempre son 4 pilares, cada pilar con 4 tópicos, y cada tópico con al menos 10 temas. De cada tópico elegimos secciones; probamos cada sección con 3 posts (R1, R2, R3) y queda vigente si funcionan 2 de 3 contra la interacción ideal de la cuenta (likes + comentarios + compartidos + guardados).\n\n"
        + _contexto_marca() +
        "\nNIVELES DE CONCIENCIA DE LA AUDIENCIA:\n" + _niveles() +
        "\n\nBUYER PERSONAS Y MODELO DE ENTREGA:\n" + _personas() +
        "\n\nESCALERA DE VALOR: contenido gratis → anzuelo por palabra clave → taller gratuito → tripwire ≤ USD 10 → comunidad Premium (DIY) → Sprint «Tu primer agente» (DWY) → diagnóstico → departamento de IA white label (DFY).\n\n"
        + REGLAS +
        "\nConfírmame con un «ok» si todo está entendido. No generes nada todavía."
    )


def prompt_pilar(p):
    tops = "\n".join(f"  - {t['id']} {t['nombre']}: {t['desc']}" for t in p["topicos"])
    return (
        _contexto_marca() +
        f"\nTAREA: ayúdame a crear contenido del PILAR {p['id']} «{p['nombre']}» ({p['nivel']}; buyer persona principal: {p['bp']}).\n"
        f"Objetivo del pilar: {p['objetivo']}\nPromesa: {p['promesa']}\n"
        f"Cursos de Skool que lo respaldan: {', '.join(p['cursos'])}.\n"
        f"Lo que vimos en la Biblioteca de Anuncios de Meta (México): {p['huecos_ads']}\n"
        f"Tópicos del pilar:\n{tops}\n\n"
        "ENTREGA:\n"
        "1. Para cada tópico, 10 temas en forma de título llamativo (máx. 12 palabras) + 1 línea de qué diría el post + nivel de conciencia (N1-N4) + buyer persona (BP1/BP2/BP3).\n"
        "2. Marca con ★ los temas que pueden convertirse en SECCIÓN (admiten varios temas y tienen periodicidad) y propón para cada uno un nombre de sección corto y memorable.\n"
        "3. Propón la distribución semanal del pilar (80 % piezas rápidas / 20 % profundas) y un anzuelo (lead magnet) con palabra clave para comentar.\n"
        f"4. CTA del pilar: {p['cta_pilar']} (una sola por pieza).\n\n" + REGLAS +
        "\nFormato de salida: tabla por tópico con columnas Tema | Qué dice | Nivel | BP | ¿Sección? | Formato sugerido (Carrusel/Imagen/Reels)."
    )


def prompt_topico(p, t):
    s = t["seccion"]
    return (
        _contexto_marca() +
        f"\nTAREA: crear contenido del TÓPICO {t['id']} «{t['nombre']}» dentro del pilar {p['id']} «{p['nombre']}».\n"
        f"Qué cubre: {t['desc']}\nNivel de conciencia: {t['nivel']}. Buyer persona principal: {p['bp']}.\n"
        f"Cursos de Skool relacionados: {', '.join(t['cursos'])}.\n"
        f"Dolores de la audiencia: {'; '.join(t['dolores'])}.\n"
        f"Sección principal ya definida: «{s['nombre']}» ({s['periodicidad']}, {s['formato']}, tipo de post {s['tipo']} {TIPOS.get(s['tipo'], ('',))[0]}).\n\n"
        "ENTREGA:\n"
        "1. 15 temas nuevos para este tópico (título llamativo + qué diría + nivel + formato Carrusel/Imagen/Reels + tipo de post de esta lista: "
        "T1 Yo antes/Yo ahora, T3 Noticia de sector, T5 Si…/Haz esto, T8 Reels de muestra, T9 Pantallazo celular, B5 Te lo explico en 1 min, B13 Demo, B17 Anzuelo).\n"
        "2. 3 ideas de SECCIONES SECUNDARIAS (nombre, periodicidad, plantilla en 1 línea, por qué se puede repetir).\n"
        "3. Para los 3 temas más fuertes: 3 ganchos alternativos cada uno (primera línea o primeros 3 s).\n"
        "4. Un anzuelo (recurso descargable) que resuelva un dolor del tópico y la palabra clave para comentar.\n\n" + REGLAS
    )


def prompt_seccion(p, t):
    s = t["seccion"]
    tipo = TIPOS.get(s["tipo"], (s["tipo"], "", "", ""))
    return (
        _contexto_marca() +
        f"\nTengo una sección de contenido que se llama «{s['nombre']}» y trata sobre {t['desc'][0].lower() + t['desc'][1:]}\n"
        f"Pilar {p['id']} «{p['nombre']}» · tópico {t['id']} «{t['nombre']}» · nivel {s['nivel']} · periodicidad {s['periodicidad']}.\n"
        f"Formato: {s['formato']} · tipo de post: {s['tipo']} {tipo[0]} ({tipo[1]}).\n"
        f"Plantilla fija: {s['plantilla']}\nCTA única: {s['cta']}\nFuente de investigación: {s['fuente']}\n\n"
        "ENTREGA:\n"
        "1. 10 ideas nuevas para esta sección en forma de títulos llamativos y una breve explicación de lo que haría cada una.\n"
        "2. Elige la mejor y desarróllala COMPLETA siguiendo la plantilla:\n"
        "   - si es Carrusel: texto lámina por lámina (máx. 25 palabras por lámina) + descripción del post + 5 hashtags;\n"
        "   - si es Reels: guion con tiempos (0-3 s gancho, desarrollo, cierre), texto en pantalla, indicaciones de toma/pantalla + descripción;\n"
        "   - si es Imagen: titular, subtítulo, texto de la imagen + descripción.\n"
        "3. 3 variantes de gancho para probar (R1, R2, R3) y qué cambiar si R1 no llega a la interacción ideal (hora, plantilla o formato).\n"
        f"4. El pie de la pieza: «AgenticOS · {s['nombre']} #00X».\n\n" + REGLAS
    )


def prompt_formato(cod):
    nombre, que, obj, fmt = TIPOS[cod]
    return (
        _contexto_marca() +
        f"\nTAREA: escribe una pieza del tipo «{nombre}» ({que}). Objetivo principal: {obj}. Formato: {fmt}.\n"
        "Tema: [PEGA AQUÍ EL TEMA]\nNivel de conciencia: [N1/N2/N3/N4] · Buyer persona: [BP1/BP2/BP3] · Sección: [NOMBRE #00X]\n\n"
        "Entrega el texto completo listo para diseñar (lámina por lámina o guion con tiempos), la descripción del post con una sola CTA "
        "y 3 ganchos alternativos.\n\n" + REGLAS
    )


def prompt_buyer(b):
    return (
        _contexto_marca() +
        f"\nTAREA: crea una semana de contenido (7 piezas) para el buyer persona {b['id']} «{b['nombre']}».\n"
        f"Perfil: {b['perfil']}\nDolores: {'; '.join(b['dolores'])}.\nDeseos: {'; '.join(b['deseos'])}.\n"
        f"Objeciones: {'; '.join(b['objeciones'])}.\nDónde está: {b['donde_esta']}.\n"
        f"Modelo de entrega al que lo llevamos: {b['modelo']} ({b['modelo_nombre']}). Oferta: {b['oferta']}.\nMensaje central: «{b['mensaje']}».\n\n"
        "ENTREGA: tabla de 7 piezas (día, sección, tema, formato, gancho, nivel de conciencia, CTA) que lo mueva un estado: "
        "de desconocido a seguidor, de seguidor a suscriptor o de suscriptor a comprador. Incluye al menos 1 anzuelo y 1 pieza que responda una objeción.\n\n" + REGLAS
    )
