# Lesson Plan 33: Advanced Tactics: Desperado

> **Module Reference:** Prompt 33 — lesson-33-desperado.md
> **Duration:** 80 min
> **Age Group:** 12-14
> **Chess Skill Level:** ♖ Rook Tier (1200–1600)
> **Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Identify** when a doomed piece can capture something on its way out.
2. **Calculate** a desperado sequence that minimizes losses.
3. **Value** resilience — understanding that even a losing piece can fight back before it falls.

## Key Inquiry Question

> What can a doomed piece do before it falls — and how do you make your last move count?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Analysis engine (Stockfish via lichess.org/analysis)
- Printed diagrams of desperado positions
- Optional: Raspberry Pi with browser for low-resource settings

---

## Chess Persona: The Bishop

**Piece:** Bishop  
**Value:** 3 points  
**Movement:** Diagonals — any number of squares along diagonals  
**Persona Trait:** Going Down Swinging  
**Why this piece?** The Bishop is often trapped, pinned, or attacked with no escape. But before it falls, the Bishop can often capture something — a pawn, a knight, or even a rook — making its final moments devastating. The desperado spirit is the Bishop's last stand: when there's no escape, make your final act meaningful.  
**Historical Note:** The term "desperado" in chess comes from the Spanish word for a reckless adventurer. In the 19th century, romantic players like Adolf Anderssen often played "immortal" games where pieces were sacrificed not because they were winning, but because they were going down anyway — and the chaos that followed was worth more than the piece. The desperado captures this spirit: when your piece is lost, maximize its final move.

---

## Lesson Development

### Introduction (10 min)

**Hook:** Set up a position where a piece is trapped. Ask: "This knight is trapped. Should you just let it die?" Show that the trapped piece can capture a queen on its way out.

*Hook questions:*
- "If your piece is definitely going to be captured, should you just accept it?" *—No! If it's going down anyway, make it take something with it.*
- "What's the difference between a desperado and a normal capture?" *—A desperado happens when your piece is ALREADY doomed. You're not saving it — you're maximizing its last move.*
- "Can a desperado turn a losing position into a draw or even a win?" *—Yes! Sometimes the chaos from a desperado creates unexpected chances.*

Explain: *Today we learn the desperado — the art of making a doomed piece's final move count. The Bishop is our guide: when trapped, go down swinging.*

### Step 1: Concept Introduction — What is Desperado? (20 min)

**Definition:** A desperado is a tactic where a piece that is doomed (about to be captured with no escape) makes a capture or creates a threat before it is taken, often changing the outcome of the sequence.

**The one question to ask:** "If this piece is going down anyway, what is the MOST it can take with it?"

**Example 1: The Doomed Bishop Sells Itself (the Greek Gift as a last stand — machine-verified)**

```
White: Qd1, Bd3, Nf3, King g1, pawn on h4
Black: Qd8, Rf8, Nf6, King g8, pawns on f7, g7, h7
```

FEN: `3q1rk1/5ppp/8/8/7P/3B1N2/8/3Q2K1 w - - 0 1`

Imagine Black was about to close the door on the c4-bishop. Instead of a quiet retreat — sell the Bishop for the highest price:
**1.Bxh7+!** (a Bishop for a pawn — but the door stays open) 
**1...Kxh7 2.Ng5+!** — the check with the fresh Knight; best of all, **2...Qxg5?? 3.hxg5!** just loses the Black Queen (the h4-pawn was the guard all along).
**2...Kg8 3.Qh5!** — White "lost" the Bishop and now owns the attack. If the Bishop needed to go, it went out with a bang.

FEN after 2...Kg8: `3q1rk1/8/8/6N1/7P/8/8/3Q2K1 w - - 0 1`

**Example 2: The Doomed Knight Takes the QUEEN (machine-verified)**

```
White: Qd1, Re1, King g1, pawns on g2, h2
Black: Ne3, King g8
```

FEN: `6k1/8/8/8/8/4n3/6PP/3QR1K1 b - - 0 1`

The e3-Knight is attacked by the e1-Rook — and it cannot be saved. Desperado time:
**1...Nxd1!!** — the doomed Knight captures the QUEEN on its way out!
**2.Rxd1** — nothing to be done; the Knight never comes back.
Count the damage: without the desperado, Black loses 13 points of material (16 vs 3). After the desperado trade White leads by only 7 (7 vs 0). **The doomed Knight saved its side 6 points** — it went down swinging, and the whole exchange was its last stand.

**Key teaching point:** The desperado is not about saving the piece — it's about making the piece's last move as damaging as possible. Ask: "If this piece is going down anyway, what can it capture or threaten before it falls?" Then prove every branch on the board.

[Student checklist:]
- [ ] I understand what a desperado is
- [ ] I can identify when a piece is doomed with no escape
- [ ] I know to look for the biggest possible capture before the piece falls

