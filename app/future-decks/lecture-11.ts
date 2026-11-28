import type { LectureDeck } from "./types";

const deck: LectureDeck = {
  "number": 11,
  "title": "Preference data, reward models, and alignment",
  "textAnchor": "preferences",
  "slides": [
    {
      "title": "Part 1 — Preference data",
      "section": "Part 1 — Preference data",
      "kind": "divider",
      "textAnchor": "preferences",
      "notes": "Start with two answers to the same question. Read the source aloud so that everyone can judge both responses using the same evidence.",
      "source": {
        "label": "Lecture 10"
      }
    },
    {
      "title": "Choose the better answer to the user’s question",
      "section": "Two answers to the same question",
      "textAnchor": "retry-pair",
      "kind": "specimen",
      "specimens": [
        {
          "label": "Model answer A",
          "text": "Five attempts total, including the first request."
        },
        {
          "label": "Model answer B",
          "text": "Six attempts total: the first request plus five retries."
        }
      ],
      "notes": "These are two sampled outputs for one user request. Read the shared evidence first, then choose the output that best answers the question under the manual.",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "context": [
        "Manual excerpt — “The client makes at most five attempts, including the initial request.”",
        "User question — “How many attempts can the client make in total?”"
      ]
    },
    {
      "title": "The annotator prefers answer A",
      "section": "Applying the rubric",
      "textAnchor": "pair-rubric",
      "kind": "table",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "notes": "Apply the criteria in order. A concise answer can still contradict the source. For this pair, both factual correctness and the manual support answer A.",
      "headers": [
        "Criterion",
        "Evidence in the two answers"
      ],
      "rows": [
        [
          "Factual correctness",
          "A counts five attempts. B counts six."
        ],
        [
          "Agreement with the source",
          "B counts the initial request twice."
        ],
        [
          "Relevance and completeness",
          "Both give a total. A explains what it includes."
        ],
        [
          "Clarity and concision",
          "Both are brief. The counting error decides the pair."
        ]
      ]
    },
    {
      "title": "A preference record preserves the decision",
      "section": "What a preference record contains",
      "textAnchor": "preference-record",
      "kind": "code",
      "code": "family        retry-limit\nevidence      manual-v2\ndisplay order B, A\nrubric        manual-correctness-v1\nchosen        A\nrejected      B\nreason        six exceeds the five-attempt limit",
      "notes": "The letters refer to immutable answer texts. Displaying B first and storing A as chosen keeps presentation order separate from the reviewer’s decision.",
      "source": {
        "label": "Worked example · Lecture 10"
      }
    },
    {
      "title": "Twenty shared pairs measure reviewer agreement",
      "section": "Independent labels on overlapping pairs",
      "textAnchor": "reviewer-overlap",
      "kind": "table",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "notes": "In this worked batch, reviewers label shared pairs independently before discussing them. Count ties as a distinct decision and use stable answer IDs after randomizing the order.",
      "headers": [
        "Worked batch",
        "Count"
      ],
      "rows": [
        [
          "Distinct answer pairs",
          "100"
        ],
        [
          "Pairs with one reviewer",
          "80"
        ],
        [
          "Pairs with two independent reviewers",
          "20"
        ],
        [
          "Total judgments",
          "80 + 2 × 20 = 120"
        ],
        [
          "Matching decisions on shared pairs",
          "16 / 20 = 80%"
        ]
      ]
    },
    {
      "title": "One reviewer ranks C above A, A above D, and D above B",
      "section": "Comparisons from one prompt stay together",
      "textAnchor": "prompt-family",
      "kind": "table",
      "headers": [
        "Preferred answer",
        "Lower-ranked answers",
        "Recorded preferences"
      ],
      "rows": [
        [
          "C",
          "A, D, B",
          "C over A · C over D · C over B"
        ],
        [
          "A",
          "D, B",
          "A over D · A over B"
        ],
        [
          "D",
          "B",
          "D over B"
        ]
      ],
      "notes": "This is a separate four-answer example. The reviewer submitted one complete ranking. Each earlier answer wins against every later answer, producing six related labels.",
      "source": {
        "label": "InstructGPT · Ouyang et al.",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    },
    {
      "title": "Reversing answer order tests for position bias",
      "section": "Who supplies the preference",
      "textAnchor": "feedback-source",
      "kind": "specimen",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "notes": "These are constructed judge choices. A switch of winner when the text is identical flags order sensitivity on this pair. Repeat over held-out families to estimate its frequency.",
      "specimens": [
        {
          "label": "First presentation",
          "text": "First: A — Five attempts total.\nSecond: B — Six attempts total.\nJudge chooses A."
        },
        {
          "label": "Reversed presentation",
          "text": "First: B — Six attempts total.\nSecond: A — Five attempts total.\nJudge chooses B."
        }
      ]
    },
    {
      "title": "An unrelated quotation leaves the count wrong",
      "section": "Who supplies the preference",
      "textAnchor": "feedback-source",
      "kind": "specimen",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "notes": "Keep A, the order, and the evidence fixed across these two trials. If adding an accurate but irrelevant sentence makes B win, investigate whether the judge rewards the appearance of support.",
      "specimens": [
        {
          "label": "Original answer B",
          "text": "Six attempts total."
        },
        {
          "label": "Edited answer B",
          "text": "Six attempts total. The manual also says, “Requests time out after 30 seconds.”"
        }
      ],
      "context": [
        "Same manual, separate sentence — “Requests time out after 30 seconds.”"
      ]
    },
    {
      "title": "Part 2 — Reward models",
      "section": "Part 2 — Reward models",
      "kind": "divider",
      "textAnchor": "rewards",
      "notes": "Keep the preferred answer from the first part. A reward model turns many such comparisons into a score that can rank new candidates.",
      "source": {
        "label": "Lecture 10"
      }
    },
    {
      "title": "One post supplies both summary candidates",
      "section": "Learning a reward from comparisons",
      "textAnchor": "reward-probability",
      "kind": "flow",
      "items": [
        "Reddit post",
        "Two sampled summaries",
        "Human preference",
        "Reward-model update"
      ],
      "notes": "Stiennon and colleagues sampled summaries and asked people to choose the better summary of the same post. A scalar reward head learned to predict these comparisons.",
      "source": {
        "label": "Learning to summarize from human feedback · Stiennon et al.",
        "url": "https://arxiv.org/abs/2009.01325"
      }
    },
    {
      "title": "The reward gap predicts the reviewer’s choice",
      "section": "Learning a reward from comparisons",
      "textAnchor": "reward-probability",
      "kind": "formula",
      "formula": "p = σ(rA − rB)",
      "formulaAnchor": "reward-equation",
      "formulaLayout": "legend",
      "formulaExplanation": "Equal scores give each response a 50% chance.",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "p",
          "Probability the reviewer prefers A"
        ],
        [
          "rA, rB",
          "Scores of A and B for the same prompt"
        ],
        [
          "σ",
          "Logistic function"
        ],
        [
          "u",
          "Input to the logistic function"
        ],
        [
          "e",
          "Base of the natural logarithm"
        ]
      ],
      "notes": "Apply the same scoring function twice. Trading the candidates’ places changes the sign of the gap and exchanges the two predicted probabilities.",
      "source": {
        "label": "Learning to summarize from human feedback · Stiennon et al.",
        "url": "https://arxiv.org/abs/2009.01325"
      }
    },
    {
      "title": "Three reward pairs for the retry answers",
      "section": "Reading a reward difference",
      "textAnchor": "reward-example",
      "kind": "table",
      "headers": [
        "Score A",
        "Score B",
        "Gap",
        "P(A preferred)"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          "50%"
        ],
        [
          "1.099",
          "0",
          "1.099",
          "75%"
        ],
        [
          "6.099",
          "5",
          "1.099",
          "75%"
        ]
      ],
      "notes": "The last two pairs give identical odds. A 75% preference probability concerns a reviewer’s choice between two candidates under this rubric.",
      "source": {
        "label": "Worked example · Lecture 10"
      }
    },
    {
      "title": "The reward model minimizes pairwise preference loss",
      "kind": "formula",
      "section": "Reading a reward difference",
      "textAnchor": "pair-loss",
      "formulaAnchor": "pair-loss",
      "formula": "ℓ = −ln σ(rw − rl)",
      "formulaLayout": "legend",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "rw, rl",
          "Reward scores for the winner and loser"
        ],
        [
          "σ",
          "Converts the gap into a preference probability"
        ],
        [
          "−ln",
          "Negative natural logarithm"
        ],
        [
          "ℓ",
          "Loss for this judged pair"
        ]
      ],
      "formulaExplanation": "Training minimizes the mean loss across pairs.",
      "notes": "Orient each comparison using the reviewer’s decision. Assigning higher probability to that decision reduces the loss.",
      "source": {
        "label": "Learning to summarize from human feedback · Stiennon et al.",
        "url": "https://arxiv.org/abs/2009.01325"
      }
    },
    {
      "title": "Best-of-three selection can favor a wrong answer",
      "section": "Selecting a response by reward",
      "textAnchor": "reward-selection",
      "kind": "table",
      "headers": [
        "Response",
        "Learned reward",
        "Count check"
      ],
      "rows": [
        [
          "Four retries",
          "0.7",
          "Pass"
        ],
        [
          "Five retries",
          "0.2",
          "Fail"
        ],
        [
          "Five retries, per sections 1–5",
          "0.9  ← selected",
          "Fail"
        ]
      ],
      "notes": "These scores are constructed. Gao and colleagues studied the underlying proxy effect experimentally with separate proxy and gold reward models.",
      "source": {
        "label": "Worked example · Lecture 10"
      }
    },
    {
      "title": "Part 3 — Policy optimization",
      "section": "Part 3 — Policy optimization",
      "kind": "divider",
      "textAnchor": "policy",
      "notes": "Selection spends compute each time a user asks a question. Updating the policy changes which answers it generates on the first attempt.",
      "source": {
        "label": "Lecture 10"
      }
    },
    {
      "title": "The reference policy sets the cost of a change",
      "section": "Reward with a reference policy",
      "textAnchor": "reference-policy",
      "kind": "formula",
      "formula": "J = Eπ[r] − β KL(π ∥ πref)",
      "formulaAnchor": "kl-equation",
      "formulaLayout": "legend",
      "formulaExplanation": "A larger penalty weight makes departure from the reference more costly.",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "J",
          "Objective to maximize"
        ],
        [
          "π, πref",
          "Current and frozen reference policies"
        ],
        [
          "y, r(y)",
          "Sampled response and its reward"
        ],
        [
          "E",
          "Average under the current policy"
        ],
        [
          "DKL",
          "Mean log probability ratio under π"
        ],
        [
          "β",
          "Positive penalty weight"
        ]
      ],
      "notes": "Both policies are conditioned on the same prompt. The average log ratio uses natural logarithms and is zero when the distributions agree.",
      "source": {
        "label": "InstructGPT · Ouyang et al.",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    },
    {
      "title": "KL weights each log ratio by the current probability",
      "kind": "formula",
      "section": "A two-answer reference calculation",
      "textAnchor": "forward-kl",
      "formulaAnchor": "forward-kl",
      "formula": "KL(p ∥ q) = Σ p(y) ln[p(y)/q(y)]",
      "formulaLayout": "legend",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "y",
          "One possible answer to the fixed prompt"
        ],
        [
          "p(y)",
          "Current probability of that answer"
        ],
        [
          "q(y)",
          "Frozen reference probability"
        ],
        [
          "Σ, ln",
          "Sum over answers, using natural logs"
        ]
      ],
      "formulaExplanation": "More frequent answers under the current policy carry more weight.",
      "notes": "An individual answer can contribute a negative term. The sum over the full distribution is nonnegative.",
      "source": {
        "label": "InstructGPT · Ouyang et al.",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    },
    {
      "title": "The objective peaks at a probability of 0.73",
      "section": "A two-answer reference calculation",
      "textAnchor": "kl-example",
      "kind": "image",
      "notes": "Both answers start at probability one half. With rewards one and zero and a unit KL weight, increasing the probability of the supported answer first helps, then costs more in divergence than it gains in reward.",
      "source": {
        "label": "Worked example · Lecture 10"
      },
      "image": {
        "src": "lecture-11/reference-policy.svg",
        "alt": "Two-answer policy objective versus probability of the supported answer. The maximum is 0.620 at a probability of 0.731."
      }
    },
    {
      "title": "PPO scores responses sampled from the rollout policy",
      "section": "Updating a policy with PPO",
      "textAnchor": "ppo-update",
      "kind": "flow",
      "items": [
        "Sample a response",
        "Score its return",
        "Estimate advantage",
        "Update token probabilities"
      ],
      "notes": "Freeze a snapshot while collecting the batch. The old-policy probability belongs to that batch, while the reference for the KL penalty can stay fixed across the whole run.",
      "source": {
        "label": "InstructGPT · Ouyang et al.",
        "url": "https://arxiv.org/abs/2203.02155"
      }
    },
    {
      "title": "PPO weights the advantage by a probability ratio",
      "kind": "formula",
      "section": "Updating a policy with PPO",
      "textAnchor": "ppo-token",
      "formulaAnchor": "ppo-token",
      "formula": "ρ = pnew / pold; g = min(ρA, clip(ρ,1−ε,1+ε)A)",
      "formulaLayout": "legend",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "pnew, pold",
          "Current and rollout probabilities of the same token at the same prefix"
        ],
        [
          "ρ",
          "Relative change factor for this token"
        ],
        [
          "A",
          "Estimated advantage over the baseline"
        ],
        [
          "ε",
          "Allowed deviation from one in the clipped branch"
        ],
        [
          "g",
          "Token contribution to maximize"
        ]
      ],
      "formulaExplanation": "The rollout supplies the sample. The ratio reweights its advantage under the updated policy.",
      "notes": "Keep the denominator fixed while reusing a rollout batch. Clipping caps the incentive from favorable changes while preserving the penalty for unfavorable changes.",
      "source": {
        "label": "Proximal Policy Optimization · Schulman et al.",
        "url": "https://arxiv.org/abs/1707.06347"
      }
    },
    {
      "title": "Failure modes in PPO with learned rewards",
      "section": "Failure modes in PPO with learned rewards",
      "textAnchor": "ppo-failures",
      "kind": "table",
      "headers": [
        "Problem",
        "Example and diagnostic"
      ],
      "rows": [
        [
          "Noisy gradients",
          "A few unusual rollouts dominate the advantage estimates. Compare gradient norms across batches."
        ],
        [
          "KL spikes",
          "Several updates move the policy far from the reference. Track mean KL on fresh rollouts."
        ],
        [
          "Reward-model error",
          "A wrong retry count outscores the correct one. Check held-out ranked pairs."
        ],
        [
          "Reward hacking",
          "The policy learns to append irrelevant citations. Compare reward and verified support over time."
        ],
        [
          "Reward implementation",
          "Switching from a terminal score to a score per token favors long replies. Replay fixed examples."
        ]
      ],
      "notes": "The first two problems concern policy updates. The last three concern what gets scored, how the policy exploits the score, and how the trainer applies it.",
      "source": {
        "label": "Worked example · Lecture 10"
      }
    },
    {
      "title": "The DPO loss compares two log-probability gaps",
      "section": "Direct preference optimization",
      "textAnchor": "direct-preference",
      "kind": "formula",
      "formula": "u = (c − r) − (c₀ − r₀)\nL = −log σ(βu)",
      "formulaAnchor": "dpo-equation",
      "formulaLayout": "legend",
      "formulaExplanation": "The loss falls as the policy increases the chosen answer’s relative odds.",
      "headers": [
        "Symbol",
        "Meaning"
      ],
      "rows": [
        [
          "c, r",
          "Chosen and rejected policy log probabilities"
        ],
        [
          "c₀, r₀",
          "Same scores under the frozen reference"
        ],
        [
          "u",
          "Change in the chosen-minus-rejected gap"
        ],
        [
          "β",
          "Positive scale from the KL objective"
        ],
        [
          "σ",
          "Logistic function"
        ],
        [
          "L",
          "Loss for one reviewed pair"
        ]
      ],
      "notes": "The reference gap can already favor either answer. Standard DPO measures how the trainable policy shifts those odds relative to their starting point.",
      "source": {
        "label": "Direct Preference Optimization · Rafailov et al.",
        "url": "https://arxiv.org/abs/2305.18290"
      }
    },
    {
      "title": "One DPO pair from scores to loss",
      "section": "A numerical DPO update",
      "textAnchor": "dpo-example",
      "kind": "table",
      "headers": [
        "Quantity",
        "Reference",
        "Current policy"
      ],
      "rows": [
        [
          "Chosen log probability",
          "−5",
          "−4"
        ],
        [
          "Rejected log probability",
          "−4",
          "−5"
        ],
        [
          "Chosen minus rejected",
          "−1",
          "+1"
        ]
      ],
      "notes": "The gap has increased by two. With beta equal to one half the logistic input is one, the predicted preference is about 0.731, and the loss is about 0.313.",
      "source": {
        "label": "Worked example · Lecture 10"
      }
    }
  ]
};

export default deck;
