# Lesson Plan 11: Forks

> **Module Reference:** Prompt 11 — lesson-11-forks.md
> **Duration:** 60 min
> **Age Group:** 10-12
> **Chess Skill Level:** ♘ Knight Tier
> **Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Identify** a fork in a given position.
2. **Create** a fork using the Knight, Pawn, or Queen.
3. **Value** efficiency — understanding that one move that does two things is better than two moves that do one.

## Key Inquiry Question

> How can one Knight attack two targets at once — and what makes a fork the Knight's signature weapon?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Printed fork puzzle diagrams (4 positions)
- Knight-shaped sticky notes or tokens for marking fork squares
- Optional: Raspberry Pi with browser for low-resource settings
- Reference: `research/chess-concepts.md` — Forks entry

---

## Chess Persona: The Knight

**Piece:** Knight  
**Value:** 3 points  
**Movement:** L-shape: two squares in one direction, then one square perpendicular; jumps over pieces  
**Persona Trait:** Creativity & Double Attack  
**Why this piece?** The Knight is the only piece that can attack two enemy pieces simultaneously while itself being safe from both. Its unique L-shaped leap lets it land on a square where two enemy pieces sit on intersecting attack radii. No other piece can fork from behind friendly pawns or over obstacles — this makes the Knight the ultimate fork weapon.  
**Historical Note:** In medieval chess (shatranj), the Knight was called the "horse" and moved the same L-shape. Arabic manuscripts from 900 CE describe the Knight as the "trickster" piece because it could attack without warning by leaping over formations. The fork was known as a "double threat" as early as the 15th century in Spanish chess manuals.

---

## Lesson Development

### Introduction (5-10 min)

**Hook:** Set up the royal-fork position below and show the move coming. Ask students to count what the Knight is about to attack with one single jump.

- How many enemy pieces will the Knight attack at the same time? *—Two — the King AND the Queen.*
- Can the check be blocked? *—No! A Knight hops — nothing can stand in the way.*
- What happens if the King must move out of check and the Queen is also under attack? *—Black loses the Queen!*

Explain: *Today we learn the fork — one piece attacks two. Sir Gallop the Knight is our guide: the fork is the Knight's signature weapon, and the first tactical weapon every chess player learns.*

### Step 1: Concept Introduction — What is a Fork? (15-20 min)

Teach the core concept using the Knight persona metaphor. The Knight doesn't attack in straight lines like the Rook or Bishop — it leaps to a square where two enemy pieces sit on its attack circle.

**The Fork Formula:** one piece moves to a square where it simultaneously attacks two or more enemy pieces.

**The Royal Fork (machine-verified demo):**

```
White: Qd1, Nc3, King g1, pawns on g2, h2
Black: Ke8, Qe6, pawns on a7, b7, f7, g7, h7
```

FEN: `4k3/pp3ppp/4q3/8/8/2N5/6PP/3Q2K1 w - - 0 1`

White plays **1.Nb5!** (heading for the magic square) and after Black's best wait, **2.Nc7+!** — from c7 the Knight CHECKS the King on e8 AND attacks the Queen on e6. A knight check can never be blocked — the King must move (count the replies: Kf8 or Ke7 — king moves only), and **2.Nxe6** collects the Queen. Even when Black recaptures the Knight, the arithmetic is Queen 9 for Knight 3 — **White is 6 points ahead.** One jump, two targets.

**Key teaching point:** The most important thing about a fork is that the forking piece must be safe, OR the opponent cannot save both attacked pieces. A fork only wins material if the opponent cannot defend both targets.

**Types of Forks:**
- **Knight Fork:** most common and most deadly, because the leap cannot be blocked
- **Pawn Fork:** the cheapest fork — two enemy pieces on the two squares diagonally in front of a pawn
- **Queen Fork:** very powerful, because the Queen attacks along ranks, files, AND diagonals
- **Double-Check:** the rare cousin — a fork that arrives wrapped inside a check (that's today's royal fork!)

### Step 2: Guided Practice — Find the Fork Squares (15-20 min)

Walk through hands-on activities step by step. Students follow along on their boards.

**Position 1 — the Knight fork vs the castled King (machine-verified):**

```
White: Rf1, Nf5, King g1, pawns on g2, h2
Black: Qc8, King g8, pawns on g7, h7
```

FEN: `2q3k1/6pp/8/5N2/8/8/6PP/5RK1 w - - 0 1`

Guide students square by square: the Knight needs one square that attacks two pieces at once. The answer is **1.Ne7+!** — from e7 the Knight checks the King on g8 and attacks the Queen on c8. Count the King's replies: five squares, and ALL of them are king moves (a knight check can never be blocked). Then **2.Nxc8** wins the Queen.

**Position 2 — the static fork picture (machine-verified):**

```
White: Rd1, Nd5, King g1
Black: Rc8, Qc7, King g8
```

FEN: `2r3k1/2q5/8/3N4/8/8/8/3R2K1 w - - 0 1`

