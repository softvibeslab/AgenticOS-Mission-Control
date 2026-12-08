#!/usr/bin/env python3
"""Run as root on the VPS. Online SQLite backup + restore verification, 7-day rotation."""
import datetime
import os
from pathlib import Path
import sqlite3
import tempfile

os.umask(0o077)
root = Path('/opt/agenticos-main')
source = root / 'shared/data/agenticos.db'
out = root / 'backups/database'
out.mkdir(parents=True, exist_ok=True, mode=0o700)
now = datetime.datetime.now(datetime.timezone.utc)
target = out / (now.strftime('%Y%m%dT%H%M%S') + '.db')
with sqlite3.connect(f'file:{source}?mode=ro', uri=True) as src, sqlite3.connect(target) as dst:
    src.backup(dst)
    assert dst.execute('PRAGMA integrity_check').fetchone()[0] == 'ok'
    count = dst.execute('SELECT count(*) FROM "user"').fetchone()[0]
with tempfile.TemporaryDirectory(prefix='restore-check-', dir=out) as tmp:
    with sqlite3.connect(target) as backup, sqlite3.connect(Path(tmp) / 'restored.db') as restored:
        backup.backup(restored)
        assert restored.execute('PRAGMA integrity_check').fetchone()[0] == 'ok'
        assert restored.execute('SELECT count(*) FROM "user"').fetchone()[0] == count
for old in out.glob('*.db'):
    if old.stat().st_mtime < now.timestamp() - 7 * 86400:
        old.unlink()
print('AgenticOS: respaldo y restauración verificados.')
