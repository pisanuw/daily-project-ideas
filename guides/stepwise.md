---
checked: 2026-12-06
---

## One extract, one step at a time

The catalog lists 275 pages. Pick one and stay a while. Here it is **Binary heap**, under Heaps and priority queues. Press **Clear** to drop the default example, type a sample list into **Key**, `18 7 42 3 29 11 36 25 50 14`, and press **Build heap**. The heap is drawn twice, as a tree and as the array underneath it, with each slot's index. When the build finishes, the narration says "Building it bottom-up took 14 comparisons and 5 swaps. N = 10, height = 3."

Now press **Extract**. The 50 goes into a max box, the last key (14) moves up to the root, and the sift-down begins. Step back and nothing is lost. At step 45 of 48 the narration reads "A[1] = 14 has children 29 and 42. The larger is 42 at A[3], and 42 > 14, so swap them." Lines 15 and 16 of the pseudocode, `if largest ≠ i` and `swap A[i] and A[largest]`, are highlighted, and the variables panel shows i = 1, l = 2, r = 3 and largest = 3, with 2 comparisons and 1 swap so far.

![Screenshot: the binary heap page partway through an extract](/media/guides/stepwise-1.jpg "The binary heap page partway through an extract: 14 has just swapped with 42, with the narration, the highlighted pseudocode lines and the variables beside it")

A few controls are worth finding early:

- **Detail** sets how fine the steps are: Milestones, Normal or Every detail.
- **Speed** runs from 0.25× to 4× when you press play.
- The code menu switches between pseudocode, plain English, Python, Java and C++. Only the pseudocode is synced with the steps, and the page says so.
- **Options** changes the structure itself. For the heap that means max or min, indexing from 1 (as in CLRS) or from 0, and the build method.
- **History** lists every operation. Click one to jump to its result. Running a new operation from an earlier point replaces everything after it.

## Same list, two builds

The Learn tab says building a heap bottom-up costs O(n) and inserting the keys one at a time costs O(n log n). **Compare**, then **Binary heap with other options**, puts two copies of the page side by side, and each side keeps its own options. Open the right side's **Options**, choose "Insert the keys one at a time", and build the same ten keys. The left side took 14 comparisons and 5 swaps in 19 steps. The right side took 15 comparisons and 8 swaps in 32 steps, and it ended with a different heap (50 42 36 29 ... instead of 50 29 42 25 ...). Both are valid. There is no single right heap for a list.

![Screenshot: binary heap compared with itself](/media/guides/stepwise-2.jpg "Binary heap compared with itself: the same ten keys built bottom-up on the left and by repeated insertion on the right, giving different heaps and different counts")

Ten mixed-up keys hide most of the gap. The Learn text says ascending order is the worst case for insertion into a max-heap, so try a sorted list. With 15 ascending keys (3 to 80), bottom-up took 22 comparisons and 11 swaps, and insertion took 34 and 34. Every new key climbed to the root.

## Sharing, embedding and practice

Under **Examples**, **Copy link** gives you an address that holds every operation and where you are in it. That includes the default example and your **Clear**, which are operations too, so press **Clear history** on the History tab before building what you want to share. After Clear history, the build and the extract, the link was 247 characters, and a fresh browser opened it on step 21 of 24, the same swap of 14 and 42. **Copy embed code** gives an iframe, 720 pixels tall, with a choice of theme and whether it starts playing. To put it in a Canvas page, Instructure's guide says to use the [HTML Editor icon in the Rich Content Editor](https://community.instructure.com/en/kb/articles/662912-how-do-i-use-the-html-view-in-the-rich-content-editor), and warns that tags not on Canvas's allowlist may be stripped when you save. Check the page after saving.

**Practice** builds 3, 5 or 10 questions from a numbered set, so the same assignment link gives everyone the same questions, and **Print a worksheet** makes a paper copy. A set had questions like "Insert 25. At which index of A does 25 end up?" and "How many swaps does bottom-up build make?" **Big-O** asks you to guess the best, average and worst cost of each operation before revealing it, with a reason.

The home page also has six learning paths, from a 10-page tour for the curious to a 19-page first data structures course.

## Under the hood

Each operation is a small program that hands back a snapshot after every step: the structure, the sentence to show, the pseudocode lines to light up and the variables. Stepping back is just showing an earlier snapshot. A link stores the list of operations, the options and a random seed, compressed into the address after `#ex=`, and opening it runs the same operations again to rebuild every step. The link is the saved state. There is no copy on a server unless you sign in and save an example to an account.

## Where to be careful

- The heap page holds at most 31 keys (the Big-O tab says the array has capacity 31). The O(n) versus O(n log n) story shows up as counts of comparisons and swaps, not as running time.
- Links grow with the session, since they carry every operation, and **Clear** does not shorten them. **Clear history** does.
- Without an account, saved examples live in this browser only. The project README says clearing site data deletes them.
- The Python, Java and C++ are real code, tested against the visualization, but they show the default options. If you switched to a min-heap indexed from 0, read the pseudocode, which follows your options.
