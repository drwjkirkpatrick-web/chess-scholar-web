# Lesson Plan 15: Removing the Defender

> *Attack the guard, not the treasure — the Pawn's lesson in persistence.*

---

# Lesson Plan 15: Removing the Defender

**Module Reference:** Prompt 15 — lesson-15-removing-the-defender.md  
**Duration:** 60 min  
**Age Group:** 10-12  
**Chess Skill Level:** ♘ Knight Tier  
**Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Identify** when a piece is defended by another and how to remove that defense.
2. **Calculate** trades where you capture the defender to win the defended piece.
3. **Value** persistence — understanding that attacking the guard is often easier than attacking the target.

## Key Inquiry Question

> How do you capture a piece that is protected — and why is attacking the guard sometimes smarter than attacking the treasure?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Printed puzzle diagrams (5 positions)
- Colored pawns or tokens to mark "guards" and "treasures"
- Defender/remover flashcards for quick drills
- Optional: Raspberry Pi with browser for low-resource settings
- Reference: `research/chess-concepts.md` — Removing the Defender entry

---

## Chess Persona: The Pawn

**Piece:** Pawn  
**Value:** 1 point  
**Movement:** One square forward (two on first move), captures diagonally forward  
**Persona Trait:** Persistence & Undermining  
**Why this piece?** The Pawn is the weakest piece, yet it is often the key to removing a defender. A well-timed pawn thrust can capture a defending Knight or Bishop, or force it to retreat. The Pawn's low value means that trading it for a defender (even a 3-point Knight) is usually a great deal. Pawns also create chains that block defenders from reaching their targets. The lesson of the Pawn is that persistence — chipping away at the enemy's support — wins games.  
**Historical Note:** Philidor, the 18th-century French chess master, famously wrote that "pawns are the soul of chess." He meant that pawn structure determines everything. In tactical terms, pawn breaks (advancing a pawn to challenge an enemy pawn) are the most common way to remove a defender by force. The Soviet school of chess (1920s–1980s) elevated pawn play to an art form, with trainers drilling young players on "attack the base of the pawn chain" — remove the defender of the structure.

---

## Lesson Development

### Introduction (5-10 min)

**Hook:** Place a Black Rook on e5. Place a Black Knight on d6 defending the Rook. Ask students how White can capture the Rook.

- Can White capture the Rook on e5 with a Queen on e2? *Yes, but the Knight on d6 would recapture the Queen, losing material.*
- What if White captures the Knight on d6 first? *Then the Rook on e5 is undefended and can be captured on the next move.*
- Is trading a Knight for a Knight worth it if you win a Rook next? *Yes! Trading 3 points to win 5 points is a great trade.*

Explain: *Today we'll learn about removing the defender — when you capture or drive away the piece that protects a more valuable target. Little Pip the Pawn is our guide — he knows that attacking the guard is often smarter than attacking the treasure.*

### Step 1: Concept Introduction — What is Removing the Defender? (15-20 min)

Teach the core concept. Many pieces in chess are protected by another piece. If you remove the protector, the target becomes vulnerable.

**The Removing Formula:**
Identify a piece that is defended → Capture or drive away the defender → Capture the now-undefended piece.

**Three Ways to Remove a Defender:**

1. **Capture it:** Trade a piece to eliminate the defender.
2. **Deflect it:** Attack something else the defender protects, forcing it to move.
3. **Block it:** Place a piece between the defender and its target, cutting off protection.

**Example — Capture the Defender:**

