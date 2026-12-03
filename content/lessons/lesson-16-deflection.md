# Lesson Plan 16: Deflection

> *Force the defender to choose — the Knight's lesson in precision.*

---

# Lesson Plan 16: Deflection

**Module Reference:** Prompt 16 — lesson-16-deflection.md  
**Duration:** 60 min  
**Age Group:** 10-12  
**Chess Skill Level:** ♘ Knight Tier  
**Tool:** Physical board + puzzles

---

## Learning Outcomes

By the end of this lesson, the learner should be able to:
1. **Identify** when a piece is overworked — defending two things at once.
2. **Create** a deflection by attacking one defended target to force the defender away.
3. **Value** precision — understanding that forcing the opponent to choose between two defenses creates an opening.

## Key Inquiry Question

> How do you make a piece choose between protecting two friends — and what happens when it can only save one?

---

## Resources

- Physical chess board (recommended) OR online board at lichess.org/learn
- Printed deflection puzzle diagrams (5 positions)
- Overworked-defender flashcards showing pieces with two "shields"
- Knight-shaped tokens for marking the deflecting attacker
- Optional: Raspberry Pi with browser for low-resource settings
- Reference: `research/chess-concepts.md` — Deflection entry

---

## Chess Persona: The Knight

**Piece:** Knight  
**Value:** 3 points  
**Movement:** L-shape: two squares in one direction, then one square perpendicular; jumps over pieces  
**Persona Trait:** Precision & Forcing Moves  
**Why this piece?** The Knight is the master of forking — attacking two squares at once. In deflection, the Knight's ability to attack two points simultaneously makes it the perfect piece to exploit an overworked defender. A Knight landing on a key square can attack both the defender and another target, forcing an impossible choice. The Knight's unique leap also means it can attack squares that no other piece can reach, making its deflections especially surprising.  
**Historical Note:** In the Romantic era of chess (1740–1870), players like Paul Morphy and Adolf Anderssen specialized in deflection sacrifices. Morphy's famous 1858 game against the Duke of Brunswick and Count Isouard features a Queen deflection that opens lines for a devastating mating attack. The Knight's role in these combinations was often as the "silent assassin" — arriving on a square that forces the defender to abandon its post.

---

## Lesson Development

### Introduction (5-10 min)

**Hook:** Place a Black Rook on c5. Place a Black Queen on c7 and a Black Bishop on a5. Ask students what the Rook is doing.

- How many pieces is the Rook on c5 defending? *Two — the Queen on c7 (along the c-file) and the Bishop on a5 (along the 5th rank). We say the Rook is **overworked**.*
- What happens if White trades a piece for the Queen on c7? *The Rook must recapture — and the moment it leaves the c-file, it can no longer do its other job.*
- What happens to the Bishop on a5 once the Rook leaves the 5th rank? *It becomes undefended!*

Explain: *Today we'll learn about deflection — when a piece is overworked, defending two things at once, and we force it to choose. Sir Leap the Knight is our guide — he lands on a square that attacks two targets, making the defender's job impossible.*

### Step 1: Concept Introduction — What is Deflection? (15-20 min)

Teach the core concept. Deflection is a tactic where you attack one of the things a defender protects, forcing the defender to move to save it. The other thing it was protecting becomes undefended.

**The Deflection Formula:**
Defender D protects Target A and Target B → Attack Target A → Defender moves to save Target A → Capture Target B.

**The Overworked Defender:**
A piece that defends two or more squares/pieces is overworked. It can only respond to one threat at a time.

**Example — Knight Deflection (capture the bigger shield):**

```
White: King on g1, Rook on a1, Knight on b5.
Black: King on h8, Rook on c5, Queen on c7, Bishop on a5.

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   | k |
7 |   |   | q |   |   |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 | b | N | r |   |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 | R |   |   |   |   |   | K |   |
```
FEN: `7k/2q5/8/bNr5/8/8/8/R5K1 w - - 0 1`

