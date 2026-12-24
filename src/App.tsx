import MosaicPromptTemplate from "@/components/ui/mosaic-prompt-template"
const STUDIO = "https://shouryepratapsing.github.io/KRISHN-STUDIO/"
const open = () => window.open(STUDIO, "_blank", "noopener")
export default function App() {
  return <MosaicPromptTemplate
    brand="KRISHN STUDIO"
    accent="ice"
    headline={["Talk. Build.", "Launch."]}
    prompts={[
      "Build a premium website for my tea shop...",
      "Build a snake game that runs on mobile...",
      "Build a portfolio for a wedding photographer...",
      "Make a 15-second ad for my product...",
    ]}
    platforms={[
      { label: "Website", icon: "window" },
      { label: "App", icon: "phone" },
      { label: "Game", icon: "game" },
      { label: "Video / Ads", icon: "eye" },
    ]}
    models={["Auto"]}
    featuresTitle="One chat. Everything."
    featuresLede="Say it your way. Websites, apps, games, videos and ads — all in one place."
    features={[
      { icon: "chat", title: "Talk, then build", body: "Describe it like you talk. KRISHN STUDIO understands your words and builds it." },
      { icon: "window", title: "Websites that look ready", body: "Ready-made premium designs from our library, rebranded with your name, photos and prices." },
      { icon: "game", title: "Apps and games", body: "2D or 3D by credits, even on Free. Only 3D models are Pro." },
      { icon: "eye", title: "Video and ads", body: "Paper-cut cartoon ads and videos, 15-20 seconds, made from one line." },
      { icon: "bolt", title: "Credits, no surprises", body: "Free 30 credits every day. Credits finish, progress stops — nothing burns silently." },
      { icon: "rocket", title: "Connect your tools", body: "Connect GitHub and your tools. Publishing is coming soon." },
    ]}
    pricingTitle="Simple plans"
    pricingLede="Start free with 30 credits a day. Upgrade when you are ready to ship more."
    currency="₹"
    yearlyDiscount={0.2}
    plans={[
      { name: "Free", price: 0, blurb: "For your first idea.", features: ["30 credits every day", "Website, app, game, video, ads", "Chat-to-build in plain words"], cta: "Start free" },
      { name: "Pro", price: 499, blurb: "For makers shipping every week.", features: ["1,000 credits a month", "3D models included", "Everything in Free"], cta: "Upgrade to Pro", featured: true, badge: "Most popular" },
      { name: "Business", price: 1499, blurb: "For serious builders.", features: ["5,000 credits a month", "Everything in Pro", "Highest credit limit"], cta: "Upgrade to Business" },
    ]}
    footerNote="Talk. Build. Launch."
    onSubmit={open}
    onGetStarted={open}
    onPlanSelect={open}
  />
}
