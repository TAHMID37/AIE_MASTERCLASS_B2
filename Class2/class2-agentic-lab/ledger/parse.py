"""Reading the call log.

The log is JSON Lines: one JSON object per line, one line per LLM call.
Real logs are messy. Lines get truncated, people paste blank lines, a
deploy writes half a record. A parser that dies on line 3,000 of a
10,000-line log is useless.
"""
import json
from dataclasses import dataclass


@dataclass
class Call:
    model: str
    in_tokens: int
    out_tokens: int
    finish_reason: str
    day: str          # YYYY-MM-DD


def read_calls(path: str) -> list[Call]:
    calls = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            row = json.loads(line)
            calls.append(
                Call(
                    model=row["model"],
                    in_tokens=int(row["in_tokens"]),
                    out_tokens=int(row["out_tokens"]),
                    finish_reason=row.get("finish_reason", "stop"),
                    day=row["day"],
                )
            )
    return calls
