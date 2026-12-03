# Lesson Plan 17: Decoys & Sacrifices

> *Lure the enemy into a trap — the Queen's lesson in courage.*

---

# Lesson Plan 17: Decoys & Sacrifices

**Module Reference:** Prompt 17 — lesson-17-decoys-sacrifices.md  
**Duration:** 60 min  
**Age Group:** 10-12  
**Chess Skill Level:** ♘ Knight Tier  
**Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Identify** when sacrificing a piece will lure the opponent into a trap.
2. **Calculate** a sacrifice that forces the King into a mating net.
3. **Value** courage — understanding that giving up material for a greater goal is the mark of a strong player.

## Key Inquiry Question

> When is giving away your most powerful piece the smartest move — and how do you know the sacrifice will pay off?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Printed sacrifice puzzle diagrams (5 positions)
- Decoy tokens (small coins or counters) to represent the "bait"
- Queen-shaped tokens for marking the sacrificed piece
- Optional: Raspberry Pi with browser for low-resource settings
- Reference: `research/chess-concepts.md` — Decoys & Sacrifices entry

---

## Chess Persona: The Queen

**Piece:** Queen  
**Value:** 9 points  
**Movement:** Combines Rook (ranks and files) and Bishop (diagonals)  
**Persona Trait:** Courage & Luring the Enemy  
**Why this piece?** The Queen is the most valuable piece, so sacrificing her is the ultimate act of courage in chess. When the Queen is offered as bait, the opponent almost always takes it — and that greed is their downfall. The Queen decoy is one of the most dramatic and memorable tactics in chess. It teaches students that short-term material loss can lead to long-term victory, and that psychology (the opponent's greed) is part of the game.  
**Historical Note:** The most famous Queen sacrifice in chess history is likely the "Immortal Game" of 1851, where Adolf Anderssen stunned Kieseritzky with **22.Qf6+!!** — giving his Queen so the Knight and Bishop could deliver mate (23.Be7#). In the "Opera Game" of 1858, Paul Morphy finished against the Duke of Brunswick and Count Isouard with **16.Qb8+!! Nxb8 17.Rd8#** — the Queen gives herself so the Rook can mate from behind. These games proved that the Queen's value is not in her points but in her power to destroy the opponent's position when given away at the right moment.

---

## Lesson Development

### Introduction (5-10 min)

**Hook:** Set up a position where White can sacrifice the Queen on h8. Ask students if they would give up their Queen.

- Would you trade your Queen for a Rook? *No — the Queen is worth 9, the Rook is worth 5.*
- What if giving up your Queen forced the enemy King into a corner where he can't escape? *Then maybe yes!*
- What is the difference between a sacrifice and a blunder? *A sacrifice gives up material for a specific purpose. A blunder just loses material for nothing.*

Explain: *Today we'll learn about decoys and sacrifices — when you intentionally give up a piece to lure the enemy into a trap. Queen Morgana is our guide — she knows that sometimes the most powerful move is to offer yourself as bait.*

### Step 1: Concept Introduction — What is a Decoy? (15-20 min)

Teach the core concept. A decoy is a sacrifice that lures an enemy piece (usually the King or Queen) to a square where it can be attacked or checkmated.

**The Decoy Formula:**
Sacrifice material → Enemy captures it → Enemy piece is now on a bad square → Follow-up attack wins or mates.

**Sacrifice vs. Blunder:**
- **Sacrifice:** You give up material FOR A REASON. You see the follow-up.
- **Blunder:** You lose material by accident. There is no plan.

**Example 1 — Queen Sacrifice into the Smothered Mate:**

```
White: King on g1, Queen on e6, Knight on h6.
Black: King on h8, Rook on f8, pawns on g7 and h7.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   | r |   | k |
7 |   |   |   |   |   |   | p | p |
6 |   |   |   |   | Q |   |   | N |
5 |   |   |   |   |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   |   | K |   |
```
FEN: `5r1k/6pp/4Q2N/8/8/8/8/6K1 w - - 0 1`

White plays **1.Qg8+!** — the Queen steps right next to the King, offering herself.
- The King cannot capture: the Knight on h6 guards g8.
- 1...Rxg8 is the **only** legal reply. The Rook buries itself on g8 — exactly where the Queen wanted it.

**2.Nf7#!** The smothered mate: the King is boxed in by his own Rook and pawns. The Queen is gone, the Rook is useless — that is the decoy's price tag.


**Example 2 — The Greek Gift (Bishop Sacrifice):**

```
White: King on g1, Queen on d1, Bishop on d3, Knight on f3, pawn on h4.
Black: King on g8, Queen on d8, Rook on f8, pawns on f7, g7 and h7.

    a   b   c   d   e   f   g   h
8 |   |   |   | q |   | r | k |   |
7 |   |   |   |   |   | p | p | p |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   |   |   |   |   |   |
4 |   |   |   |   |   |   |   | P |
3 |   |   |   | B |   | N |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   | Q |   |   | K |   |
```
FEN: `3q1rk1/5ppp/8/8/7P/3B1N2/8/3Q2K1 w - - 0 1`

White plays **1.Bxh7+!** (the Bishop's road d3–e4–f5–g6 is clear). The King must take: **1...Kxh7** — the King is decoyed onto a wounded square.
**2.Ng5+!** — check from the Knight (the h4-pawn guards the Knight, so 2...Qxg5?? 3.hxg5! just loses the Black Queen).
The King scurries: **2...Kg8** (or Kh8/Kg6 — every square meets a check — try them on your board), and **3.Qh5!** — White's pieces swarm the wounded King. White gave a Bishop for a Pawn and bought the whole attack.


**Example 3 — Queen Decoy into the Corridor Mate:**

```
White: King on g1, Queen on d5, Rook on d1, pawn on e6.
Black: King on h8, Rook on a8, Queen on d8, pawns on g7 and h7.

    a   b   c   d   e   f   g   h
8 | r |   |   | q |   |   |   | k |
7 |   |   |   |   |   |   | p | p |
6 |   |   |   |   | P |   |   |   |
5 |   |   |   | Q |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   | R |   |   | K |   |
```
FEN: `r2q3k/6pp/4P3/3Q4/8/8/8/3R2K1 w - - 0 1`

White plays **1.Qxd8+!** — the Queen trades herself for the Black Queen, and the check forces Black's Rook to recapture. **1...Rxd8** is the only legal move — the Rook has stepped onto the exact square White wanted.
**2.Rxd8#!** The Rook on d1 takes and delivers the corridor mate: f7 is sealed by the pawn on e6, and g7/h7 are Black's own pawns.

**Spot the fake:** a sacrifice with no follow-up is a blunder. If Black's h7-pawn still stands, **1.Qh8+?? is an illegal move** — the pawn blocks the Queen's road. Check the path before you "sacrifice".

**Key teaching point:** A sacrifice is only good if you see the follow-up. Before you give up material, ask: "What happens next?" The best sacrifices force the opponent to respond in a specific way.

### Step 2: Guided Practice — Lure the Enemy (15-20 min)

Walk through hands-on activities. Students follow along on their boards.

**Position 1 — Queen Sacrifice Decoy (Example 1 board):**
White: King g1, Queen e6, Knight h6. Black: King h8, Rook f8, pawns g7, h7.
**1.Qg8+! Rxg8 2.Nf7#** — the smothered mate, as above.

**Position 2 — Bishop Sacrifice Decoy, the Greek Gift (Example 2 board):**
White: King g1, Queen d1, Bishop d3, Knight f3, pawn h4. Black: King g8, Queen d8, Rook f8, pawns f7, g7, h7.
**1.Bxh7+! Kxh7 2.Ng5+ Kg8 3.Qh5!** — White gave a Bishop for a Pawn and owns the attack.

**Position 3 — Queen Decoy into the Corridor Mate (Example 3 board):**
White: King g1, Queen d5, Rook d1, pawn e6. Black: King h8, Rook a8, Queen d8, pawns g7, h7.
**1.Qxd8+! Rxd8 2.Rxd8#** — the Queen lures the Rook to d8, and the Rook on d1 detonates the back rank.

[Checklist for students:]
- [ ] I set up Position 1 and executed the Queen sacrifice decoy
- [ ] I set up Position 2 and executed the Greek Gift sacrifice
- [ ] I set up Position 3 and executed the Rook sacrifice decoy
- [ ] I can explain the difference between a sacrifice and a blunder
- [ ] I wrote down what the follow-up move would be after my own decoy idea

### Step 3: Independent Practice — The Sacrifice Challenge (10-15 min)

**Challenge:** Students receive 4 diagrams. For each, they must identify the decoy piece, the target square, and the follow-up attack.

||| Position | Success Metric |
|||------------------------|------------------|
|| Diagram 1: Queen decoy | Correctly identifies the follow-up mate |
|| Diagram 2: Bishop decoy | Correctly identifies the follow-up attack |
|| Diagram 3: Queen decoy | Correctly identifies the follow-up mate |
|| Diagram 4: No decoy | Explains why sacrificing here loses without compensation |

**Diagram 1:** White King g1, Queen e6, Knight h6; Black King h8, Rook f8, pawns g7, h7 (the Example 1 board).
*Solution: 1.Qg8+! Rxg8 2.Nf7# — the Queen sacrifice into the smothered mate.*

**Diagram 2:** White King g1, Queen d1, Bishop d3, Knight f3, pawn h4; Black King g8, Queen d8, Rook f8, pawns f7, g7, h7 (the Example 2 board).
*Solution: 1.Bxh7+! Kxh7 2.Ng5+ — the Greek Gift; after 2...Kg8 3.Qh5! the attack decides.*

**Diagram 3:** White King g1, Queen d5, Rook d1, pawn e6; Black King h8, Rook a8, Queen d8, pawns g7, h7 (the Example 3 board).
*Solution: 1.Qxd8+! Rxd8 2.Rxd8# — the Queen decoys the Rook onto a bad square.*

**Diagram 4:** White Queen on a1. Black King on g8, Black Rook on f8.
*No decoy — sacrificing the Queen on a1 for nothing has no follow-up.*

[Student checklist:]
- [ ] I identified the decoy move in Diagram 1
- [ ] I calculated the follow-up in Diagram 2
- [ ] I found the forced mate in Diagram 3
- [ ] I explained why Diagram 4 is just a blunder
- [ ] I created a decoy position on my own board

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "You correctly saw that sacrificing the Queen forces the Rook away, opening the back rank for mate."
- **One thing to try:** "Before you sacrifice, always calculate at least two moves ahead. Make sure the follow-up is really there."
- **Question:** "Why does the opponent almost always capture a sacrificed Queen? What does that tell us about chess psychology?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Identifying decoy opportunities | Cannot see when a sacrifice leads to a follow-up | Recognizes decoys with hints | Identifies decoy sacrifices independently | Creates original decoy combinations |
||| Calculating sacrifices | Cannot calculate past the capture | Calculates one move after the capture | Calculates two or more moves ahead, verifying the sacrifice works | Finds quiet (non-check) sacrifices that set up long-term traps |
||| Board/Tool Use | Cannot use board to set up positions | Basic setup with help | Competently sets up and tests positions | Expert use + creates physical puzzle cards |

---

## Extended Activity

**Sacrifice Journal:** Students find 3 famous sacrifices from chess history (e.g., Anderssen's Immortal Game, Morphy's Opera Game, Tal's games). They write the position, the sacrifice, and the follow-up in notation. They present one to the class.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Use only forced-mate decoys (the outcome is certain) | Include positional sacrifices where the compensation is long-term |
||| Provide pre-marked arrows showing the follow-up attack | Study Tal's games where he sacrificed material intuitively, calculating only that the King would be exposed |
||| Pair work: one student finds the decoy, the other verifies the follow-up | Create a puzzle where the "obvious" capture of a sacrificed piece leads to a hidden trap |

---

## Teacher Reflection

- [ ] Did learners understand that a sacrifice must have a purpose?
- [ ] Was the Queen persona engaging? Did they connect it to courage and luring?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 400–800 |
||| Chess.com Lessons | Tactics — Sacrifices | Beginner |
||| Skill Tier | Knight Tier | Tactical pattern recognition |
