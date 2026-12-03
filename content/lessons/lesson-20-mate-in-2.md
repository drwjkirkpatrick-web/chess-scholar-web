# Lesson Plan 20: Mate in 2 Introduction

> *Think one move ahead — the Queen's lesson in foresight.*

---

# Lesson Plan 20: Mate in 2 Introduction

**Module Reference:** Prompt 20 — lesson-20-mate-in-2.md  
**Duration:** 70 min  
**Age Group:** 10-12  
**Chess Skill Level:** ♘ Knight Tier  
**Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Calculate** a forced mate in two moves.
2. **Explain** the concept of a "forcing move" — check, capture, or threat.
3. **Value** foresight — understanding that the best players see the future before it happens.

## Key Inquiry Question

> How do you force your opponent into a mate they cannot escape — and what is the difference between a threat and a forced win?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Printed mate-in-2 puzzle diagrams (6 positions)
- Timer for calculation drills
- Forcing-move flashcards: "Check," "Capture," "Threat"
- Queen-shaped tokens for marking the key attacker
- Optional: Raspberry Pi with browser for low-resource settings
- Reference: `research/chess-concepts.md` — Mate in 2 entry

---

## Chess Persona: The Queen

**Piece:** Queen  
**Value:** 9 points  
**Movement:** Combines Rook (ranks and files) and Bishop (diagonals)  
**Persona Trait:** Foresight & Thinking Ahead  
**Why this piece?** The Queen is the most powerful piece because she can operate on any line. In a mate-in-2 puzzle, the Queen is often the key piece because her versatility allows her to deliver check on the first move and cover escape squares on the second. The Queen teaches students that power without planning is wasted — even the strongest piece needs a forcing move to set up the win. This lesson is the bridge from single-move tactics to combination thinking.  
**Historical Note:** The concept of "mate in 2" as a puzzle form was formalized in the 19th century when chess composers began creating "problems" — artistic positions with a forced mate in a specific number of moves. The first official chess problem tournament was held in London in 1854. Composers like Samuel Loyd and Henry Dudeney created thousands of mate-in-2 problems that are still studied today. Modern chess trainers use mate-in-2 puzzles to build calculation discipline, forcing students to verify every enemy response.

---

## Lesson Development

### Introduction (5-10 min)

**Hook:** Show a position where White can force checkmate in exactly two moves. Ask students to find the first move.

- Can you see a checkmate right now? *No — Black has a defender or the King has an escape square.*
- What if you make a move that forces Black to respond in a specific way? *Then you can deliver mate on the next move.*
- What makes a move "forcing"? *A check, a capture, or a threat that the opponent cannot ignore.*

Explain: *Today we'll learn about mate in 2 — forcing your opponent into a position where they cannot escape checkmate. Queen Morgana is our guide — she knows that the best moves are the ones that limit the opponent's choices to exactly what you want.*

### Step 1: Concept Introduction — What is Mate in 2? (15-20 min)

Teach the core concept. A mate-in-2 puzzle means White (or Black) has a move that forces checkmate on the next move, no matter what the opponent does.

**The Mate-in-2 Formula:**
Move 1 (forcing move) → Opponent has only legal responses → Move 2 (checkmate against EVERY response).

**What Makes a Move "Forcing"?**

1. **Check:** The opponent MUST respond to the check. Their choices are limited.
2. **Capture:** The opponent loses material if they don't recapture. They are forced to respond.
3. **Threat:** The opponent faces an unstoppable threat (like mate in 1). They must stop it.

**Example — Mate in 2:**

```
White: King on g1, Queen on d5, Rook on e1.
Black: King on g8, Knight on f6, pawns on f7, g7 and h7.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   | k |   |
7 |   |   |   |   |   | p | p | p |
6 |   |   |   |   |   | n |   |   |
5 |   |   |   | Q |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   | R |   | K |   |
```
FEN: `6k1/5ppp/5n2/3Q4/8/8/8/4R1K1 w - - 0 1`

White to move and mate in 2.

**Move 1: 1.Qd8+!** — the Queen lands on d8 and checks along the open 8th rank. Count Black's legal answers — there is exactly ONE: the Knight must block on **e8** (1...Ne8). No capture can reach d8 (the King is not adjacent, and the Knight cannot move to d8 from f6), and the King has no flights (f7, g7, h7 are his own pawns; f8 sits on the checked rank).

