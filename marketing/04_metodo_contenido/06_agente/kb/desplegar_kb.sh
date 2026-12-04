#!/usr/bin/env bash
# Sincroniza el corpus (9 cerebros + documentos del proyecto) al VPS y reindexa.
# Uso: bash desplegar_kb.sh [--embed]   (--embed también calcula embeddings en el VPS)
set -euo pipefail
cd "$(dirname "$0")"

VPS=hermes-vps
DEST=/srv/mktagenticos-kb
CEREBROS_DIR=/Users/rogergv/Documents/SoftvibesLab/skool_agency/cerebros
PROY=/Users/rogergv/Documents/SoftvibesLab/AgenticOS-Skool/marketing/04_metodo_contenido
CEREBROS="agenticos happpy-storyselling judit-catala luis-solarte matias-devia-mifa oier-triana roadmaps sabrina-ramonov velocity-despegue"

ssh $VPS "mkdir -p $DEST/corpus/proyecto $DEST/bin"

# 1) Cerebros: solo 04_kb, _brain-notes y chunks.jsonl (nunca raw/frames/secrets)
for c in $CEREBROS; do
  rsync -am --delete \
    --include='04_kb/***' --include='_brain-notes/***' \
    --include='05_dataset/' --include='05_dataset/chunks.jsonl' \
    --include='*/' --exclude='*' \
    "$CEREBROS_DIR/$c/" "$VPS:$DEST/corpus/$c/"
done

# 2) Documentos del proyecto (md curados, sin _raw ni datos pesados)
rsync -am --delete \
  --include='README.md' --include='00_insumos/***.md' --include='02_metodo_lcsolarte/***.md' \
  --include='01_skool/' --include='01_skool/INVENTARIO_SKOOL.md' --include='01_skool/lecciones/***.md' \
  --include='03_research_ads/' --include='03_research_ads/INFORME_ADS_META.md' \
  --include='04_research_viral/' --include='04_research_viral/INFORME_VIRAL.md' \
  --include='05_entregables/' --include='05_entregables/BASE_CONOCIMIENTO_AGENTICOS.md' \
  --include='05_entregables/ESTRATEGIA_CONTENIDO_AGENTICOS.md' \
  --include='specs/***.md' --include='06_agente/soul/***.md' \
  --include='*/' --exclude='*' \
  "$PROY/" "$VPS:$DEST/corpus/proyecto/"

# 3) Scripts
rsync -a indexar.py buscar.py "$VPS:$DEST/bin/"

# 4) Entorno (numpy para la búsqueda vectorial) e índice
ssh $VPS "set -e
  cd $DEST
  [ -d venv ] || (python3 -m venv venv && venv/bin/pip -q install numpy)
  venv/bin/python bin/indexar.py kb.db corpus
"

# 5) Embeddings (opcional, usa la OPENAI_API_KEY del VPS; corre en segundo plano)
if [ "${1:-}" = "--embed" ]; then
  ssh $VPS "set -a; . /root/.hermes/.env; set +a; cd $DEST && nohup venv/bin/python bin/indexar.py kb.db corpus --embed > embed.log 2>&1 & echo 'embeddings en segundo plano: tail -f $DEST/embed.log'"
fi
echo "OK — probar: ssh $VPS '$DEST/venv/bin/python $DEST/bin/buscar.py $DEST/kb.db \"tu consulta\" --k 3'"
