// Dashboard content. To add an app/page, add an entry to a section's `apps`.
// To add a new section, add a new object to SECTIONS.
const SECTIONS = [
  {
    id: "work",
    title: "Work",
    icon: "💼",
    description: "Client sites and front-end builds",
    apps: [
      {
        name: "J&L Construction",
        icon: "🏗️",
        href: "./pages/construction/index.html",
        description: "Full marketing site for J&L Construction",
      },
      {
        name: "Apply Form",
        icon: "📄",
        href: "./pages/form/index.html",
        description: "Job application form with file uploads",
      },
      {
        name: "Hero Image Slider",
        icon: "🖼️",
        href: "./pages/image_slider/index.html",
        description: "Responsive hero section slider",
      },
      {
        name: "Projects Card",
        icon: "🃏",
        href: "./pages/projects_card/index.html",
        description: "Project showcase card component",
      },
      {
        name: "Loading Images",
        icon: "⏲️",
        href: "./pages/images/index.html",
        description: "Image loading and WebP experiments",
      },
      {
        name: "Testimonials Grid",
        icon: "🔲",
        href: "./pages/grid/index.html",
        description: "CSS grid testimonials layout",
      },
    ],
  },
  {
    id: "personal",
    title: "Personal",
    icon: "🏠",
    description: "Tools for everyday life",
    apps: [
      {
        name: "Budget Tracker",
        icon: "💰",
        href: "https://ome-yei.github.io/budget-tracker/",
        description: "Personal monthly budget tracker",
      },
    ],
  },
];
