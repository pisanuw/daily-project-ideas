---
checked: 2026-12-06
---

## Same arithmetic, eight times the misses

Say you are checking a sample matrix-vector product, `y[i] += A[i][j] * x[j]` with `#define N 64` and everything in `double`. Put the row-by-row version (`i` outside, `j` inside) in Kernel A, tick **Compare with a second kernel**, and put the column-by-column version (loops swapped) in Kernel B. Set the cache to 8 KB, 64 B lines, 2-way, LRU. The line under the settings says 64 sets × 2 ways × 64 B, with 6 offset bits and 6 index bits.

Both kernels make 16,384 accesses. Row order misses 528 times (3.2%), and every one is compulsory: 512 for `A`, one per 8-double line, plus 8 each for `x` and `y`. Column order misses 4,180 times (25.5%). 528 of those are compulsory, none are capacity, and 3,652 are conflict misses. Every single read of `A` missed, 4,096 out of 4,096.

The Theater shows why. Pick Kernel B and press **Next miss** until access 350, a read of `A[23][1]` in set 56. It is a conflict miss, and it evicts `A[7][0..7]`. Set 56 holds `A[23]` and `A[15]` and nothing else. Each row of `A` is 512 bytes, 8 lines, so rows 7, 15, 23, 31 and so on all land in set 56. A column walk spreads its 64 lines over just 8 of the 64 sets, 16 slots in total. The memory map makes the same point: one block of 16 cached rows, sliding down the left edge of the array.

![Screenshot: the Theater stopped at access 350 of the column-order kernel](/media/guides/cache-miss-theater-1.jpg "The Theater stopped at access 350 of the column-order kernel: a conflict miss on A[23][1] in set 56, with the memory map showing only 16 rows of the first column block cached")

## Padding beats ways

The obvious fix is more associativity. The **Sweep** panel says otherwise. Varying associativity over 1, 2, 4, 8 and 16 ways left Kernel B at 4,180 misses from 2-way to 16-way (direct-mapped was 4,461). Doubling the ways halves the number of sets, so the column still lands in 16 slots.

Padding the rows works. Declare `double A[N][N + PAD];` with `#define PAD 0` in both kernels, choose `PAD` under **Vary** and give it `0, 1, 2, 4, 8`.

![Screenshot: a sweep over PAD](/media/guides/cache-miss-theater-2.jpg "A sweep over PAD: column-order misses fall from 25.5% at PAD 0 to 3.6% at PAD 1, rise to 7.3% at PAD 2, and reach 3.3% at PAD 8, while row order stays near 3.2%")

One extra `double` per row took column order from 4,180 misses to 584. PAD 2 and PAD 4 were worse than PAD 1 (1,201 and 967), and PAD 8 got to 533, within a handful of row order. The curve is not monotonic, so run the sweep rather than trusting a rule of thumb.

## Using it

1. Start from one of the eight presets or paste a loop nest. Textbook snippets with `#include` lines or a `void kernel(void)` wrapper go in unchanged.
2. Set size, line size, associativity, replacement (LRU, FIFO or seeded random) and the two write policies.
3. Read **Results** for hits, misses, the three kinds of miss, bytes moved, and misses per array and per source line.
4. Use the Theater to step, step back, jump to the next miss or play at 2 to 20,000 accesses a second. Hover a cache line to see which access brought it in.
5. Run a **Sweep** over any `#define` or cache parameter.
6. Under **Exam questions**, pick a seed, a count and the templates. Six questions from seed 1 came with an answer key in the Markdown download, such as "448 conflict misses" for two `int` arrays a cache size apart. **Copy share link** puts both kernels and the cache in the URL.

## Under the hood

The app has its own small C parser and runs the loop nest as an interpreter, recording every array access with its address and source line. Arrays are laid out row-major, which the C standard requires ([N1570, section 6.5.2.1](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf): "arrays are stored in row-major order (last subscript varies fastest)"). The first array starts at `0x10000` and each later one at the next 64-byte boundary. Scalars live in registers. In `y[i] += ...` the read of `y[i]` comes first, then the reads on the right from left to right, then the write. That is why each inner iteration costs exactly 4 accesses here.

To label misses it runs two more caches beside yours, an infinite one and a fully associative LRU cache of the same size. A miss on a line never seen before is compulsory. A miss the fully associative cache also has is capacity. Everything else is conflict.

## Where to be careful

- The labels depend on that LRU reference cache. Shrink the cache to 4 KB and the same column-order kernel shows 4,182 misses, 3,654 of them capacity and 0 conflict. PAD 8 still cut it to 1,922. A miss labelled capacity can still go away when you change the layout.
- It models one level of data cache with no prefetcher or TLB, and the access order is fixed. A compiler would probably keep `y[i]` in a register for the whole inner loop of row order, which this model does not do. Treat the counts as the model's answer, not your laptop's.
- Array contents are not simulated. `s += A[idx[i]]` was rejected with "line 5: the index of A depends on array contents, which are not simulated", and `double *p;` with "pointers are not supported". A loop that runs to `i <= 64` stops with "A[64] is out of bounds", which is a decent lesson in itself.
- Canvas's [QTI import guide](https://community.instructure.com/en/en/kb/articles/660996-how-do-i-import-quizzes-from-qti-packages) asks for a QTI .zip file, and the app downloads a single `cache-questions.qti.xml`. The project README also says the export has not been imported into a live Canvas course yet, so try it in a sandbox course first.
