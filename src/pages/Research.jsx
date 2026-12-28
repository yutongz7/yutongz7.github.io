import React from "react";
import {
  PiFileTextBold,
  PiDatabaseBold,
  PiVideoCameraBold,
  PiLinkBold,
  PiNewspaperBold,
  PiPlayCircleBold,
  PiTrophyBold,
  PiXLogoBold,
  PiGithubLogoBold,
} from "react-icons/pi";
import ai_companionship from "../images/ai_companionship.png";
import burst from "../images/burst.png";
import commit from "../images/commit.png";
import culturebank from "../images/culturebank.png";
import gui from "../images/gui.jpg";
import hilite from "../images/hilite.png";
import organize_then_vote from "../images/organize_then_vote.png";
import living_with_ai from "../images/living_with_ai.png";
import ai_deactivation from "../images/ai_deactivation.png";
import companion_report from "../images/report_figure.png";

function HighlightAuthors({ authors, myName = "Yutong Zhang" }) {
  const parts = String(authors).split(/(\s*,\s*)/);
  const targets = [myName.toLowerCase(), `${myName.toLowerCase()}*`];

  return (
    <>
      {parts.map((part, i) => {
        const normalized = part.replace(/\s+/g, " ").trim().toLowerCase();
        if (targets.includes(normalized)) {
          return (
            <span key={i} style={{ fontWeight: "bold" }}>
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function ResearchCard({
  imageSrc,
  imageAlt,
  title,
  authors,
  venue,
  year,
  award,
  demo,
  links = {},
}) {
  const { paper, twitter, github, huggingface, video, website, press = [] } =
    links;

  return (
    <article className="rc-card">
      <div className="rc-image-wrap">
        <img src={imageSrc} alt={imageAlt || title} loading="lazy" />
      </div>

      <div className="rc-body">
        <header className="rc-head">
          <h3 className="rc-title">{title}</h3>
          {award && (
            <span className="rc-award">
              <PiTrophyBold className="icon" aria-hidden="true" /> {award}
            </span>
          )}
        </header>

        <p className="rc-authors">
          <HighlightAuthors authors={authors} />
        </p>

        {(venue || year) && (
          <p className="rc-venue">
            {venue} {year ? `· ${year}` : ""}
          </p>
        )}

        <div className="rc-links">
          {paper && (
            <a
              className="rc-chip"
              href={paper}
              target="_blank"
              rel="noopener noreferrer"
              title="View Paper"
            >
              <PiFileTextBold />
              <span>Paper</span>
            </a>
          )}
          {twitter && (
            <a
              className="rc-chip"
              href={twitter}
              target="_blank"
              rel="noopener noreferrer"
              title="Twitter thread"
            >
              <PiXLogoBold />
              <span>Thread</span>
            </a>
          )}
          {github && (
            <a
              className="rc-chip"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <PiGithubLogoBold />
              <span>Code</span>
            </a>
          )}
          {huggingface && (
            <a
              className="rc-chip"
              href={huggingface}
              target="_blank"
              rel="noopener noreferrer"
              title="Dataset on Hugging Face"
            >
              <PiDatabaseBold />
              <span>Data</span>
            </a>
          )}
          {video && (
            <a
              className="rc-chip"
              href={video}
              target="_blank"
              rel="noopener noreferrer"
              title="Video"
            >
              <PiVideoCameraBold />
              <span>Video</span>
            </a>
          )}
          {demo && (
            <a
              className="rc-chip"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              title="Live Demo"
            >
              <PiPlayCircleBold />
              <span>Demo</span>
            </a>
          )}
          {website && (
            <a
              className="rc-chip"
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              title="Project site"
            >
              <PiLinkBold />
              <span>Website</span>
            </a>
          )}
          {press.map(({ outlet, url }) => (
            <a
              key={url}
              className="rc-chip"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              title="Media coverage"
            >
              <PiNewspaperBold />
              <span>{outlet}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Research() {
  const items = [
    {
      title:
        "AI Deactivation Reduces Loneliness and Increases Social Interaction",
      authors:
        "Dora Zhao, Grace Wang, Yutong Zhang, Lujain Ibrahim, Robert E. Kraut, Diyi Yang",
      venue: "Preprint",
      year: "2026",
      imageSrc: ai_deactivation,
      links: {
        paper: "https://arxiv.org/abs/2611.25263",
        twitter: "https://x.com/zhangyt0704/status/2124942721488195804",
        press: [
          {
            outlet: "The Jerusalem Post",
            url: "https://www.jpost.com/science/ai-news/article-915733",
          },
        ],
      },
    },
    {
      title:
        "Living with AI Companions: Sustained AI Companionship Predicts Lower Well-Being Through Lower Human Interaction",
      authors:
        "Yutong Zhang, Dora Zhao, Yixin Wang, Rebecca Anselmetti, Jeffrey T. Hancock, Robert Kraut, Diyi Yang",
      venue: "Preprint",
      year: "2026",
      imageSrc: living_with_ai,
      links: {
        paper: "https://arxiv.org/abs/2609.07243",
        twitter: "https://x.com/zhangyt0704/status/2098128796163756170",
      },
    },
    {
      title:
        "AI Companions: Emerging Evidence, Open Questions, and Paths Toward Responsible Design",
      authors:
        "Yutong Zhang, Dora Zhao, Nestor Maslej, Matthew R. DeVerna, Ruopeng An, Nathan Berl, Eisha Buch, Nathanael J. Fast, Dylan Hadfield-Menell, Jodi Halpern, Karen Jusko, Pat Kilby, Sunnie S. Y. Kim, Sunny Liu, Kim Malfacini, Ryan K. McBain, Sanyam Mehra, Jared Moore, Desmond C. Ong, Pat Pataranutaporn, Roma Patel, Lonnie Shumsky, Ranjit Singh, Maxwelle Sokol, Cori Stott, Jina Suh, Lisa Titus, Ryn Linthicum, Evan Frondorf, Robert E. Kraut, Diyi Yang, Jeffrey T. Hancock",
      venue: "Report, Stanford Tech Impact and Policy Center",
      year: "2026",
      imageSrc: companion_report,
      links: {
        paper:
          "https://fsi9-prod.s3.us-west-1.amazonaws.com/s3fs-public/2026-09/091626_tip-aicompanions-web_0.pdf",
      },
    },
    {
      title:
        "Interaction with AI Companions and Psychological Well-being",
      authors:
        "Yutong Zhang, Dora Zhao, Jeffrey T Hancock, Robert Kraut, Diyi Yang",
      venue: "Nature Human Behaviour",
      year: "2026",
      imageSrc: ai_companionship,
      links: {
        paper: "https://www.nature.com/articles/s41562-026-02516-2",
        press: [
          {
            outlet: "CNBC",
            url: "https://www.cnbc.com/make-it/2026/09/10/ai-companions-lower-wellbeing-associated.html",
          },
          {
            outlet: "Stanford HAI",
            url: "https://hai.stanford.edu/news/ai-companions-may-worsen-loneliness-for-vulnerable-users-stanford-study-finds",
          },
        ],
        twitter: "https://x.com/zhangyt0704/status/1935357314028220577",
        // github: "",
        // huggingface: "",
        // video: "",
        // website: "",
      },
    },
    {
      title: "Generative Interfaces for Language Models",
      authors:
        "Jiaqi Chen*, Yanzhe Zhang*, Yutong Zhang, Yijia Shao, Diyi Yang",
      venue: "Findings of the Association for Computational Linguistics (ACL)",
      year: "2026",
      imageSrc: gui,
      links: {
        paper: "https://arxiv.org/abs/2508.19227",
        twitter: "https://x.com/StevenyzZhang/status/1960738887741120608",
        website: "https://salt-nlp.github.io/generative_interfaces/",
        github: "https://github.com/SALT-NLP/GenUI",
        huggingface: "https://huggingface.co/datasets/SALT-NLP/GenUI",
        demo: "https://salt-nlp.github.io/generative_interfaces/dataviewer/data_viewer.html",
      },
    },
    {
      title:
        "Burst: Collaborative Curation in Connected Social Media Communities",
      authors:
        "Yutong Zhang, Taeuk Kang, Sydney Yeh, Anavi Baddepudi, Lindsay Popowski, Tiziano Piccardi, Michael S. Bernstein",
      venue:
        "ACM SIGCHI Conference on Computer-Supported Cooperative Work & Social Computing (CSCW)",
      year: "2025",
      imageSrc: burst,
      links: {
        paper: "https://dl.acm.org/doi/10.1145/3757563",
        twitter: "https://x.com/zhangyt0704/status/1965095885429457386",
      },
    },
    {
      title:
        "Organize, Then Vote: Exploring Cognitive Load in Quadratic Survey Interfaces",
      authors:
        "Ti-Chung Cheng, Yutong Zhang*, Yi-Hung Chou*, Vinay Koshy, Tiffany Wenting Li, Karrie Karahalios, Hari Sundaram",
      venue:
        "ACM SIGCHI Conference on Human Factors in Computing Systems (CHI)",
      year: "2025",
      imageSrc: organize_then_vote,
      links: {
        paper: "https://dl.acm.org/doi/full/10.1145/3706598.3714193",
      },
    },
    {
      title: "Commit: Online Groups with Participation Commitments",
      authors: "Lindsay Popowski, Yutong Zhang, Michael S. Bernstein",
      venue:
        "ACM SIGCHI Conference on Computer-Supported Cooperative Work & Social Computing (CSCW)",
      year: "2024",
      award: "Best Paper Honorable Mention (top 3%)",
      imageSrc: commit,
      links: {
        paper: "https://dl.acm.org/doi/10.1145/3687027",
        twitter: "https://x.com/lindsaypopowski/status/1852391119558226100",
      },
    },
    {
      title:
        "CultureBank: An Online Community-Driven Knowledge Base Towards Culturally Aware Language Technologies",
      authors:
        "Weiyan Shi, Ryan Li, Yutong Zhang, Caleb Ziems, Sunny Yu, Raya Horesh, Rogério Abreu De Paula, Diyi Yang",
      venue:
        "EMNLP Findings of the Association for Computational Linguistics (EMNLP)",
      year: "2024",
      imageSrc: culturebank,
      links: {
        paper: "https://aclanthology.org/2024.findings-emnlp.288/",
        website: "https://culturebank.github.io/",
        github: "https://github.com/SALT-NLP/CultureBank",
        huggingface: "https://huggingface.co/datasets/SALT-NLP/CultureBank",
        twitter: "https://x.com/shi_weiyan/status/1783173250513785219",
      },
    },
    {
      title: "HILITE: Human-in-the-loop Interactive Tool for Image Editing",
      authors:
        "Arya Pasumarthi, Armaan Sharma, Jainish Patel, Ayush Bheemaiah, Subhadra Vadlamannati, Seth Chang, Sophia Li, Eshaan Barkataki, Yutong Zhang, Diyi Yang, Graham Neubig, Simran Khanuja",
      venue:
        "IEEE International Conference on Big Data (Undergraduate Symposium)",
      year: "2024",
      award: "Best Paper Runner-Up",
      imageSrc: hilite,
      links: {
        paper: "https://ieeexplore.ieee.org/abstract/document/10825916/",
      },
    },
    // {
    //   title: "Influence Pathway Discovery on Social Media",
    //   authors:
    //     "Ruijie Wang*, Xinyi Liu*, Dachun Sun*, Jinning Li, Christina Youn, You Lyu, Jianyuan Zhan, Dayou Wu, Xinhe Xu, Mingjun Liu, Xinshuo Lei, Zhihao Xu, Yutong Zhang, Zehao Li, Qikai Yang, Tarek Abdelzaher",
    //   venue:
    //     "The 9th IEEE International Conference on Collaboration and Internet Computing (CIC)",
    //   year: "2023",
    //   imageSrc: influence_pathways,
    //   links: {
    //     paper: "https://arxiv.org/abs/2309.16071",
    //   },
    // },
  ];

  return (
    <section className="rc-wrap">
      <h1 className="rc-page-title">Selected Publications</h1>
      <p className="rc-page-subtitle">
        See{" "}
        <a
          href="https://scholar.google.com/citations?user=z-icHtMAAAAJ&hl=en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar
        </a>{" "}
        for full list of publications.
      </p>
      <div className="rc-list">
        {items.map((item, idx) => (
          <ResearchCard key={idx} {...item} />
        ))}
      </div>
    </section>
  );
}
