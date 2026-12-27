import React, { useState } from "react";
import { PiArrowUpRightBold } from "react-icons/pi";
import "./Updates.css";
import aiCompanionship from "../images/ai_companionship.png";
import livingWithAi from "../images/living_with_ai.png";
import burst from "../images/burst.png";
import gui from "../images/gui.jpg";
import organizeThenVote from "../images/organize_then_vote.png";
import commit from "../images/commit.png";
import culturebank from "../images/culturebank.png";
import reportCover from "../images/report_cover.png";
import reportFigure from "../images/report_figure.png";
import panel from "../images/panel.svg";
// share images from the source pages
import haiMostRead from "../images/hai_most_read.jpg";
import haiCompanions from "../images/hai_companions.jpg";

const HAI_STORY =
  "https://hai.stanford.edu/news/ai-companions-may-worsen-loneliness-for-vulnerable-users-stanford-study-finds";
const CNBC_STORY =
  "https://www.cnbc.com/make-it/2026/09/10/ai-companions-lower-wellbeing-associated.html";
const REPORT =
  "https://fsi.stanford.edu/publication/ai-companions-emerging-evidence-open-questions-and-paths-toward-responsible-design";
const THREAD_NHB = "https://x.com/zhangyt0704";
const THREAD_LIVING = "https://x.com/zhangyt0704/status/2098128796163756170";
const THREAD_BURST = "https://x.com/zhangyt0704/status/1965095885429457386";

