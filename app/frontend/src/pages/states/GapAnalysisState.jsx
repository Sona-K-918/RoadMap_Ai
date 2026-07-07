"import { motion } from \"framer-motion\";
import {
    Milestone,
    RotateCcw,
    BookOpen,
    Sparkles,
    Zap,
    ChevronRight,
    Target,
    Rocket,
} from \"lucide-react\";
import { Button } from \"@/components/ui/button\";
import { TIDS } from \"@/constants/testIds\";

const PRIORITY_COLOR = {
    high: \"border-emerald-400/60 text-emerald-300 bg-emerald-500/10\",
  medium: \"border-amber-400/50 text-amber-200 bg-amber-500/10\",
  low: \"border-zinc-400/40 text-zinc-300 bg-white/[0.03]\",
};

function ReadinessRing({ pct }) {
    const size = 120;
    const radius = 52;
    const c = 2 * Math.PI * radius;
    const off = c * (1 - pct / 100);
    return (
        <div className=\"relative\" style={{ width: size, height: size }}>
            < svg width = { size } height = { size } className =\"-rotate-90\">
                < circle cx = { size / 2
} cy = { size / 2} r = { radius } stroke =\"rgba(255,255,255,0.06)\" strokeWidth=\"8\" fill=\"none\" />
    < motion.circle
cx = { size / 2}
cy = { size / 2}
r = { radius }
stroke =\"url(#readyGrad)\"
strokeWidth =\"8\"
fill =\"none\"
strokeLinecap =\"round\"
initial = {{ strokeDashoffset: c }}
animate = {{ strokeDashoffset: off }}
transition = {{ duration: 1.2 }}
style = {{ strokeDasharray: c }}
        />
    < defs >
    <linearGradient id=\"readyGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">
        < stop offset =\"0%\" stopColor=\"#34d399\" />
            < stop offset =\"100%\" stopColor=\"#059669\" />
          </linearGradient >
        </defs >
      </svg >
    <div className=\"absolute inset-0 flex flex-col items-center justify-center\">
        < span className =\"font-mono text-2xl font-medium text-emerald-300\">{pct}%</span>
            < span className =\"text-[10px] uppercase tracking-[0.22em] text-zinc-500\">ready</span>
      </div >
    </div >
  );
}