The Rook on c5 defends the Queen on c7 (c-file) and the Bishop on a5 (5th rank).
White plays **1.Nxc7!** — the Knight captures the Queen. The Rook must recapture, because a Knight is far too small a prize for a Queen:
- 1...Rxc7: the Rook has left both the c-file and the 5th rank. Now **2.Rxa5** wins the Bishop.
- If the Rook refuses to recapture, White simply **keeps the Queen** — a whole nine points for three.

Either way, the Rook could not protect both friends when the Knight came hunting.

**Example — Queen Deflection (with check):**

```
White Queen on e2, Knight on d7, Rook on a1, King on g1.
Black King on h8, Rook on e8, Queen on e5, Bishop on a8.

    a   b   c   d   e   f   g   h
8 | b |   |   |   | r |   |   | k |
7 |   |   |   | N |   |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   |   | q |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   | Q |   |   |   |
1 | R |   |   |   |   |   | K |   |
```
FEN: `b3r2k/3N4/8/4q3/8/8/4Q3/R5K1 w - - 0 1`

The Rook on e8 defends two pieces: the Queen on e5 (e-file) and the Bishop on a8 (8th rank).
White plays **1.Qxe5+!** — capturing the Queen **and giving check** (the e5–h8 diagonal points straight at the King; the quiet Knight on d7 guards the capture square, so the Queen is safe there).
Black must answer the check. The only tries are 1...Rxe5, 1...Kg8, or 1...Kh7:
- 1...Rxe5: the Rook takes back — and abandons the 8th rank. Now **2.Rxa8+** (check along the opened rank, thanks to Ra1) wins the Bishop.
- 1...Kg8 or 1...Kh7: the Queen steps off the Rook's file with **2.Qf6**, staying safe — and White is a **whole Queen up**, because the Rook never dared leave e8.

Traded Queens and a won Bishop: that is the price of an overworked Rook.

**Key teaching point:** Deflection is most powerful when the defender is protecting something critical — like a mating square or a back-rank escape. Forcing the defender away often leads to immediate disaster for the opponent.

### Step 2: Guided Practice — Force the Choice (15-20 min)

Walk through hands-on activities. Students follow along on their boards.

**Position 1:** White Knight on b5; Black Rook on c5, Queen on c7, Bishop on a5 (the Example 1 board).
**1.Nxc7! Rxc7 2.Rxa5** — as above. White wins the Queen and the Bishop for the Knight.

**Position 2:** White Queen on e2, Knight d7, Rook a1; Black King h8, Rook e8, Queen e5, Bishop a8 (the Example 2 board).
**1.Qxe5+! Rxe5 2.Rxa8+** — as above. Queens traded, White wins the Bishop.

**Position 3:** White King on g1, Knight on g5, Rook on h1; Black King on h8, Rook on f5, Queen on f7, Bishop on h5.
The Rook on f5 defends two pieces: the Queen on f7 (f-file) and the Bishop on h5 (5th rank) — overworked.
White plays **1.Nxf7+!** — check! The Knight wins the Queen:
- 1...Rxf7: the Rook has left the 5th rank. **2.Rxh5** wins the Bishop.
- 1...Kh7: **2.Rxh5+** still wins the Bishop (the Rook on h1 checks along the h-file).
Either way: Queen and Bishop for the Knight.

FEN: `7k/5q2/8/5rNb/8/8/8/6KR w - - 0 1`

[Checklist for students:]
- [ ] I set up Position 1 and saw how Nxc7 forces the Rook to choose
- [ ] I set up Position 2 and executed Qxe5+ Rxe5 followed by Rxa8+
- [ ] I set up Position 3 and calculated the material win
- [ ] I can explain what an "overworked defender" is
- [ ] I found an overworked defender in my own practice game

### Step 3: Independent Practice — The Deflection Challenge (10-15 min)

**Challenge:** Students receive 4 diagrams. For each, they must identify the overworked defender, the two things it defends, and the move that forces the impossible choice.

