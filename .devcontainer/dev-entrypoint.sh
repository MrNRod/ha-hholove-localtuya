#!/bin/bash
# Cache Python tools in a dedicated volume; refresh when requirements/Python change.
set -euo pipefail
cd /workspaces/ha-hholove-localtuya

venv_dir=/opt/hholove-localtuya-venv
ready_file=/tmp/hholove-localtuya-dev-ready
rm -f "$ready_file"
requirements_hash=$( { cat requirements_test.txt; python --version; } | sha256sum | cut -d ' ' -f 1)
if [[ ! -f "$venv_dir/.requirements-hash" ]] || [[ "$(cat "$venv_dir/.requirements-hash")" != "$requirements_hash" ]]; then
  python -m venv --clear "$venv_dir"
  "$venv_dir/bin/python" -m pip install -r requirements_test.txt
  printf '%s\n' "$requirements_hash" > "$venv_dir/.requirements-hash"
fi

npm ci --no-audit --no-fund
npm run build
touch "$ready_file"
exec sleep infinity
