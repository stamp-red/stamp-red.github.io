// STAMP mathematical foundations, private review edition, 28 December 2026.
window.papers = [
  {
    "id": "I",
    "title": "How Much of a Log Must a Counter Remember?",
    "topic": "Log retention",
    "pdf": "papers/STAMP-I-Log-Retention.pdf",
    "audit": "papers/STAMP-I-Log-Retention-Audit.pdf",
    "pages": 43,
    "auditPages": 21,
    "question": "If two counters agree today, will they agree after the next entry?",
    "example": "Two logs hold three entries each. In one, the oldest entry is marked. In the other, the newest is marked. Add an unmarked entry to each and drop the oldest. One count falls to zero. The other stays at one.",
    "highlight": "3.2",
    "results": [
      {
        "kind": "Lemma",
        "number": "1.2",
        "title": "Suffix law",
        "chapter": "A retention contract",
        "page": 3,
        "printed": 1,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "1.3",
        "title": "Exact criterion for joining reduced words",
        "chapter": "A retention contract",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "1.4",
        "title": "Universal criterion for the word operation",
        "chapter": "A retention contract",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "1.5",
        "title": "The weaker count condition",
        "chapter": "A retention contract",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.1",
        "title": "A suffix inclusion and an equality test",
        "chapter": "Filtering before and after eviction",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.2",
        "title": "Total discrepancy across budgets",
        "chapter": "Filtering before and after eviction",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "2.3",
        "title": "Largest possible count change",
        "chapter": "Filtering before and after eviction",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "2.4",
        "title": "Feasibility on a prescribed collection",
        "chapter": "Filtering before and after eviction",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Lemma",
        "number": "3.1",
        "title": "Minimality by continuation",
        "chapter": "The minimum online state",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.2",
        "title": "Exact profile criterion",
        "chapter": "The minimum online state",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.3",
        "title": "Update without reconstructing a queue",
        "chapter": "The minimum online state",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "3.4",
        "title": "Shortest distinguishing length and exact reset",
        "chapter": "The minimum online state",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "3.5",
        "title": "Sharp turn bounds",
        "chapter": "The minimum online state",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "3.6",
        "title": "Selecting cuts",
        "chapter": "The minimum online state",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "3.7",
        "title": "Monotonicity under an enlarged type set",
        "chapter": "The minimum online state",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "4.1",
        "title": "One occurrence per interval",
        "chapter": "Counting distinguishable histories",
        "page": 9,
        "printed": 7,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "4.2",
        "title": "Realization by gaps",
        "chapter": "Counting distinguishable histories",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "4.3",
        "title": "Interval recurrence",
        "chapter": "Counting distinguishable histories",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "4.4",
        "title": "Translation of indistinguishable ages",
        "chapter": "Counting distinguishable histories",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "4.5",
        "title": "Counting by the last occupied interval",
        "chapter": "Counting distinguishable histories",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Corollary",
        "number": "4.6",
        "title": "Finite arithmetic cost",
        "chapter": "Counting distinguishable histories",
        "page": 11,
        "printed": 9,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "4.7",
        "title": "Refinement of the concrete queue machine",
        "chapter": "Counting distinguishable histories",
        "page": 11,
        "printed": 9,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "5.1",
        "title": "Cheapest representatives and a unique parsing",
        "chapter": "Counting with a unit blank",
        "page": 12,
        "printed": 10,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "5.2",
        "title": "The fibre of a displayed vector",
        "chapter": "Counting with a unit blank",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "5.3",
        "title": "Ranking and inversion",
        "chapter": "Counting with a unit blank",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Lemma",
        "number": "5.4",
        "title": "A positive simple pole",
        "chapter": "Counting with a unit blank",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "5.5",
        "title": "Growth rate and leading constant",
        "chapter": "Counting with a unit blank",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "5.6",
        "title": "Entropy per unit of charge",
        "chapter": "Counting with a unit blank",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "5.7",
        "title": "Tile counts under uniform state sampling",
        "chapter": "Counting with a unit blank",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "6.1",
        "title": "Normalization and conductor",
        "chapter": "Growth for arbitrary integer charges",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "6.2",
        "title": "Exact ages and rational gap series",
        "chapter": "Growth for arbitrary integer charges",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Lemma",
        "number": "6.3",
        "title": "The boundary sequence",
        "chapter": "Growth for arbitrary integer charges",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "6.4",
        "title": "Rational state enumeration for every alphabet",
        "chapter": "Growth for arbitrary integer charges",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "6.5",
        "title": "Growth trichotomy",
        "chapter": "Growth for arbitrary integer charges",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "6.6",
        "title": "Exact-age loss criterion",
        "chapter": "Growth for arbitrary integer charges",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "6.7",
        "title": "Alphabet enlargement and equality of rates",
        "chapter": "Growth for arbitrary integer charges",
        "page": 18,
        "printed": 16,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "7.1",
        "title": "Shortest deciding prefix",
        "chapter": "How the question changes the memory",
        "page": 19,
        "printed": 17,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "7.2",
        "title": "Plateau and change-point formulas",
        "chapter": "How the question changes the memory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Corollary",
        "number": "7.3",
        "title": "Marginal cost of an extra distinction",
        "chapter": "How the question changes the memory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "7.4",
        "title": "Two exact state counts",
        "chapter": "How the question changes the memory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "7.5",
        "title": "Ages realizing the capped quotient",
        "chapter": "How the question changes the memory",
        "page": 20,
        "printed": 18,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "7.6",
        "title": "Finite tail estimate",
        "chapter": "How the question changes the memory",
        "page": 21,
        "printed": 19,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "7.7",
        "title": "Memory regimes for the cap",
        "chapter": "How the question changes the memory",
        "page": 21,
        "printed": 19,
        "audit": 12
      },
      {
        "kind": "Corollary",
        "number": "7.8",
        "title": "When the bit saving disappears",
        "chapter": "How the question changes the memory",
        "page": 22,
        "printed": 20,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "8.1",
        "title": "Distinct residual functions",
        "chapter": "Several counts on the same records",
        "page": 22,
        "printed": 20,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "8.2",
        "title": "Joint minimality and realizability",
        "chapter": "Several counts on the same records",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "8.3",
        "title": "Projected-label recurrence",
        "chapter": "Several counts on the same records",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "8.4",
        "title": "Two attributes at arbitrary caps",
        "chapter": "Several counts on the same records",
        "page": 24,
        "printed": 22,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "8.5",
        "title": "Binomial expansion and leading constant",
        "chapter": "Several counts on the same records",
        "page": 24,
        "printed": 22,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "8.6",
        "title": "Maximum weight of a triangular subset",
        "chapter": "Several counts on the same records",
        "page": 25,
        "printed": 23,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "8.7",
        "title": "Incidence graph formulation",
        "chapter": "Several counts on the same records",
        "page": 25,
        "printed": 23,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "8.8",
        "title": "Three levels of independence",
        "chapter": "Several counts on the same records",
        "page": 25,
        "printed": 23,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "9.1",
        "title": "Continuation tables for a general readout",
        "chapter": "Weighted records and nonlinear answers",
        "page": 26,
        "printed": 24,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "9.2",
        "title": "Exact caps at residual capacities",
        "chapter": "Weighted records and nonlinear answers",
        "page": 27,
        "printed": 25,
        "audit": 14
      },
      {
        "kind": "Proposition",
        "number": "9.3",
        "title": "An exact counting algorithm for capped profiles",
        "chapter": "Weighted records and nonlinear answers",
        "page": 27,
        "printed": 25,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "9.4",
        "title": "Polynomial state bound for fixed caps",
        "chapter": "Weighted records and nonlinear answers",
        "page": 27,
        "printed": 25,
        "audit": 15
      },
      {
        "kind": "Proposition",
        "number": "9.5",
        "title": "Attainable breakpoints",
        "chapter": "Weighted records and nonlinear answers",
        "page": 28,
        "printed": 26,
        "audit": 15
      },
      {
        "kind": "Lemma",
        "number": "10.1",
        "title": "Compatibility under common continuations",
        "chapter": "Deterministic additive error",
        "page": 28,
        "printed": 26,
        "audit": 15
      },
      {
        "kind": "Theorem",
        "number": "10.2",
        "title": "Closed covers",
        "chapter": "Deterministic additive error",
        "page": 29,
        "printed": 27,
        "audit": 15
      },
      {
        "kind": "Proposition",
        "number": "10.3",
        "title": "Merging two specified histories",
        "chapter": "Deterministic additive error",
        "page": 29,
        "printed": 27,
        "audit": 15
      },
      {
        "kind": "Lemma",
        "number": "10.4",
        "title": "Interpolation between two rounded totals",
        "chapter": "Deterministic additive error",
        "page": 29,
        "printed": 27,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "10.5",
        "title": "Packing and unconstrained covering",
        "chapter": "Deterministic additive error",
        "page": 29,
        "printed": 27,
        "audit": 16
      },
      {
        "kind": "Proposition",
        "number": "10.6",
        "title": "A strict obstruction to updating a minimum cover",
        "chapter": "Deterministic additive error",
        "page": 30,
        "printed": 28,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "10.7",
        "title": "The unary trajectory bound and its equality cases",
        "chapter": "Deterministic additive error",
        "page": 30,
        "printed": 28,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "10.8",
        "title": "A finite phase and carry realization",
        "chapter": "Deterministic additive error",
        "page": 30,
        "printed": 28,
        "audit": 16
      },
      {
        "kind": "Corollary",
        "number": "10.9",
        "title": "Memory scales",
        "chapter": "Deterministic additive error",
        "page": 31,
        "printed": 29,
        "audit": 16
      },
      {
        "kind": "Lemma",
        "number": "11.1",
        "title": "One recoverable bit",
        "chapter": "Randomness and the time of the guarantee",
        "page": 32,
        "printed": 30,
        "audit": 17
      },
      {
        "kind": "Theorem",
        "number": "11.2",
        "title": "Pointwise information bound",
        "chapter": "Randomness and the time of the guarantee",
        "page": 32,
        "printed": 30,
        "audit": 17
      },
      {
        "kind": "Lemma",
        "number": "11.3",
        "title": "A tail estimate with a common scale",
        "chapter": "Randomness and the time of the guarantee",
        "page": 32,
        "printed": 30,
        "audit": 17
      },
      {
        "kind": "Theorem",
        "number": "11.4",
        "title": "Compressed random subsequence",
        "chapter": "Randomness and the time of the guarantee",
        "page": 33,
        "printed": 31,
        "audit": 17
      },
      {
        "kind": "Corollary",
        "number": "11.5",
        "title": "Pointwise order and finite duration",
        "chapter": "Randomness and the time of the guarantee",
        "page": 33,
        "printed": 31,
        "audit": 17
      },
      {
        "kind": "Theorem",
        "number": "11.6",
        "title": "Positive uniform survival",
        "chapter": "Randomness and the time of the guarantee",
        "page": 33,
        "printed": 31,
        "audit": 18
      },
      {
        "kind": "Corollary",
        "number": "11.7",
        "title": "Finite obstruction on a specified machine",
        "chapter": "Randomness and the time of the guarantee",
        "page": 34,
        "printed": 32,
        "audit": 18
      },
      {
        "kind": "Theorem",
        "number": "12.1",
        "title": "The minimum block summary",
        "chapter": "Joining independently summarized blocks",
        "page": 35,
        "printed": 33,
        "audit": 18
      },
      {
        "kind": "Theorem",
        "number": "12.2",
        "title": "Exact number for the full retained word",
        "chapter": "Joining independently summarized blocks",
        "page": 35,
        "printed": 33,
        "audit": 18
      },
      {
        "kind": "Theorem",
        "number": "12.3",
        "title": "A two-sided state criterion for counts",
        "chapter": "Joining independently summarized blocks",
        "page": 35,
        "printed": 33,
        "audit": 18
      },
      {
        "kind": "Corollary",
        "number": "12.4",
        "title": "Universal bounds on block memory",
        "chapter": "Joining independently summarized blocks",
        "page": 36,
        "printed": 34,
        "audit": 19
      },
      {
        "kind": "Proposition",
        "number": "12.5",
        "title": "Multiplication without access to the original blocks",
        "chapter": "Joining independently summarized blocks",
        "page": 36,
        "printed": 34,
        "audit": 19
      },
      {
        "kind": "Theorem",
        "number": "12.6",
        "title": "Counting ordered block summaries",
        "chapter": "Joining independently summarized blocks",
        "page": 36,
        "printed": 34,
        "audit": 19
      },
      {
        "kind": "Corollary",
        "number": "12.7",
        "title": "One additional bit suffices in the unit-blank case",
        "chapter": "Joining independently summarized blocks",
        "page": 36,
        "printed": 34,
        "audit": 19
      },
      {
        "kind": "Proposition",
        "number": "13.1",
        "title": "What a late choice requires",
        "chapter": "New questions, capacity changes and edits",
        "page": 37,
        "printed": 35,
        "audit": 19
      },
      {
        "kind": "Corollary",
        "number": "13.2",
        "title": "Full unit records and the missing empty symbol",
        "chapter": "New questions, capacity changes and edits",
        "page": 37,
        "printed": 35,
        "audit": 20
      },
      {
        "kind": "Proposition",
        "number": "13.3",
        "title": "Recovering a weighted queue",
        "chapter": "New questions, capacity changes and edits",
        "page": 37,
        "printed": 35,
        "audit": 20
      },
      {
        "kind": "Theorem",
        "number": "13.4",
        "title": "A common minimum for reads and trims",
        "chapter": "New questions, capacity changes and edits",
        "page": 38,
        "printed": 36,
        "audit": 20
      },
      {
        "kind": "Corollary",
        "number": "13.5",
        "title": "Smallest menu exposing every integral cut",
        "chapter": "New questions, capacity changes and edits",
        "page": 38,
        "printed": 36,
        "audit": 20
      },
      {
        "kind": "Theorem",
        "number": "13.6",
        "title": "Minimal state under category edits",
        "chapter": "New questions, capacity changes and edits",
        "page": 38,
        "printed": 36,
        "audit": 20
      },
      {
        "kind": "Proposition",
        "number": "14.1",
        "title": "Disjoint capped predicates with a unit blank",
        "chapter": "What the state count buys",
        "page": 39,
        "printed": 37,
        "audit": 21
      }
    ]
  },
  {
    "id": "II",
    "title": "Which Matches Survive a Change of Alignment?",
    "topic": "Text comparison",
    "pdf": "papers/STAMP-II-Text-Comparison.pdf",
    "audit": "papers/STAMP-II-Text-Comparison-Audit.pdf",
    "pages": 27,
    "auditPages": 14,
    "question": "When two texts agree on a word, which letters actually matched?",
    "example": "Cross out one letter in AAC and one in ABC so the remaining letters agree. The only word you can make is AC. You can keep either A in the first text, but both Cs have to stay.",
    "highlight": "2.2",
    "results": [
      {
        "kind": "Proposition",
        "number": "1.1",
        "title": "Multiplicity of an embedding",
        "chapter": "What an occurrence claim means",
        "page": 3,
        "printed": 1,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "1.2",
        "title": "The fibre of a common word",
        "chapter": "What an occurrence claim means",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "1.3",
        "title": "Sharp maximum at prescribed optimum length",
        "chapter": "What an occurrence claim means",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Lemma",
        "number": "2.1",
        "title": "Prefix and suffix recursions",
        "chapter": "Ranks that certify positional agreement",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.2",
        "title": "Rank criterion",
        "chapter": "Ranks that certify positional agreement",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.3",
        "title": "Paths of the rank graph",
        "chapter": "Ranks that certify positional agreement",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.4",
        "title": "Conditioning on prescribed matches",
        "chapter": "Ranks that certify positional agreement",
        "page": 5,
        "printed": 3,
        "audit": 5
      },
      {
        "kind": "Corollary",
        "number": "2.5",
        "title": "Splitting at all forced pairs",
        "chapter": "Ranks that certify positional agreement",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "2.6",
        "title": "Three levels of invariance",
        "chapter": "Ranks that certify positional agreement",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.1",
        "title": "Prefix polynomial",
        "chapter": "Counting without the multiplicity of paths",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Corollary",
        "number": "3.2",
        "title": "Greenberg's optimum count",
        "chapter": "Counting without the multiplicity of paths",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.3",
        "title": "Counts conditional on one or several pairs",
        "chapter": "Counting without the multiplicity of paths",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.4",
        "title": "Counting by the last pair",
        "chapter": "Counting without the multiplicity of paths",
        "page": 7,
        "printed": 5,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "3.5",
        "title": "An invertible enumeration",
        "chapter": "Counting without the multiplicity of paths",
        "page": 7,
        "printed": 5,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "4.1",
        "title": "Testing a disjunction",
        "chapter": "What collections of pairs can certify",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.2",
        "title": "Minimum size of a disjunction",
        "chapter": "What collections of pairs can certify",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "4.3",
        "title": "The two certificate inequalities",
        "chapter": "What collections of pairs can certify",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.4",
        "title": "Weighted chain packing certificate",
        "chapter": "What collections of pairs can certify",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "4.5",
        "title": "The marginal cost of a stricter requirement",
        "chapter": "What collections of pairs can certify",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "5.1",
        "title": "Reweighting a finite law",
        "chapter": "When counting changes the conclusion",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "5.2",
        "title": "Sharp bounds with a bounded change of mass",
        "chapter": "When counting changes the conclusion",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Corollary",
        "number": "5.3",
        "title": "An envelope from the edit distance",
        "chapter": "When counting changes the conclusion",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "5.4",
        "title": "Unbounded distortion of an occurrence share",
        "chapter": "When counting changes the conclusion",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "5.5",
        "title": "Exact accumulation of path bias",
        "chapter": "When counting changes the conclusion",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "6.1",
        "title": "A telescoping cost",
        "chapter": "What survives a deficit in length",
        "page": 12,
        "printed": 10,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.2",
        "title": "Counting by deficit and conditioning on an occurrence",
        "chapter": "What survives a deficit in length",
        "page": 12,
        "printed": 10,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "6.3",
        "title": "One forbidden set and one required set",
        "chapter": "What survives a deficit in length",
        "page": 12,
        "printed": 10,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.4",
        "title": "Order of the probability of avoidance",
        "chapter": "What survives a deficit in length",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Corollary",
        "number": "6.5",
        "title": "A global error bound for replacing a soft law by exact ties",
        "chapter": "What survives a deficit in length",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Lemma",
        "number": "7.1",
        "title": "Failure at an attained tie",
        "chapter": "How far the scores can move independently",
        "page": 13,
        "printed": 11,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "7.2",
        "title": "Independent radius and sharp extremes",
        "chapter": "How far the scores can move independently",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.3",
        "title": "What the extremal radii say about the order",
        "chapter": "How far the scores can move independently",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.4",
        "title": "A finite spectrum and a restricted search",
        "chapter": "How far the scores can move independently",
        "page": 14,
        "printed": 12,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "7.5",
        "title": "Conjunction and disjunction radii",
        "chapter": "How far the scores can move independently",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "8.1",
        "title": "Separation of the simultaneous score inequalities",
        "chapter": "Shared weights and convex certificates",
        "page": 15,
        "printed": 13,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "8.2",
        "title": "Grouped radius",
        "chapter": "Shared weights and convex certificates",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Lemma",
        "number": "8.3",
        "title": "Vertices under a sign restriction",
        "chapter": "Shared weights and convex certificates",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "8.4",
        "title": "A short mixture certificate and the endpoint test",
        "chapter": "Shared weights and convex certificates",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Corollary",
        "number": "8.5",
        "title": "Domination in one direction",
        "chapter": "Shared weights and convex certificates",
        "page": 16,
        "printed": 14,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "9.1",
        "title": "Count vectors on the prefix grid",
        "chapter": "From an existence proof to an exact calculation",
        "page": 17,
        "printed": 15,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "9.2",
        "title": "Safe removal of score vectors",
        "chapter": "From an existence proof to an exact calculation",
        "page": 17,
        "printed": 15,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "9.3",
        "title": "An exact bound for a fixed number of groups",
        "chapter": "From an existence proof to an exact calculation",
        "page": 17,
        "printed": 15,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "9.4",
        "title": "A path-potential certificate at one rival",
        "chapter": "From an existence proof to an exact calculation",
        "page": 18,
        "printed": 16,
        "audit": 11
      },
      {
        "kind": "Corollary",
        "number": "9.5",
        "title": "A finite certificate for the two directions",
        "chapter": "From an existence proof to an exact calculation",
        "page": 18,
        "printed": 16,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "10.1",
        "title": "The two score frontiers",
        "chapter": "A six-letter comparison and an unbounded gap",
        "page": 19,
        "printed": 17,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "10.2",
        "title": "Three different radius calculations",
        "chapter": "A six-letter comparison and an unbounded gap",
        "page": 19,
        "printed": 17,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "10.3",
        "title": "Quadratic spread from linear individual comparisons",
        "chapter": "A six-letter comparison and an unbounded gap",
        "page": 19,
        "printed": 17,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "11.1",
        "title": "A bound from newly available pairs",
        "chapter": "Changing the units of comparison",
        "page": 20,
        "printed": 18,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "11.2",
        "title": "Loss and recovery of a whole forced set",
        "chapter": "Changing the units of comparison",
        "page": 21,
        "printed": 19,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "11.3",
        "title": "Alternation under nested equivalences",
        "chapter": "Changing the units of comparison",
        "page": 21,
        "printed": 19,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "11.4",
        "title": "A projection of an expanded embedding",
        "chapter": "Changing the units of comparison",
        "page": 21,
        "printed": 19,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "11.5",
        "title": "Exact expansion and the location of forced matches",
        "chapter": "Changing the units of comparison",
        "page": 21,
        "printed": 19,
        "audit": 13
      },
      {
        "kind": "Lemma",
        "number": "12.1",
        "title": "A common extension from pairwise coexistence",
        "chapter": "Which correspondences should be reported?",
        "page": 22,
        "printed": 20,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "12.2",
        "title": "A majority report and a best complete alignment",
        "chapter": "Which correspondences should be reported?",
        "page": 22,
        "printed": 20,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "12.3",
        "title": "Attainable marginals are flows",
        "chapter": "Which correspondences should be reported?",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "12.4",
        "title": "A sharp lower bound from the rank sizes",
        "chapter": "Which correspondences should be reported?",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Corollary",
        "number": "12.5",
        "title": "A finite test for equality",
        "chapter": "Which correspondences should be reported?",
        "page": 23,
        "printed": 21,
        "audit": 14
      }
    ]
  },
  {
    "id": "III",
    "title": "What Survives Link Expiry?",
    "topic": "Link expiry",
    "pdf": "papers/STAMP-III-Link-Expiry.pdf",
    "audit": "papers/STAMP-III-Link-Expiry-Audit.pdf",
    "pages": 26,
    "auditPages": 12,
    "question": "How many copies can outlive the link that shared them?",
    "example": "Three people saved a copy before a link expired on day 90. Two had to keep theirs past that day. The third could have deleted it just before expiry or just after. The same records allow either two or three surviving copies.",
    "highlight": "12.2",
    "results": [
      {
        "kind": "Proposition",
        "number": "1.1",
        "title": "Indistinguishable issuance records",
        "chapter": "The question at closing time",
        "page": 3,
        "printed": 1,
        "audit": 3
      },
      {
        "kind": "Lemma",
        "number": "1.2",
        "title": "Occupancy and total exposure",
        "chapter": "The question at closing time",
        "page": 4,
        "printed": 2,
        "audit": 3
      },
      {
        "kind": "Proposition",
        "number": "1.3",
        "title": "A test of simultaneous attainment",
        "chapter": "The question at closing time",
        "page": 4,
        "printed": 2,
        "audit": 3
      },
      {
        "kind": "Theorem",
        "number": "2.1",
        "title": "Tight windows",
        "chapter": "Tight dates and exact projections",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Lemma",
        "number": "2.2",
        "title": "Closure under coordinatewise extrema",
        "chapter": "Tight dates and exact projections",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Proposition",
        "number": "2.3",
        "title": "Extension from partial observations",
        "chapter": "Tight dates and exact projections",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Theorem",
        "number": "2.4",
        "title": "Projection onto a subset of events",
        "chapter": "Tight dates and exact projections",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.5",
        "title": "One-coordinate paths",
        "chapter": "Tight dates and exact projections",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "2.6",
        "title": "Integer interpolation over observations",
        "chapter": "Tight dates and exact projections",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Lemma",
        "number": "3.1",
        "title": "Exact prefixes under weak precedence",
        "chapter": "What one observation can reveal",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.2",
        "title": "Exact prefixes with arbitrary nonnegative lags",
        "chapter": "What one observation can reveal",
        "page": 7,
        "printed": 5,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "3.3",
        "title": "Interpolation at one date",
        "chapter": "What one observation can reveal",
        "page": 7,
        "printed": 5,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.4",
        "title": "Coexistence criterion",
        "chapter": "What one observation can reveal",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.5",
        "title": "A chain certificate of the upper bound",
        "chapter": "What one observation can reveal",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.6",
        "title": "A finite list of date ranges",
        "chapter": "What one observation can reveal",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Lemma",
        "number": "4.1",
        "title": "Nested optimal choices",
        "chapter": "When daily extrema fit one history",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "4.2",
        "title": "From a chain to dates",
        "chapter": "When daily extrema fit one history",
        "page": 9,
        "printed": 7,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "4.3",
        "title": "Simultaneous bounds",
        "chapter": "When daily extrema fit one history",
        "page": 9,
        "printed": 7,
        "audit": 5
      },
      {
        "kind": "Corollary",
        "number": "4.4",
        "title": "Beyond a linear total",
        "chapter": "When daily extrema fit one history",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.6",
        "title": "A weak register with identical daily evidence",
        "chapter": "When daily extrema fit one history",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "5.1",
        "title": "Closure and a finite penalty",
        "chapter": "Optimization by directed cuts",
        "page": 10,
        "printed": 8,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "5.2",
        "title": "All minimum cuts from one flow",
        "chapter": "Optimization by directed cuts",
        "page": 10,
        "printed": 8,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "5.3",
        "title": "Threshold formulation",
        "chapter": "Optimization by directed cuts",
        "page": 11,
        "printed": 9,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "5.4",
        "title": "Eventwise costs",
        "chapter": "Optimization by directed cuts",
        "page": 11,
        "printed": 9,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "6.1",
        "title": "Pair test for fixed prefixes",
        "chapter": "Compatibility across dates",
        "page": 12,
        "printed": 10,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "6.2",
        "title": "Witness size for prescribed decisions",
        "chapter": "Compatibility across dates",
        "page": 12,
        "printed": 10,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "6.3",
        "title": "A joint certificate for optimal values",
        "chapter": "Compatibility across dates",
        "page": 12,
        "printed": 10,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "7.1",
        "title": "Realizing upper bounds on deviations",
        "chapter": "A formula independent of the horizon",
        "page": 13,
        "printed": 11,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "7.2",
        "title": "Rounding opposite sides",
        "chapter": "A formula independent of the horizon",
        "page": 13,
        "printed": 11,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "7.3",
        "title": "The compact duration formula",
        "chapter": "A formula independent of the horizon",
        "page": 14,
        "printed": 12,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "7.4",
        "title": "Whole capacities and matchings",
        "chapter": "A formula independent of the horizon",
        "page": 14,
        "printed": 12,
        "audit": 8
      },
      {
        "kind": "Corollary",
        "number": "7.5",
        "title": "Duration extrema from the two orientations",
        "chapter": "A formula independent of the horizon",
        "page": 14,
        "printed": 12,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "8.1",
        "title": "Exact defect and sharp bounds",
        "chapter": "The cost of adding separate extrema",
        "page": 15,
        "printed": 13,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "8.2",
        "title": "A certificate of zero defect",
        "chapter": "The cost of adding separate extrema",
        "page": 15,
        "printed": 13,
        "audit": 8
      },
      {
        "kind": "Lemma",
        "number": "8.3",
        "title": "Joint longest lifetimes",
        "chapter": "The cost of adding separate extrema",
        "page": 15,
        "printed": 13,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "8.4",
        "title": "Sharp factor for cumulative upper estimates",
        "chapter": "The cost of adding separate extrema",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "8.5",
        "title": "Piecewise linear sensitivity",
        "chapter": "The cost of adding separate extrema",
        "page": 16,
        "printed": 14,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "9.1",
        "title": "After the last acquisition",
        "chapter": "The end of intake",
        "page": 16,
        "printed": 14,
        "audit": 9
      },
      {
        "kind": "Corollary",
        "number": "9.2",
        "title": "Exposure and an empty inventory",
        "chapter": "The end of intake",
        "page": 17,
        "printed": 15,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "9.3",
        "title": "All possible dates of clearance",
        "chapter": "The end of intake",
        "page": 17,
        "printed": 15,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "9.4",
        "title": "Propagation of upper dates",
        "chapter": "The end of intake",
        "page": 17,
        "printed": 15,
        "audit": 9
      },
      {
        "kind": "Corollary",
        "number": "9.5",
        "title": "Representing a family of coverage requirements",
        "chapter": "The end of intake",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "10.1",
        "title": "Simultaneous quantile construction",
        "chapter": "When the evidence is probabilistic",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Corollary",
        "number": "10.2",
        "title": "The convex hull of threshold arrays",
        "chapter": "When the evidence is probabilistic",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "10.3",
        "title": "What is fixed by the marginals",
        "chapter": "When the evidence is probabilistic",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "10.4",
        "title": "Splitting the marginal evidence",
        "chapter": "When the evidence is probabilistic",
        "page": 19,
        "printed": 17,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "11.1",
        "title": "Pointwise allowances",
        "chapter": "The boundary of the inventory",
        "page": 19,
        "printed": 17,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "11.2",
        "title": "Partition into disjoint tracks",
        "chapter": "The boundary of the inventory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "11.3",
        "title": "Sharp omitted exposure",
        "chapter": "The boundary of the inventory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "11.4",
        "title": "A weighted disjoint recurrence",
        "chapter": "The boundary of the inventory",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "12.1",
        "title": "Multiplicity of committee totals",
        "chapter": "Two complete registers",
        "page": 21,
        "printed": 19,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "12.2",
        "title": "The twenty disposal histories",
        "chapter": "Two complete registers",
        "page": 22,
        "printed": 20,
        "audit": 12
      }
    ]
  },
  {
    "id": "IV",
    "title": "Exact Site Permissions in Burp Suite DAST",
    "topic": "Site permissions",
    "pdf": "papers/STAMP-IV-Site-Permissions.pdf",
    "audit": "papers/STAMP-IV-Site-Permissions-Audit.pdf",
    "pages": 28,
    "auditPages": 13,
    "question": "Can two policies agree on every site and still grant different access tomorrow?",
    "example": "A folder holds five sites. Give a group access to four by name, or grant the whole folder and exclude the fifth. Now add a sixth site with no rule of its own. Only the folder grant includes it.",
    "highlight": "5.3",
    "results": [
      {
        "kind": "Proposition",
        "number": "1.1",
        "title": "Protection against independent projections",
        "chapter": "Which permissions must survive?",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "1.2",
        "title": "Independent leaves",
        "chapter": "Which permissions must survive?",
        "page": 4,
        "printed": 2,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.1",
        "title": "Membership bounds",
        "chapter": "What an incomplete register implies",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.2",
        "title": "Exact test with dependent memberships",
        "chapter": "What an incomplete register implies",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.3",
        "title": "Witness counts under block quotas",
        "chapter": "What an incomplete register implies",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.4",
        "title": "Price of a common description",
        "chapter": "What an incomplete register implies",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Lemma",
        "number": "3.1",
        "title": "State sufficiency and necessity",
        "chapter": "The state of a path",
        "page": 6,
        "printed": 4,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.2",
        "title": "Exact joint state count",
        "chapter": "The state of a path",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.3",
        "title": "Least description of a state assignment",
        "chapter": "The state of a path",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Corollary",
        "number": "3.4",
        "title": "Shape of a minimum scope",
        "chapter": "The state of a path",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.5",
        "title": "Selected continuation families",
        "chapter": "The state of a path",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.6",
        "title": "Sharp number of fixed tests for coincident rectangles",
        "chapter": "The state of a path",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.1",
        "title": "One-group feasibility",
        "chapter": "A single group on a partially observed tree",
        "page": 8,
        "printed": 6,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "4.2",
        "title": "Full observations determine a unique cheapest list",
        "chapter": "A single group on a partially observed tree",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "4.3",
        "title": "Price of a single opening",
        "chapter": "A single group on a partially observed tree",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.4",
        "title": "Minimum cut through positive paths",
        "chapter": "A single group on a partially observed tree",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "4.5",
        "title": "Linear arithmetic for one group",
        "chapter": "A single group on a partially observed tree",
        "page": 9,
        "printed": 7,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "5.1",
        "title": "Conditional minimum",
        "chapter": "Minimum rules for prescribed groups",
        "page": 10,
        "printed": 8,
        "audit": 7
      },
      {
        "kind": "Corollary",
        "number": "5.2",
        "title": "Insertion constraint",
        "chapter": "Minimum rules for prescribed groups",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "5.3",
        "title": "The cost of a folder default",
        "chapter": "Minimum rules for prescribed groups",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "5.4",
        "title": "A sufficient separation condition",
        "chapter": "Minimum rules for prescribed groups",
        "page": 11,
        "printed": 9,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "6.1",
        "title": "Exact lower certificates",
        "chapter": "Certificates of optimality",
        "page": 12,
        "printed": 10,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "6.2",
        "title": "Exactness of local distributions on the tree",
        "chapter": "Certificates of optimality",
        "page": 12,
        "printed": 10,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "6.3",
        "title": "A fractional cover of three permissions",
        "chapter": "Certificates of optimality",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "6.4",
        "title": "Agreement of one-coordinate transitions is insufficient",
        "chapter": "Certificates of optimality",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.5",
        "title": "All local conditional minima",
        "chapter": "Certificates of optimality",
        "page": 13,
        "printed": 11,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "7.1",
        "title": "Multiplicity and uniform generation",
        "chapter": "How many minimum descriptions survive?",
        "page": 14,
        "printed": 12,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "7.2",
        "title": "All prices and counts",
        "chapter": "How many minimum descriptions survive?",
        "page": 14,
        "printed": 12,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "7.3",
        "title": "Counting default vectors without duplicate witnesses",
        "chapter": "How many minimum descriptions survive?",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.4",
        "title": "Separate choices can overstate joint freedom",
        "chapter": "How many minimum descriptions survive?",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.5",
        "title": "Largest possible number of optimal default vectors",
        "chapter": "How many minimum descriptions survive?",
        "page": 15,
        "printed": 13,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "8.1",
        "title": "Incidence bound and reduction",
        "chapter": "Choosing the groups",
        "page": 16,
        "printed": 14,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "8.2",
        "title": "Free choice of rectangles",
        "chapter": "Choosing the groups",
        "page": 16,
        "printed": 14,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "8.3",
        "title": "Uniform representatives for additive assignment costs",
        "chapter": "Choosing the groups",
        "page": 17,
        "printed": 15,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "8.4",
        "title": "Equal site profiles need not be interchangeable",
        "chapter": "Choosing the groups",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "8.5",
        "title": "Suppressing an unobserved unary folder",
        "chapter": "Choosing the groups",
        "page": 17,
        "printed": 15,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "9.1",
        "title": "Convex boxes and group budget",
        "chapter": "The cost of hierarchy in groups",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "9.2",
        "title": "Decomposing one support",
        "chapter": "The cost of hierarchy in groups",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "9.3",
        "title": "A packing certificate",
        "chapter": "The cost of hierarchy in groups",
        "page": 18,
        "printed": 16,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "9.4",
        "title": "Worst increase from the hierarchy",
        "chapter": "The cost of hierarchy in groups",
        "page": 18,
        "printed": 16,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "9.5",
        "title": "Simultaneous scalar optima",
        "chapter": "The cost of hierarchy in groups",
        "page": 19,
        "printed": 17,
        "audit": 11
      },
      {
        "kind": "Corollary",
        "number": "9.6",
        "title": "A matching of approved pairs",
        "chapter": "The cost of hierarchy in groups",
        "page": 19,
        "printed": 17,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "10.1",
        "title": "Leaf costs",
        "chapter": "Groups and rules on a flat tree",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "10.2",
        "title": "Reduction to a collection of finite cover prices",
        "chapter": "Groups and rules on a flat tree",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "10.3",
        "title": "Cost of a group budget",
        "chapter": "Groups and rules on a flat tree",
        "page": 20,
        "printed": 18,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "10.4",
        "title": "Independent blocks of actions",
        "chapter": "Groups and rules on a flat tree",
        "page": 20,
        "printed": 18,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "10.5",
        "title": "An unsupported efficient point",
        "chapter": "Groups and rules on a flat tree",
        "page": 21,
        "printed": 19,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "11.1",
        "title": "When an opening saves one rule",
        "chapter": "A random model for the rule count",
        "page": 22,
        "printed": 20,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "11.2",
        "title": "Mean and a finite error bound",
        "chapter": "A random model for the rule count",
        "page": 22,
        "printed": 20,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "11.3",
        "title": "Finite evaluation by truncating negative differences",
        "chapter": "A random model for the rule count",
        "page": 22,
        "printed": 20,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "11.4",
        "title": "A uniform bound on the upper levels",
        "chapter": "A random model for the rule count",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "11.5",
        "title": "A positive variance density",
        "chapter": "A random model for the rule count",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "11.6",
        "title": "A normal limit for the optimum",
        "chapter": "A random model for the rule count",
        "page": 23,
        "printed": 21,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "12.1",
        "title": "Exact criterion for a product of local choices",
        "chapter": "Inheritance in a five-vertex archive",
        "page": 24,
        "printed": 22,
        "audit": 13
      }
    ]
  },
  {
    "id": "V",
    "title": "What Changed Between Two Security Reports?",
    "topic": "Report changes",
    "pdf": "papers/STAMP-V-Report-Changes.pdf",
    "audit": "papers/STAMP-V-Report-Changes-Audit.pdf",
    "pages": 37,
    "auditPages": 15,
    "question": "How much can we tell when the rows have lost their names?",
    "example": "Two reports rate the same nine records. Keep severity and confidence together in each row and four to seven records could have held steady or risen on both. Keep separate totals for each rating and the range stretches from one to nine.",
    "highlight": "6.3",
    "results": [
      {
        "kind": "Proposition",
        "number": "1.2",
        "title": "Realization of transition tables",
        "chapter": "What the archive preserves",
        "page": 4,
        "printed": 2,
        "audit": 3
      },
      {
        "kind": "Lemma",
        "number": "2.1",
        "title": "Integral flow and a certificate of maximality",
        "chapter": "Two sharp endpoints",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Theorem",
        "number": "2.2",
        "title": "Deficiency formula",
        "chapter": "Two sharp endpoints",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Theorem",
        "number": "2.3",
        "title": "Free linkage at fixed size",
        "chapter": "Two sharp endpoints",
        "page": 6,
        "printed": 4,
        "audit": 3
      },
      {
        "kind": "Corollary",
        "number": "2.4",
        "title": "Uncertain overlap and width",
        "chapter": "Two sharp endpoints",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.5",
        "title": "Invariance under unknown identities",
        "chapter": "Two sharp endpoints",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Lemma",
        "number": "3.1",
        "title": "Rectangle form of a shortage",
        "chapter": "The order behind the two bounds",
        "page": 7,
        "printed": 5,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.2",
        "title": "Ordered endpoints",
        "chapter": "The order behind the two bounds",
        "page": 7,
        "printed": 5,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.3",
        "title": "Interpolation criterion",
        "chapter": "The order behind the two bounds",
        "page": 8,
        "printed": 6,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "3.4",
        "title": "A two-row test for universal validity",
        "chapter": "The order behind the two bounds",
        "page": 8,
        "printed": 6,
        "audit": 4
      },
      {
        "kind": "Corollary",
        "number": "3.6",
        "title": "Dual test by an increasing score",
        "chapter": "The order behind the two bounds",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.7",
        "title": "Linear work in the number of cells",
        "chapter": "The order behind the two bounds",
        "page": 9,
        "printed": 7,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "5.1",
        "title": "Exchange with a spare occurrence",
        "chapter": "Which intermediate counts are possible?",
        "page": 12,
        "printed": 10,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "5.2",
        "title": "Nested neighbourhoods",
        "chapter": "Which intermediate counts are possible?",
        "page": 12,
        "printed": 10,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "5.3",
        "title": "Restrictions from a forbidden loss of one",
        "chapter": "Which intermediate counts are possible?",
        "page": 13,
        "printed": 11,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "5.4",
        "title": "Complete bipartite classification, after Karzanov",
        "chapter": "Which intermediate counts are possible?",
        "page": 13,
        "printed": 11,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "5.5",
        "title": "A test using only common labels",
        "chapter": "Which intermediate counts are possible?",
        "page": 14,
        "printed": 12,
        "audit": 7
      },
      {
        "kind": "Corollary",
        "number": "5.6",
        "title": "Identical supports at full overlap",
        "chapter": "Which intermediate counts are possible?",
        "page": 14,
        "printed": 12,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "5.7",
        "title": "Counting by inclusion and restriction",
        "chapter": "Which intermediate counts are possible?",
        "page": 15,
        "printed": 13,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "5.8",
        "title": "Multiplicity recurrence",
        "chapter": "Which intermediate counts are possible?",
        "page": 15,
        "printed": 13,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "5.9",
        "title": "Factorial moments under uniform counting",
        "chapter": "Which intermediate counts are possible?",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Lemma",
        "number": "6.1",
        "title": "Assembly of coordinates",
        "chapter": "What separate totals discard",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.2",
        "title": "Sharp identified set from separate margins",
        "chapter": "What separate totals discard",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "6.3",
        "title": "Value of retaining the paired attributes",
        "chapter": "What separate totals discard",
        "page": 17,
        "printed": 15,
        "audit": 8
      },
      {
        "kind": "Proposition",
        "number": "6.4",
        "title": "Residual observation",
        "chapter": "What separate totals discard",
        "page": 17,
        "printed": 15,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "6.5",
        "title": "Stratified overlap",
        "chapter": "What separate totals discard",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Corollary",
        "number": "6.6",
        "title": "Only the overall overlap is known",
        "chapter": "What separate totals discard",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.2",
        "title": "Feasible cardinalities",
        "chapter": "When only some pairs are possible",
        "page": 19,
        "printed": 17,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "7.3",
        "title": "Difference of two assignments",
        "chapter": "When only some pairs are possible",
        "page": 19,
        "printed": 17,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "7.4",
        "title": "A certificate for either endpoint",
        "chapter": "When only some pairs are possible",
        "page": 20,
        "printed": 18,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.5",
        "title": "Termination for binary middle costs",
        "chapter": "When only some pairs are possible",
        "page": 20,
        "printed": 18,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "7.6",
        "title": "Exact penalty for one changed decision",
        "chapter": "When only some pairs are possible",
        "page": 21,
        "printed": 19,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "7.7",
        "title": "Curvature in the cardinality",
        "chapter": "When only some pairs are possible",
        "page": 22,
        "printed": 20,
        "audit": 10
      },
      {
        "kind": "Lemma",
        "number": "8.1",
        "title": "Minimum relabeling cost",
        "chapter": "How much can a correction change?",
        "page": 23,
        "printed": 21,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "8.2",
        "title": "Stability of either endpoint",
        "chapter": "How much can a correction change?",
        "page": 23,
        "printed": 21,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "8.3",
        "title": "Favorable and adverse edits for the maximum",
        "chapter": "How much can a correction change?",
        "page": 23,
        "printed": 21,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "8.4",
        "title": "Favorable and adverse edits for the minimum",
        "chapter": "How much can a correction change?",
        "page": 24,
        "printed": 22,
        "audit": 11
      },
      {
        "kind": "Corollary",
        "number": "8.5",
        "title": "Cost of forcing the possibility of failures",
        "chapter": "How much can a correction change?",
        "page": 24,
        "printed": 22,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "9.2",
        "title": "Stopping rule and recursion",
        "chapter": "How many correspondences are necessary?",
        "page": 25,
        "printed": 23,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "9.3",
        "title": "Exact worst-case number of verified partners",
        "chapter": "How many correspondences are necessary?",
        "page": 26,
        "printed": 24,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "9.4",
        "title": "Exact certificate for a known assignment",
        "chapter": "How many correspondences are necessary?",
        "page": 26,
        "printed": 24,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "9.5",
        "title": "Best residual width",
        "chapter": "How many correspondences are necessary?",
        "page": 27,
        "printed": 25,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "9.6",
        "title": "The nine-row certificate cost",
        "chapter": "How many correspondences are necessary?",
        "page": 27,
        "printed": 25,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "10.1",
        "title": "Nested cuts",
        "chapter": "Rows shared across several dates",
        "page": 28,
        "printed": 26,
        "audit": 13
      },
      {
        "kind": "Corollary",
        "number": "10.2",
        "title": "Local losses",
        "chapter": "Rows shared across several dates",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "10.3",
        "title": "Failure matching",
        "chapter": "Rows shared across several dates",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Lemma",
        "number": "10.4",
        "title": "An equivalent deletion problem",
        "chapter": "Rows shared across several dates",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "10.5",
        "title": "Interval certificates",
        "chapter": "Rows shared across several dates",
        "page": 30,
        "printed": 28,
        "audit": 14
      },
      {
        "kind": "Corollary",
        "number": "10.6",
        "title": "Chain supports",
        "chapter": "Rows shared across several dates",
        "page": 30,
        "printed": 28,
        "audit": 15
      },
      {
        "kind": "Proposition",
        "number": "10.7",
        "title": "Gaps for trajectories",
        "chapter": "Rows shared across several dates",
        "page": 31,
        "printed": 29,
        "audit": 15
      },
      {
        "kind": "Proposition",
        "number": "10.8",
        "title": "Two finite recurrences",
        "chapter": "Rows shared across several dates",
        "page": 32,
        "printed": 30,
        "audit": 15
      }
    ]
  },
  {
    "id": "VI",
    "title": "What Does Project Isolation Guarantee?",
    "topic": "Project isolation",
    "pdf": "papers/STAMP-VI-Project-Isolation.pdf",
    "audit": "papers/STAMP-VI-Project-Isolation-Audit.pdf",
    "pages": 40,
    "auditPages": 17,
    "question": "What can two observations reveal together that neither reveals alone?",
    "example": "Imagine two headings. A fair coin picks a serif or sans serif typeface for the first. One system always matches the second to the first. Another always switches. Either heading alone looks equally random. Seeing the pair tells you which system you have.",
    "highlight": "1.4",
    "results": [
      {
        "kind": "Proposition",
        "number": "1.2",
        "title": "Factorization on the permitted context",
        "chapter": "What is allowed to change?",
        "page": 3,
        "printed": 1,
        "audit": 3
      },
      {
        "kind": "Proposition",
        "number": "1.3",
        "title": "Refinement and a change of observation",
        "chapter": "What is allowed to change?",
        "page": 4,
        "printed": 2,
        "audit": 3
      },
      {
        "kind": "Proposition",
        "number": "1.4",
        "title": "The missing interaction",
        "chapter": "What is allowed to change?",
        "page": 4,
        "printed": 2,
        "audit": 3
      },
      {
        "kind": "Lemma",
        "number": "2.1",
        "title": "Three dual descriptions",
        "chapter": "The distance between observations",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Proposition",
        "number": "2.2",
        "title": "Decision curve",
        "chapter": "The distance between observations",
        "page": 5,
        "printed": 3,
        "audit": 3
      },
      {
        "kind": "Lemma",
        "number": "2.3",
        "title": "Maximal agreement of two draws",
        "chapter": "The distance between observations",
        "page": 5,
        "printed": 3,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.4",
        "title": "Channel contraction with loss identity",
        "chapter": "The distance between observations",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "2.5",
        "title": "Preserving all binary decisions",
        "chapter": "The distance between observations",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Proposition",
        "number": "2.6",
        "title": "A sharp prior-dependent bound",
        "chapter": "The distance between observations",
        "page": 6,
        "printed": 4,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.1",
        "title": "Three zero-error criteria",
        "chapter": "Adaptive conversations",
        "page": 7,
        "printed": 5,
        "audit": 4
      },
      {
        "kind": "Theorem",
        "number": "3.2",
        "title": "Backward recursion for a pair of services",
        "chapter": "Adaptive conversations",
        "page": 7,
        "printed": 5,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "3.3",
        "title": "Recovering a conditional bound",
        "chapter": "Adaptive conversations",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "3.4",
        "title": "Sharp finite-horizon comparison",
        "chapter": "Adaptive conversations",
        "page": 8,
        "printed": 6,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "4.1",
        "title": "Exact reduction for arbitrary initial mixtures",
        "chapter": "What a state partition certifies",
        "page": 9,
        "printed": 7,
        "audit": 5
      },
      {
        "kind": "Proposition",
        "number": "4.2",
        "title": "Backward construction on a finite tree",
        "chapter": "What a state partition certifies",
        "page": 10,
        "printed": 8,
        "audit": 5
      },
      {
        "kind": "Theorem",
        "number": "4.3",
        "title": "Stationary refinement and its termination",
        "chapter": "What a state partition certifies",
        "page": 10,
        "printed": 8,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "4.4",
        "title": "A bound retaining the distribution of common mass",
        "chapter": "What a state partition certifies",
        "page": 11,
        "printed": 9,
        "audit": 6
      },
      {
        "kind": "Corollary",
        "number": "4.5",
        "title": "A bound from uniform projected errors",
        "chapter": "What a state partition certifies",
        "page": 11,
        "printed": 9,
        "audit": 6
      },
      {
        "kind": "Lemma",
        "number": "5.1",
        "title": "From columns to adaptive records",
        "chapter": "A finite test for exact equality",
        "page": 12,
        "printed": 10,
        "audit": 6
      },
      {
        "kind": "Theorem",
        "number": "5.2",
        "title": "An exact horizon and a shortest witness",
        "chapter": "A finite test for exact equality",
        "page": 12,
        "printed": 10,
        "audit": 6
      },
      {
        "kind": "Proposition",
        "number": "5.3",
        "title": "Construction and verification by exact arithmetic",
        "chapter": "A finite test for exact equality",
        "page": 13,
        "printed": 11,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "5.4",
        "title": "Partitions and algebras on a finite set",
        "chapter": "A finite test for exact equality",
        "page": 13,
        "printed": 11,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "5.5",
        "title": "The additional closure required by stable blocks",
        "chapter": "A finite test for exact equality",
        "page": 13,
        "printed": 11,
        "audit": 7
      },
      {
        "kind": "Theorem",
        "number": "5.6",
        "title": "Sharp conversion from basis errors",
        "chapter": "A finite test for exact equality",
        "page": 14,
        "printed": 12,
        "audit": 7
      },
      {
        "kind": "Lemma",
        "number": "6.1",
        "title": "Excess overlap at a node",
        "chapter": "How conditional errors accumulate",
        "page": 15,
        "printed": 13,
        "audit": 7
      },
      {
        "kind": "Proposition",
        "number": "6.2",
        "title": "Two forms of the one-step increment",
        "chapter": "How conditional errors accumulate",
        "page": 15,
        "printed": 13,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.3",
        "title": "Product bound with exact deficit",
        "chapter": "How conditional errors accumulate",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Corollary",
        "number": "6.4",
        "title": "Equality at the terminal horizon",
        "chapter": "How conditional errors accumulate",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.5",
        "title": "Simultaneous agreement in a finite tree",
        "chapter": "How conditional errors accumulate",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Theorem",
        "number": "6.6",
        "title": "Best co-adapted agreement",
        "chapter": "How conditional errors accumulate",
        "page": 16,
        "printed": 14,
        "audit": 8
      },
      {
        "kind": "Lemma",
        "number": "7.1",
        "title": "Geometry of the overlap function",
        "chapter": "One reference law held fixed",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "7.2",
        "title": "Vertex recursion",
        "chapter": "One reference law held fixed",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Corollary",
        "number": "7.3",
        "title": "Binary endpoints",
        "chapter": "One reference law held fixed",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Theorem",
        "number": "7.4",
        "title": "Event envelope",
        "chapter": "One reference law held fixed",
        "page": 18,
        "printed": 16,
        "audit": 9
      },
      {
        "kind": "Proposition",
        "number": "7.5",
        "title": "Finite reduction and exact pruning",
        "chapter": "One reference law held fixed",
        "page": 19,
        "printed": 17,
        "audit": 9
      },
      {
        "kind": "Lemma",
        "number": "7.6",
        "title": "Mass transfer formula",
        "chapter": "One reference law held fixed",
        "page": 19,
        "printed": 17,
        "audit": 10
      },
      {
        "kind": "Proposition",
        "number": "7.7",
        "title": "Perturbing the specification",
        "chapter": "One reference law held fixed",
        "page": 20,
        "printed": 18,
        "audit": 10
      },
      {
        "kind": "Lemma",
        "number": "8.1",
        "title": "Permutation hull",
        "chapter": "Uniform references over many turns",
        "page": 20,
        "printed": 18,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "8.2",
        "title": "Product reduction with adaptive alternatives",
        "chapter": "Uniform references over many turns",
        "page": 21,
        "printed": 19,
        "audit": 10
      },
      {
        "kind": "Corollary",
        "number": "8.3",
        "title": "Counting by the number of positive signs",
        "chapter": "Uniform references over many turns",
        "page": 21,
        "printed": 19,
        "audit": 10
      },
      {
        "kind": "Theorem",
        "number": "8.4",
        "title": "Overlap to leading order on the integer lattice",
        "chapter": "Uniform references over many turns",
        "page": 22,
        "printed": 20,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "8.5",
        "title": "Energy bounds",
        "chapter": "Uniform references over many turns",
        "page": 22,
        "printed": 20,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "8.6",
        "title": "A smoothed normal comparison",
        "chapter": "Uniform references over many turns",
        "page": 22,
        "printed": 20,
        "audit": 11
      },
      {
        "kind": "Theorem",
        "number": "8.7",
        "title": "Limit at finite energy",
        "chapter": "Uniform references over many turns",
        "page": 23,
        "printed": 21,
        "audit": 11
      },
      {
        "kind": "Proposition",
        "number": "8.8",
        "title": "An interior maximum under a common row",
        "chapter": "Uniform references over many turns",
        "page": 23,
        "printed": 21,
        "audit": 11
      },
      {
        "kind": "Lemma",
        "number": "9.1",
        "title": "Weighting the cross comparisons",
        "chapter": "What survives a change of population?",
        "page": 24,
        "printed": 22,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "9.2",
        "title": "Exact range of a row excess",
        "chapter": "What survives a change of population?",
        "page": 24,
        "printed": 22,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "9.3",
        "title": "Context visible",
        "chapter": "What survives a change of population?",
        "page": 24,
        "printed": 22,
        "audit": 12
      },
      {
        "kind": "Lemma",
        "number": "9.4",
        "title": "Transportation without cancellation inside a row",
        "chapter": "What survives a change of population?",
        "page": 25,
        "printed": 23,
        "audit": 12
      },
      {
        "kind": "Proposition",
        "number": "9.5",
        "title": "Cancellation at fixed row excesses",
        "chapter": "What survives a change of population?",
        "page": 25,
        "printed": 23,
        "audit": 12
      },
      {
        "kind": "Theorem",
        "number": "9.6",
        "title": "Context hidden",
        "chapter": "What survives a change of population?",
        "page": 25,
        "printed": 23,
        "audit": 13
      },
      {
        "kind": "Proposition",
        "number": "9.7",
        "title": "Two symbols versus three at equal weights",
        "chapter": "What survives a change of population?",
        "page": 26,
        "printed": 24,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "9.8",
        "title": "Exact alphabet threshold for hidden context",
        "chapter": "What survives a change of population?",
        "page": 26,
        "printed": 24,
        "audit": 13
      },
      {
        "kind": "Lemma",
        "number": "10.1",
        "title": "Weighted indicator fluctuations",
        "chapter": "What finite observations can establish",
        "page": 28,
        "printed": 26,
        "audit": 13
      },
      {
        "kind": "Theorem",
        "number": "10.2",
        "title": "An interval for one comparison",
        "chapter": "What finite observations can establish",
        "page": 28,
        "printed": 26,
        "audit": 13
      },
      {
        "kind": "Corollary",
        "number": "10.3",
        "title": "Simultaneous coverage with missing cells",
        "chapter": "What finite observations can establish",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Proposition",
        "number": "10.4",
        "title": "Summary error",
        "chapter": "What finite observations can establish",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "10.5",
        "title": "Exact uncertainty from an unseen difference",
        "chapter": "What finite observations can establish",
        "page": 29,
        "printed": 27,
        "audit": 14
      },
      {
        "kind": "Theorem",
        "number": "10.6",
        "title": "Paired alternatives",
        "chapter": "What finite observations can establish",
        "page": 30,
        "printed": 28,
        "audit": 14
      },
      {
        "kind": "Proposition",
        "number": "11.1",
        "title": "Independently chosen duration",
        "chapter": "Stopping and unbounded records",
        "page": 31,
        "printed": 29,
        "audit": 14
      },
      {
        "kind": "Lemma",
        "number": "11.2",
        "title": "Extremal scalar recursion",
        "chapter": "Stopping and unbounded records",
        "page": 31,
        "printed": 29,
        "audit": 15
      },
      {
        "kind": "Theorem",
        "number": "11.3",
        "title": "Sharp bound for endogenous duration",
        "chapter": "Stopping and unbounded records",
        "page": 31,
        "printed": 29,
        "audit": 15
      },
      {
        "kind": "Corollary",
        "number": "11.4",
        "title": "When the independent bound is sharp even without independence",
        "chapter": "Stopping and unbounded records",
        "page": 32,
        "printed": 30,
        "audit": 15
      },
      {
        "kind": "Theorem",
        "number": "11.5",
        "title": "Passage to the full record",
        "chapter": "Stopping and unbounded records",
        "page": 32,
        "printed": 30,
        "audit": 15
      },
      {
        "kind": "Proposition",
        "number": "11.6",
        "title": "A quantitative truncation rule",
        "chapter": "Stopping and unbounded records",
        "page": 32,
        "printed": 30,
        "audit": 15
      },
      {
        "kind": "Lemma",
        "number": "12.1",
        "title": "Realization and dimension",
        "chapter": "One common service for a policy class",
        "page": 33,
        "printed": 31,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "12.2",
        "title": "Sharp comparison with the pairwise requirement",
        "chapter": "One common service for a policy class",
        "page": 33,
        "printed": 31,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "12.3",
        "title": "A certificate with bounded support",
        "chapter": "One common service for a policy class",
        "page": 34,
        "printed": 32,
        "audit": 16
      },
      {
        "kind": "Lemma",
        "number": "12.4",
        "title": "Evaluating the linear part",
        "chapter": "One common service for a policy class",
        "page": 34,
        "printed": 32,
        "audit": 16
      },
      {
        "kind": "Corollary",
        "number": "12.5",
        "title": "Necessity of the full support bound",
        "chapter": "One common service for a policy class",
        "page": 34,
        "printed": 32,
        "audit": 16
      },
      {
        "kind": "Theorem",
        "number": "12.6",
        "title": "Strict cost of a common causal explanation",
        "chapter": "One common service for a policy class",
        "page": 35,
        "printed": 33,
        "audit": 17
      },
      {
        "kind": "Corollary",
        "number": "12.7",
        "title": "All optimal common rows",
        "chapter": "One common service for a policy class",
        "page": 35,
        "printed": 33,
        "audit": 17
      }
    ]
  }
];
