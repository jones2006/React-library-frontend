import {
  TbLayout,
  TbAdjustments,
  TbCode,
  TbLogin2,
  TbDownload,
  TbCopy,
  TbSettings,
  TbBrandNpm,
  TbPlayerPlay,
} from "react-icons/tb";
import { HiSparkles } from "react-icons/hi2";

export const features = [
  {
    icon: TbLayout,
    title: "Prebuilt UI Components",
    text: "Install VirtualUI and use ready-made, production-grade components instantly.",
  },
  {
    icon: HiSparkles,
    title: "AI Component Generator",
    text: "Describe your UI in plain English and generate React components in seconds.",
  },
  {
    icon: TbAdjustments,
    title: "Customizable Props",
    text: "Modify component props and preview changes in real-time without rebuilding.",
  },
  {
    icon: TbCode,
    title: "Clean JSX Code",
    text: "Copy production-ready JSX directly into your project — zero boilerplate.",
  },
  {
    icon: TbBrandNpm,
    title: "NPM Library",
    text: "Import VirtualUI components with a simple npm install command.",
  },
  {
    icon: TbPlayerPlay,
    title: "Live Preview",
    text: "Instantly preview AI-generated components before exporting your code.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Install Library",
    text: "npm install virtual-ui-lib to access all prebuilt UI components.",
  },
  {
    n: "02",
    title: "Use Components",
    text: "Import and customize with props for any design requirement.",
  },
  {
    n: "03",
    title: "Generate with AI",
    text: "Describe your UI and let AI build the component for you.",
  },
  {
    n: "04",
    title: "Copy & Use",
    text: "Paste the clean JSX code straight into your project.",
  },
];

export const plans = [
  {
    name: "Free",
    amount: null,
    aiCredits: 150,
    tag: "Current Plan",
    description: "Get started with AI-powered component generation.",
    features: [
      "150 AI Credits included",
      "Save components",
      "Preview & export code",
      "Community support",
    ],
    cta: "Active",
    disabled: true,
    highlight: false,
  },
  {
    name: "Pro",
    amount: 99,
    aiCredits: 200,
    tag: "Most Popular",
    description: "More credits to build faster with no interruptions.",
    features: [
      "200 AI Credits added",
      "Save components",
      "Preview & export code",
      "Priority support",
    ],
    cta: "Buy for ₹99",
    disabled: false,
    highlight: true,
  },
];

export const Authsteps = [
  {
    icon: TbLogin2,
    title: "Login with Google",
    desc: "Securely sign in to your Virtual UI account.",
  },
  {
    icon: TbSettings,
    title: "Connect AI Provider",
    desc: "Choose OpenAI, Gemini, OpenRouter or Claude.",
  },
  {
    icon: HiSparkles,
    title: "Add Your API Key",
    desc: "Use your own API key to power AI generation.",
  },
  {
    icon: TbCode,
    title: "Generate Components",
    desc: "Create production-ready React components with AI.",
  },
  {
    icon: TbCopy,
    title: "Copy or Save",
    desc: "Export generated JSX directly into your project.",
  },
];
