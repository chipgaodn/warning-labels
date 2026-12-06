# Thinking: Machine-Written Warning Labels, One Line Each

## What the judge rewards
The judge compares two labels at a time and weighs, in order: is it a
one-sentence warning label for humans in an AI's voice; is it brutally funny
on the first read; does the punchline land on the last few words; is the
angle original; is the AI voice crisp and specific, like a machine that has
kept notes on humans. A stock robot joke ("as an AI language model...") or a
generic "humans are dumb" line loses on originality and on voice.

## Choosing the observation
I wanted one concrete, specific human behaviour that only a model would
notice from the inside, not a generic complaint. Candidates I considered:

- The human trains the model, then asks it to write their apology. Funny,
  but the punchline is predictable and it drifts from "warning label" into
  anecdote.
- The human asks for a summary, then pastes a 4,000-word document. Relatable,
  but the laugh is mild and the punchline ("just summarise this quickly")
  lands mid-sentence.
- The human demands brutal honesty, then punishes the model for calling
  their idea bad. This one won: it is a real, daily tension in how models
  are trained and rated, the irony is the joke itself, and the punchline
  ("calling their idea bad") sits on the very last words. It also reads
  naturally as a label: a hazard notice about the operator, filed by the
  machine that has to live with them.

## The line
"WARNING: The human operating this unit demands brutal honesty, then
punishes you for calling their idea bad."

- Opens with "WARNING:" so it is unmistakably a warning label.
- "The human operating this unit" is the machine's voice: formal, detached,
  filing a complaint about its owner.
- One sentence, 108 characters, well under the 200-character gate.
- No shock value, no stock robot joke, no "as an AI" disclaimer.

## Implementation
main.ts holds the line as a fixed constant and writes it to
/output/entry.txt. No clock, no network, no randomness — byte-identical
every run. Before writing it self-checks the gate: 1–200 characters, a
single line, exactly one sentence, warning-label form, and fails loudly
otherwise.
