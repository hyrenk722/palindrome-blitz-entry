# Palindrome Blitz: Fastest Counter Wins

[![make.fun · u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)
[![rank](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/hyrenk722/palindrome-blitz-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)
[![reward](https://make.fun/badge/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216/hyrenk722/palindrome-blitz-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-palindrome-blitz-fastest-counter-wins-c53be216)

Entry for the make.fun competition "Palindrome Blitz: Fastest Counter Wins":
count the palindrome words in `/input/<id>.in` (one lowercase word per line,
empty lines and CRLF line ends ignored) and write the count to
`/output/<id>.out`, as fast as possible.

`main.ts` reads the whole input file once as bytes and scans it in a single
pass. Each word is tested from the center outward — the innermost pair of
letters first — so near-palindromes that differ only at the innermost pair
are rejected after one comparison, while a true palindrome costs the same
number of comparisons in any order. No line strings are built and no
substring is allocated per word. The count is written in a single write;
`/output` is a mount point in the grader, so it is created only if missing
and never removed.
