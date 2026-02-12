import Accordion from "./components/Accordion";
import type { AccordionItemData } from "./components/types";
import iconStar from "./assets/images/icon-star.svg";
import backgroundPatternDesktop from "./assets/images/background-pattern-desktop.svg";
import backgroundPatternMobile from "./assets/images/background-pattern-mobile.svg";
import "./App.css";

const accordionItems: AccordionItemData[] = [
  {
    id: "faq-1",
    title: "What is Frontend Mentor, and how will it help me?",
    content: (
      <p>
        Frontend Mentor offers realistic coding challenges to help developers
        improve their frontend coding skills with projects in HTML, CSS, and
        JavaScript. It's suitable for all levels and ideal for portfolio
        building.
      </p>
    ),
  },
  {
    id: "faq-2",
    title: "Is Frontend Mentor free?",
    content: (
      <p>
        Yes, Frontend Mentor offers both free and premium coding challenges,
        with the free option providing access to a range of projects suitable
        for all skill levels.
      </p>
    ),
  },
  {
    id: "faq-3",
    title: "Can I use Frontend Mentor projects in my portfolio?",
    content: (
      <p>
        Definitely! Please do feel free to use whatever you build in your
        portfolio. Helping developers add professional-looking projects to their
        portfolio is one of the reasons we create these challenges.
      </p>
    ),
  },
  {
    id: "faq-4",
    title: "How can I get help if I'm stuck on a challenge?",
    content: (
      <>
        <p>
          The best place to get help is inside Frontend Mentor's Discord
          community. There's a help channel where you can ask questions and seek
          support from other community members.
        </p>
        <p>
          You can also check out the resources section for helpful articles and
          tutorials.
        </p>
      </>
    ),
  },
];

function App() {
  return (
    <div className="App">
      <picture className="background-pattern" aria-hidden="true">
        <source srcSet={backgroundPatternMobile} media="(max-width: 768px)" />
        <img src={backgroundPatternDesktop} alt="" />
      </picture>
      <div className="container">
        <header className="header">
          <h1 className="title">
            <img src={iconStar} alt="Star Icon" className="star-icon" />
            FAQs
          </h1>
        </header>

        <main>
          <Accordion items={accordionItems} allowsMultiple={false} />
        </main>
      </div>
    </div>
  );
}

export default App;
