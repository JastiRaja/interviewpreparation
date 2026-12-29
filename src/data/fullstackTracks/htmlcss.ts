import type { FullStackTrack } from "../fullstackTrackTypes";

export const htmlCssTrack: FullStackTrack = {
  layoutTitle: "HTML5 & Core CSS Fundamentals",
  layoutSubtitle: "Semantic HTML, Box Model, CSS Specificity, Positioning, Flexbox, CSS Grid & Responsive Design",
  accent: "rose",
  defaultSectionId: "html-core",
  sections: [
    {
      id: "html-core",
      title: "1. Semantic HTML5 & Box Model",
      icon: "🧱",
      heroTitle: "🧱 Semantic HTML5, Box Model & Specificity",
      heroSubtitle: "Accessible document structure, box-sizing, cascade rules, and CSS positioning",
      heroGradient: "from-rose-600 via-pink-700 to-red-800",
      concepts: [
        {
          id: "hc1",
          number: 1,
          title: "Semantic HTML5 & Accessibility",
          priority: "🔥 High Priority",
          theory: {
            what: "Semantic HTML uses meaningful tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) that describe the role of content rather than generic `<div>` and `<span>` containers.",
            why: "Improves screen-reader accessibility (a11y), SEO rankings, and code readability.",
            how: "Use `<button>` for actions, `<a href>` for navigation, `<label for>` with inputs, and `alt` attributes on images.",
            keyPoints: [
              "One `<main>` landmark per page; heading hierarchy `<h1>` -> `<h2>` -> `<h3>` without skipping levels",
              "Never use `<div onClick>` when `<button>` works—`<button>` gives free keyboard `Enter`/`Space` & focus support",
              "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">` is essential for mobile responsiveness",
            ],
            interviewQuestions: [
              {
                question: "Why is Semantic HTML important and why prefer <button> over <div onClick>?",
                answer: "Semantic tags convey meaning to browsers, search engines, and screen readers. Using `<button>` instead of `<div onClick>` provides built-in keyboard accessibility (Tab focus, Enter/Space activation) and ARIA role semantics automatically.",
              },
            ],
          },
        },
        {
          id: "hc2",
          number: 2,
          title: "CSS Box Model & box-sizing",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Every HTML element is rendered as a rectangular box consisting of four layers from inside out: Content -> Padding -> Border -> Margin.",
            why: "Understanding `content-box` vs `border-box` prevents unexpected layout overflow when adding padding or borders.",
            how: "Apply `box-sizing: border-box` globally so `width` and `height` include content, padding, and border.",
            keyPoints: [
              "`content-box` (default): `width` applies ONLY to content; padding + border add to total size",
              "`border-box`: `width` includes content + padding + border (standard in Tailwind & modern CSS resets)",
              "Vertical margins between adjacent block siblings collapse into the larger margin (Margin Collapsing)",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between content-box and border-box?",
                answer: "In `content-box` (default), `width` sets only the content area, so padding and border increase the element's total rendered width. In `border-box`, `width` includes content, padding, and border, making layouts predictable.",
              },
            ],
          },
        },
        {
          id: "hc3",
          number: 3,
          title: "CSS Specificity & Positioning",
          priority: "🔥 High Priority",
          theory: {
            what: "Specificity determines which CSS rule wins when multiple rules target the same element. CSS `position` controls how an element is placed in the document flow.",
            why: "Explains why styles don't apply as expected and how sticky headers, modals, and tooltips are positioned.",
            how: "Specificity order: Inline styles (1000) > ID `#id` (100) > Class/Attribute/Pseudo-class `.cls` (10) > Element/Pseudo-element `div` (1).",
            keyPoints: [
              "`static` (default): Normal document flow; `top`/`left` have no effect",
              "`relative`: Stays in flow, offset relative to itself; creates positioning context for `absolute` children",
              "`absolute`: Removed from normal flow; positioned relative to nearest non-static ancestor",
              "`fixed`: Removed from flow; positioned relative to the browser viewport (stays on scroll)",
              "`sticky`: Switches between `relative` and `fixed` based on scroll threshold",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between position: relative, absolute, fixed, and sticky?",
                answer: "`relative` offsets from its normal position while keeping its space in flow. `absolute` leaves normal flow and positions relative to the nearest positioned ancestor. `fixed` positions relative to the viewport. `sticky` scrolls normally until a threshold (`top: 0`), then sticks like `fixed`.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "css-layout",
      title: "2. Flexbox, Grid & Responsive",
      icon: "📐",
      heroTitle: "📐 Flexbox, CSS Grid & Responsive Design",
      heroSubtitle: "1D vs 2D layouts, centering patterns, media queries, and fluid units",
      heroGradient: "from-purple-600 via-indigo-700 to-blue-800",
      concepts: [
        {
          id: "hc4",
          number: 4,
          title: "Flexbox vs CSS Grid",
          priority: "🔥 Very High Priority",
          theory: {
            what: "Flexbox is a 1-dimensional layout system (either a row OR a column). CSS Grid is a 2-dimensional layout system (rows AND columns simultaneously).",
            why: "Choosing the right layout system eliminates brittle floats, negative margins, and nested wrapper divs.",
            how: "Use Flexbox for navbars, button groups, and card internals; use CSS Grid for page layouts, dashboards, and responsive card grids.",
            keyPoints: [
              "Flexbox axes: `justify-content` aligns along Main Axis; `align-items` aligns along Cross Axis",
              "Centering anything: `display: flex; justify-content: center; align-items: center;` or `display: grid; place-items: center;`",
              "Responsive auto-grid without media queries: `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`",
            ],
            interviewQuestions: [
              {
                question: "When do you choose Flexbox over CSS Grid?",
                answer: "Use Flexbox for 1-dimensional layouts (aligning items in a single row or column like a navbar or toolbar). Use CSS Grid for 2-dimensional layouts where you control both rows and columns together, such as page shells or multi-column card grids.",
              },
            ],
          },
        },
        {
          id: "hc5",
          number: 5,
          title: "Responsive Design, Units & Media Queries",
          priority: "🔥 High Priority",
          theory: {
            what: "Responsive Web Design adapts layouts seamlessly across mobile, tablet, and desktop viewports using fluid units, flexible grids, and CSS media queries.",
            why: "Mobile traffic accounts for over half of web usage; mobile-first CSS keeps styles lean and maintainable.",
            how: "Write base styles for mobile first, then layer `@media (min-width: 768px)` breakpoints; use relative units (`rem`, `%`, `vw/vh`, `dvh`).",
            keyPoints: [
              "`px`: Absolute pixel; `rem`: Relative to root `<html>` font-size (default 16px, respects user zoom); `em`: Relative to parent font-size",
              "`dvh` (dynamic viewport height): Avoids mobile browser address-bar jump issues compared to `100vh`",
              "Mobile-first uses `min-width` media queries; desktop-first uses `max-width`",
            ],
            interviewQuestions: [
              {
                question: "What is the difference between px, em, and rem in CSS?",
                answer: "`px` is a fixed pixel unit. `em` is relative to the font-size of its parent/current element (can compound in nested elements). `rem` is relative to the root `<html>` font-size, making spacing and typography consistent and accessible.",
              },
            ],
          },
        },
      ],
    },
  ],
};