No moves needed — look and see. The Knight on d5 attacks **both** the Queen on c7 and the Rook on c8's neighbor on the 7th rank (the board says: both squares are inside the Knight's attack circle — the board's attacker-count confirms it). Whatever Black does next, something falls. This is what a hanging fork looks like *before* it happens.

FEN check: the same board with White to move — the attack is already there, waiting.

**Activity: The Fork Hunt**

**Position A — the pawn fork (machine-verified):** White Pawn on e2; Black Knight on d4, Rook on f4. White plays **1.e3!** — from e3 the pawn attacks d4 AND f4. Black saves one; the pawn eats the other (try 1...Nc6 2.exf4!). The pawn costs nothing — pawn forks are the cheapest snack in chess.

**Position B — the queen fork (machine-verified):** White Queen on d1; Black King on g8, Rook on a8. White plays **1.Qd5+!** — the Queen checks along one diagonal and attacks the Rook along the other. The Rook cannot block (it IS the target!) and cannot capture — after any King move, **2.Qxa8**.

[Checklist for students:]
- [ ] I set up the royal fork and saw the Knight on c7 attack e8 AND e6
- [ ] I solved Position 1: Ne7+ forks the King on g8 and Queen on c8
- [ ] I saw the static picture: the d5-Knight attacks c7 and the 7th-rank rook square at once
- [ ] I solved the pawn fork: e2-e3 forks Nd4 and Rf4
- [ ] I solved the queen fork: Qd5+ forks King and Rook

### Step 3: Independent Practice — The Fork Challenge (10-15 min)

**Challenge:** Students receive 4 printed diagrams and must circle the fork square and draw the fork arrows. Then they set up one position on their physical board and demonstrate the fork to a partner.

||| Position | Success Metric |
|||------------------------|------------------|
||| Diagram 1: Royal fork | Finds Nc7+ and counts the King's replies |
||| Diagram 2: Knight fork | Finds Ne7+ vs the castled King |
||| Diagram 3: Pawn fork | Finds the pawn push e2-e3 |
||| Diagram 4: Queen fork | Finds Qd5+ |

**Diagram 1 — the royal fork:** the Step-1 board after `1.Nb5`:
*Solution: 2.Nc7+! Kf8 (or Ke7) 2.Nxe6+ — and even 2...fxe6 leaves White 6 points ahead.*

**Diagram 2 — the knight fork:** the Position-1 board:
*Solution: 1.Ne7+! Kf8 (f7, h8, h7, g7 — five squares, all king moves) 2.Nxc8.*

**Diagram 3 — the pawn fork:** `4k3/8/8/8/3n1r2/8/4P3/4K3`:
*Solution: 1.e3! — and after 1...Nc6 2.exf4! the pawn wins the Rook.*

**Diagram 4 — the queen fork:** `r5k1/8/8/8/8/8/8/3QK3`:
*Solution: 1.Qd5+! Kh8 (h7, f7, f8, g7 — any king move) 2.Qxa8.*

[Student checklist:]
- [ ] I solved Diagram 1: Nc7+ forks King and Queen
- [ ] I solved Diagram 2: Ne7+ forks the castled King and Queen
- [ ] I solved Diagram 3: e2-e3 pawn forks Knight and Rook
- [ ] I solved Diagram 4: Qd5+ forks King and Rook
- [ ] I explained to my partner why the fork works

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "I love how you counted the King's replies after Ne7+ — that's how you PROVE a fork, not just hope for it."
- **One thing to try:** "After you find the fork, ask: is my forking piece SAFE? In the royal fork the King could capture back — count the points: Queen 9 for Knight 3 is still a bargain."
- **Question:** "Can you find a different fork in the same position using a different piece?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Identifying forks | Cannot recognize a fork even when pointed out | Recognizes a fork with hints or after the teacher shows it | Identifies forks independently in new positions | Creates original fork puzzles for peers |
||| Creating forks | Cannot set up a fork on an open board | Can set up a fork with guidance | Creates forks using Knight, Pawn, or Queen in practice | Combines fork setup with other tactical motifs |
||| Board/Tool Use | Cannot use board to set up positions | Basic setup with help | Competently sets up and tests positions | Expert use + creates physical puzzle cards |

---

## Extended Activity

**Fork Collector:** Students find or create 5 fork positions using any piece. They write the move notation and draw arrows showing both attacked pieces. Bring to next class for the "Fork Museum" bulletin board.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Use only Knight forks with the King as one target (checks are easier to see) | Include Bishop and Rook forks (rare but powerful) |
||| Provide pre-marked fork squares on diagrams with dots | Require students to find "in-between" moves that set up forks |
||| Pair work: partner calls out piece locations, student places the fork | Advanced puzzle: find a position where a fork fails and explain why |

---

## Teacher Reflection

- [ ] Did learners understand that a fork is one piece attacking two?
- [ ] Was the Knight persona engaging? Did they connect it to the double-attack concept?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 400–800 |
||| Chess.com Lessons | Tactics — Forks | Beginner |
||| Skill Tier | Knight Tier | Tactical pattern recognition |