// To add an update, copy one block. `text` is the line on the left: write
// highlighted links as [words](url). The rest fills the preview.
const UPDATES = [
  {
    date: "12/2026",
    text: "The story on our AI companions study is featured in [Stanford HAI's Most-Read Stories of 2026](https://hai.stanford.edu/news/most-read-stories-of-2026)!",
    kind: "News",
    title: "Most-Read Stories of 2026",
    image: haiMostRead,
    photo: true,
    source: "Stanford HAI",
    summary:
      "One of the eight stories that drew the most interest from Stanford HAI readers this year is about our AI companions study.",
    links: [["Read the list", "https://hai.stanford.edu/news/most-read-stories-of-2026"]],
  },
  {
    date: "11/2026",
    text: "Our research on AI companionship and well-being is covered by [CNBC](https://www.cnbc.com/make-it/2026/09/10/ai-companions-lower-wellbeing-associated.html) and [Stanford HAI](https://hai.stanford.edu/news/ai-companions-may-worsen-loneliness-for-vulnerable-users-stanford-study-finds)!",
    // one preview per story
    previews: [
      {
        kind: "Media",
        title:
          "Humans can't have 'genuine' relationships with AI, says psychotherapist—and when some try, new research shows they feel less well",
        source: "CNBC Make It · September 2026",
        // loaded from CNBC's own server
        image:
          "https://image.cnbcfm.com/api/v1/image/108352729-1787321938255-Adult_female_looks_at_smartphone_negative_emotion-2223152762-Getty.jpg?v=1787322303&w=1858&h=1045&vtcrop=y",
        photo: true,
        summary:
          "Discusses our study of Character.AI users and how AI companionship relates to well-being.",
        links: [["Read on CNBC", CNBC_STORY]],
      },
      {
        kind: "Media",
        title:
          "AI Companions May Worsen Loneliness for Vulnerable Users, Stanford Study Finds",
        source: "Stanford HAI · August 2026",
        image: haiCompanions,
        photo: true,
        summary:
          "Heavy use was linked to lower well-being for people with smaller offline social circles.",
        links: [["Read on Stanford HAI", HAI_STORY]],
      },
    ],
  },
  {
    date: "09/2026",
    text: "Released our [year-long study on living with AI companions](https://arxiv.org/abs/2609.07243).",
    kind: "Preprint",
    title: "Living with AI Companions",
    source: "arXiv",
    image: livingWithAi,
    summary:
      "Sustained AI companionship predicted lower well-being, mainly through less in-person social interaction.",
    links: [
      ["Paper", "https://arxiv.org/abs/2609.07243"],
      ["Thread", THREAD_LIVING],
    ],
  },
  {
    date: "09/2026",
    text: "Released a [report on paths toward responsible AI companion design](https://fsi.stanford.edu/publication/ai-companions-emerging-evidence-open-questions-and-paths-toward-responsible-design).",
    kind: "Report",
    title:
      "AI Companions: Emerging Evidence, Open Questions, and Paths Toward Responsible Design",
    source: "Stanford Tech Impact and Policy Center",
    image: reportCover,
    summary:
      "Grew out of a multidisciplinary workshop hosted at Stanford and co-organized with Anthropic.",
    links: [["Read the report", REPORT]],
  },
  {
    date: "08/2026",
    text: "Our paper on [AI companions and psychological well-being](https://www.nature.com/articles/s41562-026-02516-2) is out in Nature Human Behaviour!",
    kind: "Paper",
    title: "Interaction with AI Companions and Psychological Well-being",
    source: "Nature Human Behaviour",
    image: aiCompanionship,
    summary:
      "A study of 1,131 Character.AI users on how companionship use relates to well-being.",
    links: [
      ["Paper", "https://www.nature.com/articles/s41562-026-02516-2"],
      ["Twitter", THREAD_NHB],
    ],
  },
  {
    date: "05/2026",
    text: "Joined a panel on human-AI relationships at the [CySoc workshop](https://cy-soc.github.io/2026/) at ICWSM!",
    kind: "Panel",
    title: "Human-AI Relationships: Risks, Rewards, and Responsibilities",
    source: "CySoc workshop · ICWSM 2026",
    image: panel,
    summary:
      "Panel discussion with Angel Hsing-Chi Hwang and Kiran Garimella.",
    links: [["Workshop page", "https://cy-soc.github.io/2026/"]],
  },
  {
    date: "04/2026",
    text: "Our work on [generative interfaces for language models](https://arxiv.org/abs/2508.19227) accepted to Findings of ACL!",
    kind: "Paper",
    title: "Generative Interfaces for Language Models",
    source: "Findings of ACL 2026",
    image: gui,
    summary:
      "Language models that answer by building an interface, not just a block of text.",
    links: [
      ["Paper", "https://arxiv.org/abs/2508.19227"],
      ["Website", "https://salt-nlp.github.io/generative_interfaces/"],
    ],
  },
  {
    date: "11/2025",
    text: "Co-organized a [workshop on AI companions](https://fsi.stanford.edu/publication/ai-companions-emerging-evidence-open-questions-and-paths-toward-responsible-design) at Stanford with Anthropic.",
    kind: "Workshop",
    title: "Stanford workshop on AI companions",
    source: "November 17, 2025",
    image: reportFigure,
    summary:
      "Researchers, industry and civil society on the evidence and open questions around AI companions.",
    links: [["Workshop report", REPORT]],
  },
  {
    date: "10/2025",
    text: "Presented [Burst](https://dl.acm.org/doi/10.1145/3757563) at CSCW!",
    kind: "Talk",
    title: "Burst: Collaborative Curation in Connected Social Media Communities",
    source: "CSCW 2025",
    image: burst,
    summary: "Sharing and curating content across connected communities.",
    links: [
      ["Paper", "https://dl.acm.org/doi/10.1145/3757563"],
      ["Thread", THREAD_BURST],
    ],
  },
  {
    date: "08/2025",
    text: "[Burst](https://dl.acm.org/doi/10.1145/3757563) accepted to CSCW!",
    kind: "Paper",
    title: "Burst: Collaborative Curation in Connected Social Media Communities",
    source: "CSCW 2025",
    image: burst,
    summary: "Sharing and curating content across connected communities.",
    links: [["Paper", "https://dl.acm.org/doi/10.1145/3757563"]],
  },
  {
    date: "08/2025",
    text: "Our new preprint on [generative interfaces for language models](https://arxiv.org/abs/2508.19227) is out!",
    kind: "Preprint",
    title: "Generative Interfaces for Language Models",
    source: "arXiv",
    image: gui,
    summary:
      "Language models that answer by building an interface, not just a block of text.",
    links: [
      ["Paper", "https://arxiv.org/abs/2508.19227"],
      ["Website", "https://salt-nlp.github.io/generative_interfaces/"],
    ],
  },
  {
    date: "06/2025",
    text: "Released our preprint on [the rise of AI companions](https://arxiv.org/abs/2506.12605).",
    kind: "Preprint",
    title: "The Rise of AI Companions",
    source: "arXiv",
    image: aiCompanionship,
    summary: "How human-chatbot relationships relate to well-being.",
    links: [
      ["Paper", "https://arxiv.org/abs/2506.12605"],
      ["Thread", "https://x.com/zhangyt0704/status/1935357314028220577"],
    ],
  },
  {
    date: "04/2025",
    text: "Our work on [understanding cognitive load in quadratic surveys](https://dl.acm.org/doi/full/10.1145/3706598.3714193) accepted to CHI!",
    kind: "Paper",
    title: "Organize, Then Vote",
    source: "CHI 2025",
    image: organizeThenVote,
    summary:
      "A two-phase interface: people organize the options first, then vote.",
    links: [["Paper", "https://dl.acm.org/doi/full/10.1145/3706598.3714193"]],
  },
  {
    date: "11/2024",
    text: "[Commit](https://dl.acm.org/doi/10.1145/3687027) received a Best Paper Honorable Mention at CSCW!",
    kind: "Award",
    title: "Commit: Online Groups with Participation Commitments",
    source: "CSCW 2024",
    image: commit,
    summary: "Online groups where members regularly commit to participating.",
    links: [
      ["Paper", "https://dl.acm.org/doi/10.1145/3687027"],
      ["Awards", "https://cscw.acm.org/2024/index.php/awards/"],
    ],
  },
  {
    date: "09/2024",
    text: "[CultureBank](https://aclanthology.org/2024.findings-emnlp.288/) accepted to Findings of EMNLP!",
    kind: "Paper",
    title: "CultureBank",
    source: "EMNLP Findings 2024",
    image: culturebank,
    summary:
      "A community-driven knowledge base for culturally aware language technologies.",
    links: [
      ["Paper", "https://aclanthology.org/2024.findings-emnlp.288/"],
      ["Website", "https://culturebank.github.io/"],
    ],
  },
];

function ExternalLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

// Turns "a [b](url) c" into text with "b" highlighted and linked.
function UpdateText({ text }) {
  // splitting on the two groups gives: text, label, url, text, label, url...
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return part;
    return (
      <ExternalLink key={i} href={parts[i + 1]} className="marker">
        {part}
      </ExternalLink>
    );
  });
}

// An update has one preview, or a `previews` list with several.
function Previews({ item }) {
  const list = item.previews || [item];
  return (
    <div className={list.length > 1 ? "preview-stack" : undefined}>
      {list.map((entry) => (
        <Preview key={entry.source} item={entry} />
      ))}
    </div>
  );
}

function Preview({ item }) {
  return (
    <div className="preview-sheet">
      <img
        src={item.image}
        alt=""
        // photos fill the frame; paper figures are shown whole
        className={`preview-image${item.photo ? " is-photo" : ""}`}
      />
      <span className="preview-kind">{item.kind}</span>
      <h3 className="preview-title">{item.title}</h3>
      <p className="preview-source">{item.source}</p>
      <p className="preview-summary">{item.summary}</p>
      <div className="preview-links">
        {item.links.map(([label, url]) => (
          <ExternalLink key={label} href={url} className="rc-chip">
            {label}
            <PiArrowUpRightBold aria-hidden="true" />
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}

export default function Updates({ icon }) {
  const [active, setActive] = useState(0);

  return (
    <section className="updates-card" aria-labelledby="updates-heading">
      <header className="updates-head">
        <h2 id="updates-heading">{icon} Recent Updates</h2>
      </header>

      <div className="updates-body">
        <ol className="timeline">
          {UPDATES.map((item, i) => (
            <li
              key={item.date + item.text}
              className={i === active ? "active" : undefined}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <button type="button" className="timeline-date">
                {item.date}
              </button>
              <div className="timeline-text">
                <UpdateText text={item.text} />
                {/* Narrow screens show the preview under the line */}
                {i === active && (
                  <div className="preview-inline">
                    <Previews item={item} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <aside className="preview-side" aria-live="polite">
          {/* key restarts the slide-in animation for each new item */}
          <div className="preview-sticky" key={active}>
            <Previews item={UPDATES[active]} />
          </div>
        </aside>
      </div>
    </section>
  );
}
