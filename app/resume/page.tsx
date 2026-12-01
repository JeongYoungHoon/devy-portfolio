import ProfileHeader from "@/components/shared/ProfileHeader";
import Overview from "@/components/shared/Overview";
import ResumeIntro from "@/components/sections/resume/ResumeIntro";
import ResumeSkills from "@/components/sections/resume/ResumeSkills";
import ResumeCareer from "@/components/sections/resume/ResumeCareer";
import ResumePersonal from "@/components/sections/resume/ResumePersonal";
import ResumeOther from "@/components/sections/resume/ResumeOther";
import LabeledList from "@/components/sections/resume/LabeledList";
import UpdatedAt from "@/components/shared/UpdatedAt";
import { RESUME_AI_USAGE, RESUME_HIGHLIGHTS, RESUME_TIMELINE, RESUME_WORK_STYLE } from "@/data/overview";
import { RESUME_UPDATED_AT } from "@/data/resume";

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-24 print:pb-0 print:pt-0">
      <div className="space-y-10 print:space-y-7">
        <ProfileHeader counterpart="portfolio" subtitle="Android 시니어 개발자 이력서" />
        <ResumeIntro />
        <Overview title="경력 한눈에" timeline={RESUME_TIMELINE} highlights={RESUME_HIGHLIGHTS} />
        <ResumeSkills />
        <LabeledList title={RESUME_AI_USAGE.title} lines={RESUME_AI_USAGE.lines} />
        <LabeledList title={RESUME_WORK_STYLE.title} lines={RESUME_WORK_STYLE.lines} />
        <ResumeCareer />
        <ResumePersonal />
        <ResumeOther />
        <UpdatedAt date={RESUME_UPDATED_AT} />
      </div>
    </main>
  );
}
