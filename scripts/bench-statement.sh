#!/usr/bin/env bash
# Runs the parser on the Bankstatemently Open Benchmark (MIT) and compares transaction counts.
#   git clone --depth 1 https://github.com/bankstatemently/bank-statement-parsing-benchmark /tmp/bsb
#   scripts/bench-statement.sh /tmp/bsb
B=${1:?path to the benchmark clone}
for d in "$B"/datasets/*/bsb-*/; do
  id=$(basename "$d"); pdf="$d$id-statement.pdf"; [ -f "$pdf" ] || continue
  want=$(grep -o '"transactionCount": [0-9]*' "$d/statement-info.json" | grep -o '[0-9]*$')
  got=$(npx tsx scripts/test-statement.ts "$pdf" 2>&1 | grep -c '^[0-9][0-9]/')
  echo "$id expected $want got $got"
done
