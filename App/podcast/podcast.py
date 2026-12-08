"""Casting y producción local para AgenticOS. Python 3, sin dependencias de terceros."""
import argparse
import datetime as dt
import fcntl
import itertools
import json
import os
from pathlib import Path
import subprocess as sp
import tempfile
import urllib.error
import urllib.request
from direccion import partitura, AFINIDAD

BASE = Path(__file__).resolve().parent
VOCES = json.loads((BASE / 'voces.json').read_text())
PARES = tuple(itertools.combinations(sorted(VOCES), 2))
ENFOQUES = sorted({e for v in VOCES.values() for e in v['enfoques']})


def compatibles(a, b):
    return set(a).isdisjoint(b)


def admite_cierre(anterior, pendientes):
    if not pendientes:
        return True
    return any(compatibles(anterior, p) and admite_cierre(p, pendientes - {p}) for p in pendientes)


def casting(tema, enfoque, hora, historial, score=None):
    franja = 'mañana' if 6 <= hora < 12 else 'tarde' if 12 <= hora < 19 else 'noche'
    anteriores = [tuple(sorted(e['dupla'])) for e in historial]
    resto = len(anteriores) % len(PARES)
    libres = set(PARES) - set(anteriores[-resto:] if resto else [])
    posibles = [p for p in sorted(libres) if compatibles(anteriores[-1] if anteriores else (), p) and admite_cierre(p, libres - {p})]
    if not posibles:
        raise ValueError('Historial incompatible con el catálogo. No se alteró la rotación.')
    def afinidad(k):
        return 3 * (enfoque in VOCES[k]['enfoques']) + 2 * (franja in VOCES[k]['franjas'])
    def puntuar(p):
        ritmo = abs(VOCES[p[0]]['ppm_muestra'] - VOCES[p[1]]['ppm_muestra'])
        return (sum(map(afinidad, p)), -abs(ritmo - 30))
    if score:
        def ajuste(orden):
            return sum(t['intensidad'] for i,t in enumerate(score) if t['intencion'] in AFINIDAD[orden[i%2]]) / len(score)
        ordenes = [orden for p in posibles for orden in (p,p[::-1])]
        duo = list(max(ordenes,key=lambda p:(puntuar(p)[0]+2*ajuste(p),puntuar(p)[1],afinidad(p[0]))))
    else:
        duo = sorted(max(posibles, key=puntuar), key=afinidad, reverse=True)
    return {'tema': tema, 'enfoque': enfoque, 'hora_local_audiencia': hora, 'franja': franja, 'dupla': duo,
            'criterio': [{'voz': VOCES[k]['nombre'], 'perfil': VOCES[k]['perfil'], 'afinidad_tema': enfoque in VOCES[k]['enfoques'], 'afinidad_horario': franja in VOCES[k]['franjas']} for k in duo],
            'apertura': [f"Hola, soy {VOCES[duo[0]]['nombre']}. Hoy hablamos de {tema}.", f"Y yo soy {VOCES[duo[1]]['nombre']}. Vamos a verlo con un ejemplo."]}


def producir(plan, guion, destino, *, neutro=False):
    turnos = partitura(json.loads(guion.read_text()))
    if destino.exists() or destino.suffix.lower() != '.mp3' or not destino.parent.is_dir():
        raise ValueError('Indica un MP3 nuevo en una carpeta existente.')
    clave = os.environ.get('ELEVENLABS_API_KEY') or sp.check_output(['security','find-generic-password','-s','AgenticOS-ElevenLabs','-a','AgenticOS','-w'], stderr=sp.DEVNULL).decode().strip()
    with tempfile.TemporaryDirectory(dir=destino.parent) as tmp:
        tmp = Path(tmp); lista = []
        for i, turno in enumerate(partitura(plan['apertura']) + turnos):
            voz = VOCES[plan['dupla'][i % 2]]['id']
            payload = {'text': turno['texto'], 'model_id':'eleven_multilingual_v2','language_code':'es'}
            if not neutro: payload['voice_settings'] = turno['ajustes']
            req = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/' + voz, data=json.dumps(payload).encode(), headers={'xi-api-key':clave,'Content-Type':'application/json','Accept':'audio/mpeg'})
            with urllib.request.urlopen(req, timeout=90) as resp:
                (tmp/f'{i}.mp3').write_bytes(resp.read())
            pausa = .20 if neutro else turno['pausa']
            sp.run(['ffmpeg','-v','error','-i',str(tmp/f'{i}.mp3'),'-af',f'loudnorm=I=-17:TP=-1.5:LRA=9,apad=pad_dur={pausa}','-ar','44100','-ac','1',str(tmp/f'{i}.wav')], check=True)
            lista.append(f"file '{i}.wav'")
        (tmp/'lista').write_text('\n'.join(lista)); salida = tmp/'episodio.mp3'
        sp.run(['ffmpeg','-v','error','-f','concat','-safe','1','-i',str(tmp/'lista'),'-c:a','libmp3lame','-b:a','128k',str(salida)],check=True)
        sp.run(['ffmpeg','-v','error','-xerror','-i',str(salida),'-f','null','-'],check=True)
        os.link(salida, destino)  # No reemplazar una publicación existente.


def main():
    arg = argparse.ArgumentParser(description=__doc__)
    arg.add_argument('modo',choices=['plan','producir']);arg.add_argument('--tema',required=True);arg.add_argument('--enfoque',required=True,choices=ENFOQUES);arg.add_argument('--hora',required=True,type=int,choices=range(24),metavar='0..23');arg.add_argument('--guion',type=Path);arg.add_argument('--salida',type=Path)
    args = arg.parse_args(); hist = BASE/'historial.jsonl'
    def leer(): return [json.loads(l) for l in hist.read_text().splitlines() if l.strip()] if hist.exists() else []
    score = partitura(json.loads(args.guion.read_text())) if args.guion else None
    if args.modo == 'plan':
        print(json.dumps({**casting(args.tema,args.enfoque,args.hora,leer(),score),'partitura':score},ensure_ascii=False,indent=2));return
    if not (args.guion and args.salida): arg.error('producir requiere --guion y --salida')
    with (BASE/'.produccion.lock').open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX);historial=leer();plan=casting(args.tema,args.enfoque,args.hora,historial,score)
        producir(plan,args.guion,args.salida)
        with hist.open('a') as f:
            f.write(json.dumps({'fecha':dt.datetime.now().astimezone().isoformat(),'tema':args.tema,'enfoque':args.enfoque,'hora':args.hora,'dupla':plan['dupla'],'archivo':args.salida.name},ensure_ascii=False)+'\n')
        print(f"MP3 verificado: {args.salida} · {' + '.join(plan['dupla'])}")

if __name__ == '__main__': main()