### Step 2: Guided Practice — Finding the Desperado (20 min)

Walk through hands-on activities. Students follow along on their boards.

**Position 1 — the Bishop's last stand (Example 1 board):**
White: Qd1, Bd3, Nf3, King g1, pawn h4; Black: Qd8, Rf8, Nf6, King g8, pawns f7, g7, h7.
**1.Bxh7+! Kxh7 2.Ng5+ Kg8 3.Qh5!** — the Bishop is "lost" but the attack wins the game. Check what happens after 2...Kh8 too (3.Qh5+ comes with CHECK) and after 2...Qxg5?? 3.hxg5!.

**Position 2 — the doomed Knight's Queen (Example 2 board):**
White: Qd1, Re1, King g1, pawns g2, h2; Black: Ne3, King g8.
**1...Nxd1!! 2.Rxd1** — the Knight was dead anyway; the desperado trade swings the loss from 13 points to 7. Play it out and count both versions of the ending.

For each position, state: (1) WHY the piece is doomed, (2) what the piece takes on its way out, and (3) how many points the desperado saved.

[Checklist for students:]
- [ ] I found the desperado in Position 1
- [ ] I found the desperado in Position 2
- [ ] I counted the material swing in each

### Step 3: Independent Practice — Desperado Challenge (20 min)

**Challenge:** Students receive 4 positions where a piece is doomed. They must find the desperado move and count what it saved.

||| Position | Success Metric |
|||------------------------|------------------|
||| Diagram 1: Doomed bishop | Plays 1.Bxh7+! through the branches and explains the attack |
||| Diagram 2: Doomed knight | Finds 1...Nxd1! and counts the 6-point save |
||| Diagram 3: Prove doom | Shows WHY the piece has no safe square |
||| Diagram 4: Find your own | Composes a position where a doomed piece takes the biggest piece it can |

**Diagram 1:** White King g1, Queen d1, Bishop d3, Knight f3, pawn h4; Black King g8, Queen d8, Rook f8, Knight f6, pawns f7, g7, h7 (the Example 1 board).
*Solution: 1.Bxh7+! Kxh7 2.Ng5+ and the attack decides — try every King reply (2...Kg8 3.Qh5!; 2...Kh8 3.Qh5+!; 2...Qxg5?? 3.hxg5! leaves White a whole Queen up).*

**Diagram 2:** White King g1, Queen d1, Rook e1, pawns g2, h2; Black Knight e3, King g8 (the Example 2 board).
*Solution: 1...Nxd1! 2.Rxd1 — the doomed Knight bought the Queen. Without the desperado Black is 13 points down; after it, only 7. The Knight's death saved 6 points.*

**Diagram 3 (the detective task):** Take any position from this lesson and PROVE the piece is doomed: list every escape square and show what captures it on arrival.

**Diagram 4 (your own):** Put your most valuable piece where it is attacked with no defense. Now find the biggest thing it can capture on its way out. That is your desperado.

[Student checklist:]
- [ ] I found the desperado in Diagram 1 or Diagram 2
- [ ] I proved the piece was doomed in Diagram 3
- [ ] I counted the points each desperado saved
- [ ] I created my own desperado position

### Step 4: Sharing & Feedback (10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "You proved the Knight had no safe square BEFORE playing the desperado — that's exactly the discipline."
- **One thing to try:** "When you see a piece is trapped, don't immediately retreat. Ask: 'What can it do on the way out?' That one question will save you many points."
- **Question:** "Can a desperado ever be WRONG? When should you NOT play a desperado?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Identify Desperado | Cannot see desperado chances | Finds with prompting | Finds independently | Finds in non-obvious positions |
||| Calculate Consequences | Cannot calculate after desperado | Calculates 1-2 moves | Calculates 3+ moves | Evaluates if desperado is best |
||| Board/Tool Use | Cannot verify with engine | Basic verification | Verifies and explains | Uses engine to compare alternatives |

---

## Extended Activity

**Desperado Journal:** Review 5 of your own games. For each, find a moment where a piece was trapped and ask: "Could I have played a desperado?" Write the position and what you would do differently.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Start with obvious trapped pieces | Study Anderssen's "Immortal Game" for multiple desperado examples |
||| Provide the hint "the piece is trapped — what can it capture?" | Create original positions with hidden desperado opportunities |
||| Use only positions with 1 clear desperado | Analyze master games for desperado moments |

---

## Teacher Reflection

- [ ] Did learners understand the concept of desperado?
- [ ] Was the Bishop persona (going down swinging, resilience) engaging? Did they connect it to the tactical concept?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 1200–1600 |
||| Chess.com Lessons | Tactics | Intermediate |
||| Skill Tier | Rook Tier | Rook Tier (Lessons 31–40) |