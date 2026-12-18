/*
 * Blog posts.
 *
 * To add a new article, copy one of the objects below and change:
 *   id      - a unique short name used in the URL (letters, numbers, dashes only)
 *   title   - the article title (this is what the search looks at)
 *   date    - the publication date, in YYYY-MM-DD format
 *   summary - one or two sentences shown in the article list
 *   content - the body of the article, written in HTML (<p>, <h3>, <ul>, <a>, <img>, ...)
 *
 * Posts are shown newest first, sorted by date automatically.
 */
const POSTS = [
    {
        id: "nlp-research-trends",
        title: "The Shifting Landscape of NLP Research (Part 1): Publication Growth",
        date: "2026-10-15",
        summary: "A look at how many papers the NLP community has published over the years.",
        content: `
            <p>
                The longer I've worked in NLP, the more I'm struck by how quickly the field is changing.
                About a decade ago, it was entirely feasible to skim the abstracts of every accepted paper at a top conference like ACL. Today, the sheer volume of accepted work has made that task practically impossible to keep up with at a human pace! 
                So I decided to look at how many papers have been accepted at top NLP conferences over the last five years, and how the dominant research topics have shifted.
            </p>
            <h3>How Many Papers Are We Talking About?</h3>
            <p>
                For this analysis, I focused on the years 2020 through 2025. 
                The data comes from the <a href="https://github.com/acl-org/acl-anthology/tree/master" target="_blank">ACL Anthology's GitHub repository</a> or their official website, where accepted papers are stored along with their titles and abstracts — which is what I'll be referencing throughout.
            </p>
            <p>
                Figure 1. breaks down the number of papers accepted at five major NLP conferences (ACL, COLING, EACL, EMNLP, and NAACL) counting both oral presentations and poster acceptances, for years in which the conference was held.            </p>
            <figure>
                <img src="articles-figs/nlp-research-trends/NLP-conferences-trends.png" alt="Diagram of">
                <figcaption>Figure 1. Number of accepted papers for ACL, COLING, EACL, EMNLP, and NAACL conferences.</figcaption>
            </figure>
            <p>
                ACL, the top NLP conference, has gone from 780 to nearly 1,700 accepted papers, an 110% increase within only five years that speaks to the growing volume of quality work in the field. 
                EMNLP follows the same pattern, growing from 750 to almost 2,100 accepted papers.
                And that's just the accepted papers, when you think about how many more must have been submitted just to go through review, the numbers become even more enormous.
                COLING, EACL, and NAACL, on the other hand, didn't follow the same pattern. It's hard to say exactly why, it could be down to each conference's own policies, or it may simply be that authors are increasingly directing their work toward ACL, EMNLP, and other conferences instead.
                To broaden the scope, I also looked beyond NLP-specific venues, examining trends at the top ML and AI conferences: ICML, NeurIPS, and ICLR, with the results presented in Figure 2.
                </p>

            <figure>
                <img src="articles-figs/nlp-research-trends/ML-conf-trends.png" alt="Diagram of">
                <figcaption>Figure 2. Accepted paper counts across ICLR, ICML, and NeurIPS, compared against the subset of NLP-focused work within each conference.</figcaption>
            </figure>

            <p>
                As you can see, the same pattern holds, accepted paper counts have been climbing year over year, much like ACL and EMNLP. 
                NeurIPS stands out the most, growing from roughly 1,800 accepted papers to over 5,500, by far the largest jump of any conference in this analysis!
                ICML and ICLR show a similar jump, both climbing toward nearly 3,500 papers. 
                That said, it's important to remember that these conferences cover all areas of AI, not just NLP.
                So I've decieded to include a breakdown of how many of those accepted papers are specifically NLP-related.
                One interesting thing to notice is that the number of NLP papers within these conferences has been growing too (green bars represent).
                NLP papers went from making up around 5-15% of accepted work to nearly 27-30% — and what's particularly interesting is that this jump became most noticeable from 2023 onward.
                So why 2023 specifically? Well, that's right around the time Large Language Models (LLMs) emerged. I'm not trying to draw any hard conclusions here, and correlation doesn't always mean causation — but at the same time, it would be hard to argue that LLMs had nothing to do with this spike.
                The rise of LLMs brought with it a wave of new research directions in NLP, which likely explains this uptick.
            </p>
            <p>
                For NLP researchers tracking a single year — say 2025 — the volume of literature is staggering: roughly 9,000 papers published across just 7 major conferences alone!
                Of course, most researchers don't need to monitor every corner of NLP, focusing on one or two core areas of interest is a natural and practical strategy. 
                But this raises an important question: are these subfields truly isolated from one another? 
                If the field is more interconnected than it appears, can you really afford to look at only one small slice of it?
            </p>
        `
    }
    ,
    {
        id: "llm-change-impact-analysis",
        title: "The Shifting Landscape of NLP Research (Part 2): Topic Trends",
        date: "2026-11-05",
        summary: "A look at how the NLP community research topics have shifted over the years.",
        content: `
            <p>
                After looking at the growth in NLP papers in my <a href="article.html?id=nlp-research-trends" target="_blank" rel="noopener noreferrer">previous article</a>, I became curious about how the research topics themselves have changed from 2020 to 2025.
                Using the abstracts of papers from this period, I ran a clustering algorithm on top of the topic modeling with BERTopic to identify the main topics submitted to two of the well-known conferences in NLP domain, ACL and EMNLP, each year.
            </p>
            <h3>What Have NLP Researchers Been Working On?</h3>
            <p>
                To group the papers for each year, I applied BERTopic to their abstracts, which clusters them by semantic similarity and labels each cluster with its most distinctive keywords. 
                Papers that didn't fit any cluster were reassigned to their closest topic, so every paper belongs to one category. 
                Below, Figure 1, showes the results for the ACL conference within these years, with topics listed in descending order so the largest categories appear first.”
            </p>

            <figure>
                <img src="articles-figs/nlp-topic-trends/acl.png" alt="Diagram of" style="width: 600px; height: auto;">
                <figcaption>Figure 1. Topic trends across 2020 to 2025 in ACL conference.</figcaption>
            </figure>

            <p>
                One interesting pattern is that the emergence of LLMs within 2023 has changed the topics significantly.
                Topics such as "Question Answering", "Machine Translation", and "NER Recognition", which were among the top trending topics before 2023, no longer appear among the 10 most published topics after that year.
                Note that this doesn't mean these fields have no research. It means they aren't among the trending topics at ACL.
                "Dialogue Systems" was among the top 5 topics before 2023, but it has since dropped to one of the least-studied areas.
                On the other hand, post-2023 trends center on LLM-related topics such as RAG, chain-of-thought reasoning, alignment, and agents.
                These are some of the patterns for the topics within the ACL conference. I have done the same for the EMNLP conference, which you can see in Figure 2.
                </p>

            <figure>
                <img src="articles-figs/nlp-topic-trends/emnlp.png" alt="Diagram of" style="width: 600px; height: auto;">
                <figcaption>Figure 2. Topic trends across 2020 to 2025 in EMNP conference.</figcaption>
            </figure>
            <p>
                For the EMNLP the same pattern as ACL can be observed.
                Several topics that were prominent before 2023 no longer appear among the leading trends after that year.
                These topics overlap with the ones within the ACL conference such as "Question Answering", "Machine Translation", and "NER Recognition".
                Meanwhile, new topics such as "RAG" and "Reasoning" have risen to prominence since 2023.
                One research direction that has remained relevant and continued to attract attention despite the rapid emergence and evolution of LLMs is Vision and Language. The intersection of visual and linguistic understanding remains a particularly active area of research.
                Although I cannot fully explain the reasons behind this sustained research interest, I believe one possible explanation is that integrating vision and language remains a fundamentally challenging problem. Regardless of how powerful individual vision or language models become, effectively bridging the two modalities requires more than improving their capabilities independently. 
                I will leave it to you to explore further if this is an area of interest.

            </p>
            <p>
               The most interesting observation (for me!) is that the topics trends between ACL and EMNLP are mainly the same.
               Considering the growing number of papers being published (again you can check my <a href="article.html?id=nlp-research-trends" target="_blank" rel="noopener noreferrer">previous post</a>) and the increasing similarity in research topics, it becomes particularly important to identify meaningful research gaps, distinguish genuinely novel contributions, and explore underinvestigated directions that can advance the field. Well this is my opinion! You can disagree with me :) 

            </p>
        `
    },
    {
        id: "tokenization",
        title: "Tokens: The Start of All Language Models and the Algorithms Behind Them",
        date: "2026-12-17",
        summary: "A quick study of the widely used tokenization techniques in famous LLMs and their main idea behind them.",
        content: `
            <p>
            The beginning of all foundation models is the tokenization process. Regardless of the language at hand, the text should go through tokenization, where the raw text is broken into individual units called tokens. Let me mention that tokens are not words; a token can be a meaningful word, or it can just be a substring of a word that has no meaning on its own. The concept of a token is broad, and I will address it in more detail. So let's see how the process is done and, most importantly, why this approach has been taken to train LLMs.
            <p>
            
            <h3>Part 1: What is tokenization, and which algorithms are used to build the vocabulary?</h3>
            
            <p>
            To begin understanding tokenization, we should go into the computer's perspective on how it sees text (you can expand this to other data types as well). At this stage, I am not going down to the really low level of 0s and 1s; rather, I want to focus on how we are going to define a text. The focus is mainly on WHAT the UNITS are. The most intuitive way of describing a unit is to either say each character is a unit or each meaningful word can be considered as a unit (unigram), and given that, a vocabulary dictionary can be created. However, there are multiple problems that occur with such an intuition:
            </p>
            <ol>
                <li>
                    <strong>Characters as Unit:</strong>
                    <ul>
                        <li>
                            <strong>Pros:</strong>
                            <ul>
                                <li>No need for a tokenization model to be trained or performed.</li>
                            </ul>
                        </li>
                        <li>
                            <strong>Cons:</strong>
                            <ul>
                                <li>The sequence would be as long as the actual text sequence, which is approximately 4-5 times bigger than when tokenization is performed. Therefore, the context window shrinks by the same factor.</li>
                                <li>Generation becomes slower, as the model has to generate one token (character) at a time.</li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li>
                    <strong>Meaningful Words as Unit - Unigram:</strong>
                    <ul>
                        <li>
                            <strong>Pros:</strong>
                            <ul>
                                <li>The most intuitive approach, and close to human understanding.</li>
                            </ul>
                        </li>
                        <li>
                            <strong>Cons:</strong>
                            <ul>
                                <li>Someone has to decide “what” a meaningful word is.</li>
                                <li>Any unknown or unseen word has to fall back to the character level.</li>
                            </ul>
                        </li>
                    </ul>
                </li>
            </ol>
            
            <p>
                Although these units have been used, they are not the efficient way when it comes to large and long contexts or even when multi-language models wanted to be designed no more important than the efficiency of these techniques. Therefore, given the challenges of selecting units intuitively (whole words leave rare words unknown, characters make sequences too long, and linguistically defined units require language-specific resources), researchers adopted another idea of creating sub-words instead which uses the idea behind (and even its algorithm of) Byte Pair Encoding (BPE), which was introduced in 1994, originally a data-compression algorithm, for tokenization. It produces a vocabulary of a fixed, predefined size, keeps tokenized sequences relatively short by merging the most frequent symbol pairs into single tokens, and can still represent rare or unseen words by composing them from smaller, frequently occurring pieces, or any text at all in its byte-level variants. BPE is not the only algorithm used, along with BPE two widely used algorithms are used as well which are called WordPice and SentencePiece. The functionality of WordPiece and SentencePiece differs somewhat from BPE. However, all three approaches use statistical patterns in the training corpus to learn a vocabulary of subword tokens. Below I am going to discuss the main idea behind each of their algorithms:
            </p>
            
            <h4>Byte Pair Encoding (BPE)</h4>
            
            <p>
                BPE builds a tokenizer's vocabulary from a corpus using a greedy, bottom-up approach. It starts with a small base vocabulary made of every individual character (or byte in byte-level BPE, just to make sure all bytes are covered even if they are not in the training corpus) that appears in the corpus. It then repeatedly merges existing tokens into larger ones and adds each new token to the vocabulary. This raises two questions:.<br>
<strong>Choosing candidate merges:</strong> We only want larger tokens that actually show up in the corpus as substrings of words. A token that never appears in the data is useless to us. So BPE doesn't combine tokens at random. It goes through every word/span in the corpus (at first split into single characters/bytes) and looks at each pair of adjacent tokens within each word/span (position i and i+1), not across word boundaries unless explicitly marked. It counts how often each adjacent pair occurs across the corpus (weighted by word frequency), giving a list of candidate merges and their frequencies.<br>
<strong>Selecting the best merge:</strong> Adding every candidate to the vocabulary would defeat the purpose of the algorithm. Instead, BPE picks only the most frequent pair (breaking ties deterministically, e.g., lexicographically or by first seen), adds the merged token to the vocabulary, replaces every occurrence of that pair in the corpus with the new token, and recalculates pair counts for the next round.<br>
When does it stop? The process repeats until vocab_size is reached or no adjacent pairs remain to merge (e.g., all words become single tokens).

            </p>
            <p>To better understand the process, I worked through a simple example. The text isn't meaningful; it's built from repeated characters so it's easy to see how BPE handles repetition:</p>
            <pre><code>
Text: "AABFGCD AA F G AABVT  CDA CABAAB"
Initial vocabs: {A, B, F, G, C, D, V, T}
step 1: [(AA, 4), (AB, 3), (BF, 1), (GC, 1), (CD, 2), ...] # go through the words in text and pair i, i+1 chars and count the freq within the text
decision --> AA is the max. therefore, vocabs = Initial vocabs + {AA}
        to ease the intituion, I replace AA with Z: ZBFGCD Z F G ZBVT CDA CABZB

step 2: [(ZB, 2), (BF, 1), (FG, 1), (GC, 1), (CD, 2), ...]
decision --> either ZB or CD, we choose ZB here. therefore, vocabs = vocabs + {AAB}
        to ease the intituion, I replace ZB with X: XFGCD Z F G XVT CDA CABX

step 3: [(XF, 1), (FG, 1), (GC, 1), (CD, 2), (), ...]
decision --> max in CD. therefore, vocabs = vocabs + {CD}
        to ease the intituion, I replace CD with Y: XFGY Z F G XVT YA CABX

Terminate or Continue # all pairs are appearing once in the text therefore, we can chose to stop here based on the rule no pair appears more than one, or we can keep going to reach a vocab_size threshold...I chose terminate :)
Final Vocabulary: {A, B, F, G, C, D, V, T, AA, AAB, CD}
</code></pre>
            
            <h4>WordPiece</h4>
            
            <p>
                The WordPiece algorithm is very similar to BPE in terms of building the vocabulary bottom-up, but with a small alteration. One of the main differences is how they calculate the most frequent pair. In BPE, the frequency is the number of times a pair of tokens appears together in the corpus; however, in WordPiece, the frequency is relative, as this count is divided by the product of the frequencies of each of the sub-tokens. 
                This penalizes pairs made of very frequent sub-tokens and focuses instead on how strongly the sub-tokens belong to each other rather than how often they repeat [count(pair(i, i+1)) / (count(i)*count(i+1))]. 
                So this difference mainly comes from the different perspectives of the two algorithms. 
                In BPE, the idea is to compress the data and make the text shorter, whereas WordPiece was originally designed around language models and focuses on making the training text more likely. 
                Also, in WordPiece, the starting vocabulary includes more than the individual characters. Each character that appears inside a word also gets a second version with a "##" prefix, which marks it as continuing a word rather than starting one. Merging then usually continues until the vocabulary reaches a target size (typically used in LMs - some also focus on likelihood threshold or nothing left to merge!).
            </p>
            <p>
            To better understand WordPiece, I'll apply it to the same example. I won't show every step:
            </p>

<pre><code>
Text: "AABFGCD AA F G AABVT  CDA CABAAB"
Initial vocabs: {A, F, G, C, ##A, ##B, ##F, ##G, ##C, ##D, ##V, ##T}
step 1: [(A ##A, 3/(3*7)), (##A ##B, 4/(7*4), ...)]
decision: if you canculate for all the max is for pair ##F##G with score of 1. therefore, vocabs = Initial vocabs = {##F##G}
        to ease the intituion, I replace ##F##G with Z: AABZCD AA F G AABVT CDA CABAAB

step 2: [(A ##A, 3/(3*7)), (##A ##B, 4/(7*4), ..., (##F##G ##C, 1/(1*1)), ...]
decision: again if you go through all possible pairs the winner is ##F##G##C
.
.
Final Vocabulary: {A, C, F, G, ##A, ##B, ##C, ##D, ##F, ##G, ##T, ##V, ##FG, ##FGC, ##VT, ##FGCD, CD, ##BFGCD, ##BVT, AA, AABFGCD, AABVT, CDA, CA, CAB, CABA, CABAA, CABAAB}
</code></pre>
            
            <h4>SentencePiece</h4>
            <p>
                SentencePiece isn't a standalone subword algorithm, rather it's a tokenization framework that runs either BPE (bottom-up) or Unigram (top-down) directly on raw text. Its signature trick is replacing spaces with ▁ and treating it as an ordinary character in the stream, so spacing becomes part of the learned subwords and detokenization is lossless. So, I have not discussed the Unigram technique much, but the whole idea is to keep the tokens whose removal hurts the most. Unigram is generally more computationally expensive to train than BPE, which is one reason BPE is more widely used, especially with large corpora.
                Considering the unigram scenario, what SentencePiece does is that it starts with a large set of candidates vocabs, which are every characters plus substrings that repeats (pairs which appears > 1 in the text).
                Then it will give each vocab a probability using the expectation-maximization (EM) algorithm to check how hard a vocab is to be replaced.
                Then it removes the vocab whose loss hurts the likelihood of the text least. This process is repeated until the vocabulary reaches the target size.
            </p>
            <p>
            To better understand SentencePiece, I'll apply it to the same example. I won't show every step, I will use the loss rule for keeping and removing:
            </p>
            
<pre><code>
Text: "AABFGCD AA F G AABVT  CDA CABAAB"
Initial vocabs: {▁, A, B, C, D, F, G, T, V, ▁AA, ▁AAB, ▁C, AA, AAB, AB, CD}
step 1: [(_AA, 3/52), (AB, 4/52, ...)] # 52 is the total counts of all vocabs in the initial set
decision: CD, AB, _C are selected to be kept in the vocab as the likelihood loss are the highest (harder to be replaced), the rest will be removed -- another alternative is to choose the ones that more frequently are used and keep those.
        vocabs = Initial vocabs - {▁AA, ▁AAB, AA, AAB}
        
Final Vocabulary: {▁, A, B, C, D, F, G, T, V, ▁C, AB, CD}
</code></pre>


            <h3>Part 2: What’s next?</h3>
            <p>
                After the tokenizer is trained and the vocabulary is created, the next step is to convert new input text into its corresponding list of tokens. 
                Two widely used encoding approaches are BPE, which applies the learned merge rules in priority (merge) order to combine base units into subwords, and WordPiece, which uses a greedy longest-match-first scan from left to right within each word. 
                As I mentioned before, in WordPiece, non-initial subword pieces (tokens that are not at the start of a word) are typically prefixed with ## (such as ##ing) to show the model they continue an existing word rather than starting a new one. 
                Whereas standard BPE often does not use ## and also in SentencePiece the beginning of a word is tagged with ▁ rather than the middle tokens.
                Once tokenization is done, the tokens are passed through the model, which I will cover later in another post!

            </p>
        `
    }
];