**Move 2: 2.Qxe8#** — the Queen captures the blocking Knight and mates: f8 and h8 are covered along the now-open rank, and f7, g7, h7 are still the King's own pawns.

**Why this works:** the first move is a CHECK — the most forcing move there is. It leaves the defender ONE legal answer, and that answer walks into the capture. That is calculation: choose forcing moves until every branch ends in mate.

**Key teaching point:** In mate-in-2 puzzles, the first move is ALWAYS forcing. If the opponent has a choice of many responses, you must check EACH ONE to make sure mate follows. This is why mate-in-2 puzzles build calculation discipline.

### Step 2: Guided Practice — Count Every Response (15-20 min)

Walk through hands-on activities. Students follow along on their boards.

**Position 1 — Sacrifice + Decoy, Mate in 2:**

```
White: King on g1, Queen on a8, Rook on a1.
Black: King on h8, Rook on g8, pawns on f7, g7 and h7.

    a   b   c   d   e   f   g   h
8 | Q |   |   |   |   |   | r | k |
7 |   |   |   |   |   | p | p | p |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   |   |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 | R |   |   |   |   |   | K |   |
```
FEN: `Q5rk/5ppp/8/8/8/8/8/R5K1 w - - 0 1`

**1.Qxg8+!** The Queen takes the Rook with check. Count Black's legal answers — exactly one: **1...Kxg8** (she is undefended, and nothing else can interpose on an adjacent check). The King has been decoyed onto g8, where his own pawns now wall him in. **2.Ra8#** — the Rook arrives down the a-file with the back-rank mate.

**Position 2 — Check, Forced Block, Capture (a second key of the Example):**

```
White: King on g1, Queen on a5, Rook on e1.
Black: King on g8, Knight on f6, pawns on f7, g7 and h7.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   | k |   |
7 |   |   |   |   |   | p | p | p |
6 |   |   |   |   |   | n |   |   |
5 | Q |   |   |   |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   | R |   | K |   |
```
FEN: `6k1/5ppp/5n2/Q7/8/8/8/4R1K1 w - - 0 1`

This is the Example's position with the Queen moved back to a5 — and the SAME key still works: **1.Qd8+!** travels a5–b6–c7–d8, checks, and again the Knight has exactly one answer: **1...Ne8**, then **2.Qxe8#**. Puzzle composers call different first moves that both force the win "keys" and "tries" — the lesson is that the *idea* (check, force the block, eat the blocker) matters more than the square the Queen starts on.

**Position 3 — Find the Defense:**

```
White: King on g1, Queen on d5, Rook on f1.
Black: King on g8, Rook on f8, Knight on f6, pawns on f7, g7 and h7.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   | r | k |   |
7 |   |   |   |   |   | p | p | p |
6 |   |   |   |   |   | n |   |   |
5 |   |   |   | Q |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   | R | K |   |
```
FEN: `5rk1/5ppp/5n2/3Q4/8/8/8/5RK1 w - - 0 1`

Now give Black a Rook on f8 and try the same jump. **1.Qd8?** is not even a check — the Rook stands on the 8th rank — and **1...Rxd8!** simply wins the Queen (the Rook guards d8 along the rank). ONE defender erases the whole combination. Split the class: one side hunts for the mate, the other proves Black is safe after 1...Rxd8 — no White move mates.

**Forcing-move reminders** — the three ways move 1 forces:
1. **Check** — the defender's replies collapse to a handful (here: exactly one).
2. **Capture** — the defender usually must recapture.
3. **Threat** — an unstoppable threat (like mate-in-1) must be stopped.

**Key teaching point:** In mate-in-2 puzzles, every legal response must be counted and answered. This is called "calculation" — seeing the future before it happens.

[Checklist for students:]
- [ ] I set up Position 1 and verified that Kxg8 is the ONLY response to Qxg8+
- [ ] I set up Position 2 and verified that Ne8 is the ONLY response to Qd8+
- [ ] I played the defense in Position 3 and confirmed Black survives 1...Rxd8
- [ ] I can explain what a "forcing move" is
- [ ] I checked at least two possible Black responses before declaring "mate in 2"
### Step 3: Independent Practice — The Mate-in-2 Challenge (10-15 min)

