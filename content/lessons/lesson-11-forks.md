# Lesson Plan 11: Forks

> *One piece attacks two — the Knight's signature move and the first tactical pattern every chess player must know.*

---

# Lesson Plan 11: Forks

**Module Reference:** Prompt 11 — lesson-11-forks.md  
**Duration:** 60 min  
**Age Group:** 10-12  
**Chess Skill Level:** ♘ Knight Tier  
**Tool:** Physical board + puzzles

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
- Printed fork puzzle diagrams (5 positions)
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

**Hook:** Set up a position on the demonstration board where a White Knight on d5 simultaneously attacks the Black Queen on c7 and the Black King on e7. Ask students to count how many enemy pieces the Knight threatens.

- How many enemy pieces is the Knight attacking at the same time? *Two — the Queen and the King.*
- Can the King capture the Knight if it is protected? *No, because the King cannot move into check.*
- What happens if the King must move out of check and the Queen is also attacked? *Black loses the Queen!*

Explain: *Today we'll learn about forks — the Knight's signature weapon — using Sir Gallop the Knight as our guide. A fork is when one piece attacks two enemy pieces at once. It's like killing two birds with one stone, except in chess we win two points with one move.*

### Step 1: Concept Introduction — What is a Fork? (15-20 min)

Teach the core concept using the Knight persona metaphor. The Knight doesn't attack in straight lines like the Rook or Bishop — it leaps to a square where two enemy pieces sit on its attack circle.

**The Fork Formula:** One piece moves to a square where it simultaneously attacks two or more enemy pieces.

**The Knight Fork Geometry:**

```
White Knight on d5 forks Black King on e7 and Black Queen on c7:

    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   |   |
7 |   |   | q |   | k |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   | N |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

**Key teaching point:** The most important thing about a fork is that the forking piece must be safe, OR the opponent cannot save both attacked pieces. A fork only wins material if the opponent cannot adequately defend both targets.

**Types of Forks:**
- **Knight Fork:** Most common and most deadly because the Knight jumps and cannot be blocked
- **Pawn Fork:** Two enemy pieces on diagonally adjacent squares in front of a pawn
- **Queen Fork:** Very powerful because the Queen attacks along ranks, files, AND diagonals
- **Double Check Fork:** A discovered check that also creates a fork — extremely rare and always winning

### Step 2: Guided Practice — Find the Fork Squares (15-20 min)

Walk through a hands-on activity step by step. Students follow along on their boards.

**Position 1:** Place a White Knight on f5 and the White King on g1. Black has a King on g8 and a Queen on c8. Can the Knight fork both?

```
White to move.
White King on g1, White Knight on f5.
Black King on g8, Black Queen on c8.
```

Guide students square by square: the Knight needs one square that attacks two pieces at once. The answer is **Ne7+**! From e7 the Knight checks the King on g8 and attacks the Queen on c8 at the same time. The King must step out of check, and the Knight captures the Queen on the next move. One jump, two targets — that is a fork.

**Activity: The Fork Hunt**

Set up each position on your board and find the fork:

**Position A:** White Knight on d5 forks Black Queen on c7 and Black Rook on e7. Show students how Nd5 simultaneously attacks both pieces. The Queen and Rook are on adjacent squares along the 7th rank, and the Knight sits between them on the 5th rank.

```
    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   |   |
7 |   |   | q |   | r |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   | N |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

**Position B:** White Pawn on e2. Black Knight on d4, Black Rook on f4. White plays e2-e3 — from e3 the pawn attacks the Knight on d4 and the Rook on f4 at the same time. From e2 it attacked only d3 and f3; one step forward and it hits two pieces. That's a pawn fork!

[Checklist for students:]
- [ ] I set up Position A and saw the Knight on d5 attack both c7 and e7
- [ ] I set up Position B: White pawn e2-e3 forking Nd4 and Rf4
- [ ] I found a new fork square on my own board by placing a Knight randomly and looking for two enemy pieces
- [ ] I can name the three pieces that fork most often: Knight, Pawn, Queen

### Step 3: Independent Practice — The Fork Challenge (10-15 min)

**Challenge:** Students receive 3 printed diagrams and must circle the fork square and draw the fork arrow. Then they set up one position on their physical board and demonstrate the fork to a partner.

||| Position | Success Metric |
|||------------------------|------------------|
|| Diagram 1: Knight fork | Correctly identifies fork square |
|| Diagram 2: Pawn fork | Correctly identifies pawn push |
|| Diagram 3: Queen fork | Correctly identifies alignment |

**Diagram 1 — Knight Fork:**
White Knight on d1. Black King on g4, Black Queen on c4. Ne3+ forks King and Queen! From e3 the Knight attacks g4 (King) and c4 (Queen).

```
    a   b   c   d   e   f   g   h
8 |   |   |   |   |   |   |   |   |
7 |   |   |   |   |   |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   |   |   |   |   |   |
4 |   |   | q |   |   |   | k |   |
3 |   |   |   |   | N |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

**Diagram 2 — Pawn Fork:**
White Pawn on e2. Black Knight on d4, Black Bishop on f4. White plays e2-e3 and the pawn on e3 attacks d4 and f4.

**Diagram 3 — Queen Fork:**
White Queen on d1. Black King on g8, Black Rook on a8. White plays Qd5+! The Queen on d5 checks the King on g8 along one diagonal and attacks the Rook on a8 along the other. The Rook cannot block or capture, so the King must step aside — and White wins the Rook.

```
    a   b   c   d   e   f   g   h
8 | r |   |   |   |   |   | k |   |
7 |   |   |   |   |   |   |   |   |
6 |   |   |   |   |   |   |   |   |
5 |   |   |   | Q |   |   |   |   |
4 |   |   |   |   |   |   |   |   |
3 |   |   |   |   |   |   |   |   |
2 |   |   |   |   |   |   |   |   |
1 |   |   |   |   |   |   |   |   |
```

[Student checklist:]
- [ ] I solved Diagram 1: Ne3+ forks King on g4 and Queen on c4
- [ ] I solved Diagram 2: e2-e3 pawn forks Knight on d4 and Bishop on f4
- [ ] I solved Diagram 3: Qd5+ forks King on g8 and Rook on a8
- [ ] I explained to my partner why the fork works
- [ ] I tried to find a fork in my own game position

### Step 4: Sharing & Feedback (5-10 min)

Learners present their solutions or discuss positions. Use the critique framework:
- **What's working:** "I love how you spotted that the Knight on e3 attacks two squares at once — that's the geometric thinking we need!"
- **One thing to try:** "After you find the fork, check if your forking piece is safe. What if Black had a bishop defending that square?"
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
