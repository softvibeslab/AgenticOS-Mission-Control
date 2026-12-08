"""Partitura v2: sugerencias conservadoras que se pueden corregir por turno."""
# stability, speed, style exaggeration, pausa posterior en segundos
PERFILES = {'natural':(.54,1,0,.20),'preguntar':(.46,1.01,.06,.28),'descubrir':(.37,1.04,.15,.18),'explicar':(.59,.98,.02,.26),'retar':(.43,1.03,.09,.16),'dudar':(.52,.96,.05,.38),'desahogarse':(.43,1.01,.12,.55),'acompanar':(.60,.94,.03,.42),'resolver':(.53,.99,.04,.28)}
AFINIDAD = {'lucia':{'descubrir','preguntar'},'chris':{'retar','descubrir'},'jorge':{'explicar','resolver'},'antonio':{'acompanar','dudar'},'regina':{'preguntar','acompanar'}}

def partitura(turnos):
    if not isinstance(turnos,list) or len(turnos)<2: raise ValueError('Se requieren dos o más turnos.')
    salida=[]
    for t in turnos:
        t={'texto':t} if isinstance(t,str) else t
        if not isinstance(t,dict) or not isinstance(t.get('texto'),str) or not t['texto'].strip(): raise ValueError('Texto vacío o inválido.')
        texto=t['texto']; anterior=salida[-1]['intencion'] if salida else None
        sugerida='preguntar' if '¿' in texto else 'descubrir' if '¡' in texto else 'acompanar' if anterior=='desahogarse' else 'explicar' if anterior=='preguntar' else 'natural'
        intento=t.get('intencion',sugerida); nivel=t.get('intensidad',2)
        if intento not in PERFILES or type(nivel)!=int or not 1<=nivel<=5: raise ValueError('Intención o intensidad no admitida.')
        st,sp,style,pausa=PERFILES[intento]; factor=nivel/4
        salida.append({**t,'intencion':intento,'intensidad':nivel,'pausa':round(.20+(pausa-.20)*factor,2),'ajustes':{'stability':round(.54+(st-.54)*factor,3),'speed':round(1+(sp-1)*factor,3),'style':round(style*factor,3),'similarity_boost':.75}})
    return salida