**Challenge:** Students receive 4 diagrams. For each, they must write the first move and the mating move, and verify that Black has no defense.

|| Position | Success Metric |
||------------------------|------------------|
|| Diagram 1: Check + forced block | Writes 1.Qd8+ Ne8 2.Qxe8# and counts Black's ONE reply |
|| Diagram 2: Sacrifice + decoy | Writes 1.Qxg8+ Kxg8 2.Ra8# |
|| Diagram 3: Find the defense | Explains why 1.Qd8? loses the Queen to Rxd8 |
|| Diagram 4: NOT mate in 2 | Shows 1.Qh8+ is illegal and 1.Re8+ runs into Nxe8 |

**Diagram 1:** White King g1, Queen d5, Rook e1; Black King g8, Knight f6, pawns f7, g7, h7 (the Example board).
*Solution: 1.Qd8+! Ne8 (forced) 2.Qxe8#.*

**Diagram 2:** White King g1, Queen a8, Rook a1; Black King h8, Rook g8, pawns f7, g7, h7 (the Position 1 board).
*Solution: 1.Qxg8+! Kxg8 2.Ra8#.*

**Diagram 3:** White King g1, Queen d5, Rook f1; Black King g8, Rook f8, Knight f6, pawns f7, g7, h7 (the Position 3 board).
*Solution — for the DEFENDER: White has no mate in 2. 1.Qd8? Rxd8! — the Rook guards d8 and blocks the rank. Sometimes the winning side is Black.*

**Diagram 4:** White King g1, Queen h5, Rook e1; Black King g8, Knight f6, pawns f7, g7, h7.
*NOT mate in 2: 1.Qh8+?? is illegal (his own h7-pawn blocks the road) and 1.Re8+?? runs into Nxe8 — the Knight eats the Rook. No forced mate exists.*

[Student checklist:]
- [ ] I wrote the correct move pair for Diagram 1
- [ ] I wrote the correct move pair for Diagram 2
- [ ] I defended Diagram 3 for Black
- [ ] I identified Diagram 4 as NOT mate in 2 and explained why
- [ ] I created my own mate-in-2 position

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "You calculated every response to Qd8+ and confirmed that Qxe8# works — that's real calculation!"
- **One thing to try:** "When you think you have mate in 2, ask a partner to play the defender and try to find a way out. If they escape, your puzzle needs work."
- **Question:** "What is harder: solving a mate-in-1 puzzle or a mate-in-2 puzzle? Why does adding one move make it so much harder?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Calculating mate in 2 | Cannot see past the first move | Sees first move but misses some opponent responses | Correctly calculates mate in 2 against all legal responses | Creates original mate-in-2 puzzles and verifies them |
||| Explaining forcing moves | Cannot explain what makes a move forcing | Explains checks but not captures or threats | Clearly explains checks, captures, and threats as forcing moves | Distinguishes between forcing moves and quiet moves |
||| Board/Tool Use | Cannot use board to set up positions | Basic setup with help | Competently sets up and tests positions | Expert use + creates physical puzzle cards |

---

## Extended Activity

**Mate-in-2 Composer:** Students compose their own original mate-in-2 puzzle. It must have a forcing first move and mate against all legal Black responses. They test it on a partner. If the partner finds a defense, they revise the puzzle.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Use only check-sacrifice mates (the first move is always check, easiest to see) | Include quiet-move mates where the first move is a non-check threat |
||| Provide a flowchart: "Does the first move give check? → What can the defender do? → Is the second move mate?" | Study famous composed mate-in-2 problems from Loyd or Reti |
||| Pair work: one student plays White, the other plays Black and tries to escape | Create a mate-in-2 problem using only 4 pieces |

---

## Teacher Reflection

- [ ] Did learners understand that mate in 2 requires checking all opponent responses?
- [ ] Was the Queen persona engaging? Did they connect it to foresight?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 400–800 |
||| Chess.com Lessons | Tactics — Checkmate Patterns | Beginner-Intermediate |
||| Skill Tier | Knight Tier | Transition to calculation |
