# Síntesis edge-tts con los tiempos de cada palabra (WordBoundary), para sincronizar
# el texto de los shorts con la voz.
#   python palabras.py <voz> <rate> <texto> <salida.mp3> <salida.json>
import asyncio, json, sys
import edge_tts

async def main(voz, rate, texto, mp3, salida):
    com = edge_tts.Communicate(texto, voz, rate=rate, boundary='WordBoundary')
    palabras = []
    with open(mp3, 'wb') as f:
        async for c in com.stream():
            if c['type'] == 'audio':
                f.write(c['data'])
            elif c['type'] == 'WordBoundary':
                # offset y duration vienen en unidades de 100 ns
                palabras.append({'t': c['text'], 'ini': round(c['offset'] / 1e7, 3), 'fin': round((c['offset'] + c['duration']) / 1e7, 3)})
    with open(salida, 'w', encoding='utf-8') as f:
        json.dump(palabras, f, ensure_ascii=False)

asyncio.run(main(*sys.argv[1:6]))