||| Position | Success Metric |
|||------------------------|------------------|
|| Diagram 1: Knight deflection | Correctly identifies overworked defender and winning move |
|| Diagram 2: Queen deflection | Correctly identifies what the defender abandons |
|| Diagram 3: Knight deflection with check | Correctly calculates the material win |
|| Diagram 4: No deflection | Explains why no defender is overworked |

**Diagram 1:** White Knight on b5; Black Rook on c5, Queen on c7, Bishop on a5 (the Example 1 board).
*Solution: 1.Nxc7! Rxc7 2.Rxa5 — White wins the Queen and the Bishop for the Knight.*

**Diagram 2:** White Queen on e2, Knight d7, Rook a1; Black King h8, Rook e8, Queen e5, Bishop a8 (the Example 2 board).
*Solution: 1.Qxe5+! Rxe5 2.Rxa8+ — Queens traded, White wins the Bishop. The Rook abandoned the 8th rank.*

**Diagram 3:** White King g1, Knight g5, Rook h1; Black King h8, Rook f5, Queen f7, Bishop h5 (the Position 3 board).
*Solution: 1.Nxf7+! After 1...Rxf7 2.Rxh5, or 1...Kh7 2.Rxh5+ — White wins Queen and Bishop for Knight.*

**Diagram 4:** White Knight on c3; Black Rook on e5, Queen on e7, Bishop on a4.
The Rook on e5 defends only the Queen on e7 — one job, not two. The Bishop on a4 is defended by nobody.
*No overworked defender — no deflection exists here. (Capturing 1.Nxa4 is simply a free Bishop, but nothing was deflected.)*

FEN: `7k/4q3/8/4r3/b7/2N5/8/6K1 w - - 0 1`

[Student checklist:]
- [ ] I identified the overworked defender in Diagram 1
- [ ] I wrote the correct move sequence for Diagram 2
- [ ] I identified what the defender abandons in Diagram 3
- [ ] I explained why Diagram 4 has no deflection
- [ ] I created an overworked defender position on my board

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "You correctly spotted that the Rook was defending two pieces — that's the key to finding a deflection."
- **One thing to try:** "After you deflect a defender, check if the undefended piece can escape before you capture it."
- **Question:** "What is the difference between deflection and removing the defender?"

---

## Assessment

||| Criteria | BE (Below Expectation) | AE (Approaching) | ME (Meets) | EE (Exceeds) |
|||----------|------------------------|-------------------|------------|--------------|
||| Identifying overworked defenders | Cannot see when a piece defends two things | Recognizes overwork with hints after setup | Identifies overworked defenders independently | Finds subtle overwork in complex middlegame positions |
||| Creating deflections | Cannot force a defender to choose | Can create deflections with guidance | Executes deflections winning material in practice | Combines deflection with discovered attacks and skewers |
||| Board/Tool Use | Cannot use board to set up positions | Basic setup with help | Competently sets up and tests positions | Expert use + creates physical puzzle cards |

---

## Extended Activity

**Overwork Analysis:** Students examine a famous game position and label every defensive duty. They identify which defenders are overworked and write a short paragraph explaining how to exploit it.

---

## Differentiation

||| For learners who need more support | For advanced learners |
|||-------------------------------------|----------------------|
||| Use only positions where the defender is on the same rank/file as both targets (easiest to see) | Include diagonal overwork where a Bishop or Queen defends two pieces on different diagonals |
||| Provide pre-marked defensive lines on diagrams | Study windmill and perpetual check combinations built on deflection |
||| Pair work: one student finds the defender, the other finds the target to attack | Create a puzzle where the deflection leads to a smothered mate |

---

## Teacher Reflection

- [ ] Did learners understand what an "overworked defender" is?
- [ ] Was the Knight persona engaging? Did they connect it to forking and forcing?
- [ ] Could learners complete the independent challenge?
- [ ] What would I change next time?

---

## Elo & Skill Cross-Reference

||| Framework | Strand | Level |
|||-----------|--------|-------|
||| USCF / FIDE | Tactics | 400–800 |
||| Chess.com Lessons | Tactics — Deflection | Beginner |
||| Skill Tier | Knight Tier | Tactical pattern recognition |
