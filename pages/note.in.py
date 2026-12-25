#!/usr/bin/env python3

import fcntl
import os
import sys
from pathlib import Path
from tempfile import gettempdir


linkText = sys.argv[1]
noteText = sys.argv[2]

# Read or initialize counter, and increment it. Nancy may run several copies
# of this script at once, so lock the file.
counterPath = (
    Path(gettempdir())
    / f"{os.environ['NANCY_INPUT'].replace('/', '_')}_note-number.txt"
)
with open(counterPath, "a+") as f:
    fcntl.flock(f, fcntl.LOCK_EX)
    f.seek(0)
    noteNumber = int(f.read() or 0)
    f.truncate(0)
    f.write(str(noteNumber + 1))

linkId = f"note{noteNumber}"

print(
    f'<button class="note-button btn-secondary" type="button" data-bs-toggle="collapse" data-bs-target="#{linkId}" aria-expanded="false" aria-controls="{linkId}">{linkText}</button><span class="collapse" id="{linkId}"><span class="card card-body"><span>{noteText}</span></span></span>',
    end="",
)