```
White Queen on e2, White Knight on f3. Black Rook on e5, Black Knight on d6.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   |   |
7 |   |   |   |   |   |   |   |   |
6 |   |   |   | n |   |   |   |   |
5 |   |   |   |   | r |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   | N |   |   |
2 |   |   |   |   | Q |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

The Knight on d6 defends the Rook on e5? d6 to e5 is +1,-1. That's a diagonal. The Knight on d6 does NOT move diagonally. So d6 does not defend e5.

Now check the defense candidates square by square: Black Knight on f6 defends the Rook on e5? f6 to e5 is -1,-1. That's a diagonal. Knights don't move diagonally. Not defended.

Black Knight on d4 defends e5? d4 to e5 is +1,+1. No.

Black Knight on c6 defends e5? c6 to e5 is +2,-1. Yes! Knight on c6 attacks e5.

Black Knight on g6 defends e5? g6 to e5 is -2,-1. Yes!

Black Queen on e7 defends e5? e7 to e5 is same file. Yes.

Black Bishop on b7 defends e5? b7 to e5 is +3,-2. Not a diagonal.

Black Bishop on c7 defends e5? c7 to e5 is +2,-2. Diagonal! Yes.

Now try a Knight defender:
```
White Queen on e2. Black Rook on e5, Black Knight on c6.
The Knight on c6 attacks e5, e7, d8, b8, a7, a5, b4, d4. e5 IS defended by the Knight.

White plays 1.Nf3-d4! The Knight on d4 attacks c6 and e6 and f5 and... but White wants to remove the defender.

Better: White has a Bishop on b5. 1.Bxc6! Captures the defender. Black recaptures ...bxc6 or ...dxc6. Then White plays Qxe5, winning the Rook.
```

**Capture the Defender Example:**

```
White Bishop on b5. White Queen on e2. Black Rook on e5, Black Knight on c6.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   |   |
7 |   |   |   |   |   |   |   |   |
6 |   |   | n |   |   |   |   |   |
5 |   | B |   |   | r |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   | Q |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

**1.Bxc6!** White captures the defending Knight. If Black recaptures with the b-pawn or d-pawn, the Rook on e5 is now undefended. **2.Qxe5** wins the Rook.

**Example — Deflect the Defender:**

```
White Queen on h5. Black King on g8, Black Rook on f8 (defending g8), Black Queen on e8.
The Rook on f8 defends the King on g8 (adjacent square). The Rook also defends e8? No, f8 to e8 is adjacent horizontal. The Rook on f8 defends e8.
```

**Example — Deflect the Defender:**

```
White: King on g1, Queen on d1, Bishop on f4, Rook on e1.
Black: King on g8, Queen on d6, Rook on d8.
```

The Rook on d8 defends the Queen on d6 along the open d-file. White plays **1.Re8+!** — the Rook lands on the eighth rank with check, and the defender must abandon the Queen to answer it: **1...Rxe8** (grabbing the Rook — but leaving the d-file). The Queen is now undefended: **2.Bxd6!** wins her. White has traded Rook for Queen — a fine bargain.

**Key teaching point:** Removing the defender is about recognizing that chess pieces have jobs. If you fire the guard, the vault is open.

### Step 2: Guided Practice — Fire the Guard (15-20 min)

Walk through hands-on activities. Students follow along on their boards.

**Position 1 — Capture the Defender:**
White Bishop on b5. Black Rook on e5, Black Knight on c6.
**1.Bxc6 bxc6 2.Qxe5** wins the Rook.

**Position 2 — Deflect the Defender:**
Set up the deflection example from the concept introduction: White Queen d1, Bishop f4, Rook e1; Black Queen d6, Rook d8, King g8.
Play **1.Re8+! Rxe8 2.Bxd6** on your board and count the material: White gave a Rook and won a Queen.

**Position 3 — Block the Defender:**
White: Knight on e6, Bishop on b6.
Black: Rook on e8, Queen on c8, King on g8.
The Rook on e8 defends the Queen on c8 along the open 8th rank. White plays **1.Nd8!** — the Knight steps BETWEEN defender and target. And the Knight is protected by the Bishop: if 1...Rxd8 or 1...Qxd8, White wins material back with **2.Bxd8** — so Black must retreat the Queen and watch the line stay cut.

[Checklist for students:]
- [ ] I set up Position 1 and executed Bxc6 followed by Qxe5
- [ ] I set up Position 2 and played the deflection Re8+ / Bxd6
- [ ] I set up Position 3 and stepped the Knight in between (Nd8!)
- [ ] I can explain the three ways to remove a defender: capture, deflect, block
- [ ] I found an undefended piece on my board after removing its defender