export default function GapAnalysisState({ gap, onRestart, onEditDream }) {
    const { dream_role, missing_skills = [], matching_skills = [], roadmap = [], overall_readiness = 0 } = gap;

    return (
        <div className=\"pt-4\">
    {/* Header */ }
    <div className=\"mb-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-2xl md:flex-row md:items-center md:p-9\">
        < div className =\"flex-1\">
            < p className =\"text-[11px] uppercase tracking-[0.28em] text-emerald-400\">Step 04</p>
                < h2 className =\"mt-3 text-4xl font-light tracking-tighter text-zinc-50 sm:text-5xl\">
            Path to < span className =\"italic text-emerald-400\">{dream_role}</span>
          </h2 >
        <p className=\"mt-3 max-w-2xl text-sm text-zinc-400 md:text-base\">
    { matching_skills.length } skills already aligned. { missing_skills.length } {
    \" \"}
            skills to acquire.Personalized roadmap generated below.
          </p >
            <div className=\"mt-6 flex flex-wrap items-center gap-3\">
                < Button
        variant =\"ghost\"
        onClick = { onEditDream }
        className =\"gap-2 rounded-full border border-white/10 px-5 py-4 text-xs uppercase tracking-[0.2em] text-zinc-300 hover:border-emerald-500/40 hover:bg-white/[0.03]\"
            >
            <Target className=\"h-3.5 w-3.5\" /> Change role
            </Button >
            <Button
                onClick={onRestart}
                className=\"gap-2 rounded-full bg-emerald-500 px-5 py-4 text-xs uppercase tracking-[0.2em] text-zinc-950 hover:bg-emerald-400\"
                    >
                    <RotateCcw className=\"h-3.5 w-3.5\" /> Analyze another resume
            </Button >
          </div >
        </div >
            <ReadinessRing pct={Math.max(0, Math.min(100, overall_readiness))} />
      </div >

            {/* Missing Skills */ }
            < div
        data - testid={ TIDS.missingSkills }
        className =\"mb-10 rounded-3xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-2xl md:p-9\"
            >
            <div className=\"mb-6 flex items-center gap-3\">
                < div className =\"flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10\">
                    < Sparkles className =\"h-4 w-4 text-emerald-300\" />
          </div >
          <div>
            <h3 className=\"text-lg font-medium tracking-tight text-zinc-100\">
              The Missing Pieces
            </h3>
            <p className=\"text-xs uppercase tracking-[0.22em] text-zinc-500\">
              Set difference · Dream Role − Current Skills
            </p >
          </div >
        </div >

        {
            missing_skills.length === 0 ? (
                <div className=\"rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.06] p-6 text-emerald-200\">
            You already have every core skill for this role.Time to level up depth.
          </div>
        ) : (
            <div className=\"flex flex-wrap gap-2.5\">
        {
            missing_skills.map((s, i) => (
                <motion.span
                    key={s + i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                    className=\"rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-4 py-2 text-sm font-medium text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.15)]\"
            >
            { s }
              </motion.span >
            ))
        }
          </div >
        )
    }

    {
        matching_skills.length > 0 && (
            <div className=\"mt-6 border-t border-white/5 pt-6\">
                < p className =\"mb-3 text-[11px] uppercase tracking-[0.24em] text-zinc-500\">
              Already aligned · { matching_skills.length }
            </p >
            <div className=\"flex flex-wrap gap-2\">
        {
            matching_skills.map((s, i) => (
                <span
                    key={s + i}
                    className=\"rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300\"
            >
            { s }
                </span >
              ))
        }
            </div >
          </div >
        )
    }
      </div >

        {/* Roadmap */ }
        < div
    data - testid={ TIDS.roadmap }
    className =\"rounded-3xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-2xl md:p-9\"
        >
        <div className=\"mb-8 flex items-center gap-3\">
            < div className =\"flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10\">
                < Milestone className =\"h-4 w-4 text-emerald-300\" />
          </div >
          <div>
            <h3 className=\"text-lg font-medium tracking-tight text-zinc-100\">
              Actionable Roadmap
            </h3>
            <p className=\"text-xs uppercase tracking-[0.22em] text-zinc-500\">
              Ordered by impact · Real resources · Portfolio ideas
            </p >
          </div >
        </div >

        {
            roadmap.length === 0 ? (
                <p className=\"text-zinc-400\">No roadmap steps needed. You&apos;re ready.</p>
        ) : (
                    <ol className=\"relative border-l-2 border-white/10 pl-8\">
            {
                        roadmap.map((step, i) => (
                            <motion.li
                                key={step.skill + i}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 * i, duration: 0.45 }}
                                className=\"mb-8 last:mb-0\"
                        >
                        <span className=\"absolute -left-[9px] mt-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-400 bg-zinc-950\">
                        < span className =\"h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)]\" />
                </span >

                            <div className=\"rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6\">
                        < div className =\"mb-3 flex flex-wrap items-center justify-between gap-3\">
                        < div className =\"flex items-center gap-3\">
                        < span className =\"font-mono text-xs text-zinc-600\">
                        #{ String(i + 1).padStart(2, \"0\")}
                      </span >
                            <h4 className=\"text-lg font-medium tracking-tight text-zinc-100\">
                        { step.skill }
                      </h4 >
                    </div >
                            <div className=\"flex items-center gap-2\">
                        < span
                        className = {
                                [
                                \"rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em]\",
                          PRIORITY_COLOR[step.priority] || PRIORITY_COLOR.medium,
                        ].join(\" \")}
                                    >
                                    { step.priority }
                      </span >
                                    <span className=\"rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-zinc-400\">
                        ~{ step.estimated_weeks } wks
                      </span >
                    </div >
                  </div >

                                    <div className=\"grid grid-cols-1 gap-4 md:grid-cols-[1.4fr_1fr]\">
                                    < div >
                                <p className=\"mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-500\">
                                < BookOpen className =\"h-3 w-3\" /> Resources
                      </p >
                                    <ul className=\"space-y-1.5\">
                        {(step.resources || []).map((r, ri) => (
                                        <li
                                            key={ri}
                                            className=\"flex items-start gap-2 text-sm text-zinc-300\"
                                    >
                                    <ChevronRight className=\"mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald-400\" />
                                    < span > { r }</span >
                          </li >
                        ))
                            }
                      </ul >
                    </div >
                            <div className=\"rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-4\">
                        < p className =\"mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-emerald-400\">
                        < Rocket className =\"h-3 w-3\" /> Portfolio Project
                      </p >
                            <p className=\"text-sm leading-relaxed text-zinc-200\">
                        { step.project_idea }
                      </p >
                    </div >
                  </div >
                </div >
              </motion.li >
            ))
}
          </ol >
        )}
      </div >

    <div className=\"mt-10 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.28em] text-zinc-600\">
        < Zap className =\"h-3 w-3 text-emerald-500\" /> Generated by Claude Sonnet 4.5 · Trajectory OS
      </div >
    </div >
  );
}
"