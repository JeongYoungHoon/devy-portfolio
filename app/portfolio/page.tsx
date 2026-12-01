import ProfileHeader from "@/components/shared/ProfileHeader";
import PortfolioIntro from "@/components/sections/portfolio/PortfolioIntro";
import PortfolioCases from "@/components/sections/portfolio/PortfolioCases";
import PortfolioAi from "@/components/sections/portfolio/PortfolioAi";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import UpdatedAt from "@/components/shared/UpdatedAt";
import { PORTFOLIO_TRAITS, PORTFOLIO_UPDATED_AT } from "@/data/resume";

export default function PortfolioPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-24 print:pb-0 print:pt-0">
      <div className="space-y-12">
        <ProfileHeader counterpart="resume" subtitle="Android 시니어 개발자 포트폴리오" traits={PORTFOLIO_TRAITS} />
        <PortfolioIntro id="about" />
        <PortfolioCases id="cases" />
        <PortfolioAi id="ai" />
        <ExperienceSection id="experience" />
        <ProjectsSection id="projects" />
        <UpdatedAt date={PORTFOLIO_UPDATED_AT} />
      </div>
    </main>
  );
}