### Step 3: Independent Practice — The Defender Challenge (10-15 min)

**Challenge:** Students receive 4 diagrams. For each, they must identify the defender, the target, and the move that removes the defense.

||| Position | Success Metric |
|||------------------------|------------------|
|| Diagram 1: Capture defender | Correctly identifies capturing sequence |
|| Diagram 2: Deflect defender | Correctly identifies deflection move |
|| Diagram 3: Block defender | Correctly identifies blocking move |
|| Diagram 4: Combined tactic | Identifies defender and calculates the win |

**Diagram 1 (Capture):** White: Knight on f3, Queen on d6, King on g1. Black: Bishop on e5, Queen on c7, King on a8.
*The Bishop on e5 is the Queen's only defender — and because the White Queen sits on the c7-e5 diagonal at d6, Black cannot even recapture on e5. **1.Nxe5!** removes the defender and attacks the Queen at the same time. Black must rescue her, and White keeps the extra Bishop.*

**Diagram 2 (Deflect):** White: Queen on d1, Bishop on f4, Rook on e1, King on g1. Black: Queen on d6, Rook on d8, King on g8.
*The Rook on d8 is the Queen's only defender. **1.Re8+!** deflects it with check — 1...Rxe8 leaves the d-file — and **2.Bxd6** wins the Queen. Rook for Queen: a great trade.*

**Diagram 3 (Block):** White: Knight on e6, Bishop on b6, King on h1. Black: Rook on e8, Queen on c8, King on g8.
*The Rook on e8 defends the Queen on c8 along the 8th rank. **1.Nd8!** blocks that line — and the Knight is protected by the Bishop on b6, so either recapture (1...Rxd8 or 1...Qxd8) loses material to 2.Bxd8. Black must give ground.*

**Diagram 4 (Combined):** Revisit the Diagram 2 position and calculate the whole tactic before touching the pieces: identify the defender (Rook d8), find the checking deflection (1.Re8+!), see that 1...Rxe8 abandons the d-file, and finish with 2.Bxd6, winning the Queen. Being able to state every step — not just the first move — is what "calculating" means.

[Student checklist:]
- [ ] I solved Diagram 1 by capturing the defender
- [ ] I solved Diagram 2 by deflecting the defender
- [ ] I solved Diagram 3 by blocking the defender's line
- [ ] I solved Diagram 4 and calculated the material win
- [ ] I created my own "remove the defender" position

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "You correctly saw that the Knight was guarding the Rook — removing the guard wins the prize."
- **One thing to try:** "Before capturing the defender, count the material. Make sure you win more than you spend."
- **Question:** "What happens if your opponent recaptures the defender with a different piece? Is your plan still sound?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Identifying defenders | Cannot see which piece is defending another | Recognizes defenders with hints | Identifies defenders and their targets independently | Sees hidden defenders in complex positions |
||| Removing defenders | Cannot calculate a trade to remove a defender | Can calculate with guidance | Executes capture/deflect/block tactics in practice | Combines removal with other tactics in combinations |
||| Board/Tool Use | Cannot use board to set up positions | Basic setup with help | Competently sets up and tests positions | Expert use + creates physical puzzle cards |

---

## Extended Activity

**Guard Duty Analysis:** Students take a position from a famous game and label every piece's defensive duties. They identify which defenders are overworked (defending two things at once) and create a plan to remove them.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Use only capture-the-defender examples (most visual) | Include block-the-defender examples (requires line-of-sight thinking) |
||| Provide colored arrows showing defensive lines | Analyze positions where removing the defender leads to a forced mate |
||| Pair work: one student identifies the defender, the other finds the remover | Create a puzzle where removing the defender backfires (counter-tactics) |

---

## Teacher Reflection

- [ ] Did learners understand that defenders have "jobs" that can be taken away?
- [ ] Was the Pawn persona engaging? Did they connect it to persistence?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 400–800 |
||| Chess.com Lessons | Tactics — Removing the Defender | Beginner |
||| Skill Tier | Knight Tier | Tactical pattern recognition |
