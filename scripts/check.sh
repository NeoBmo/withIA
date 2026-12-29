#!/usr/bin/env bash
# Todo lo que se puede comprobar solo en este repo. El CI ejecuta este mismo archivo.
# Sin dependencias: basta Node.js y git.
set -euo pipefail
cd "$(dirname "$0")/.."

node scripts/check-docs.js
node --test scripts/*.test.js
