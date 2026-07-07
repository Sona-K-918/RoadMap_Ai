"import { motion } from \"framer-motion\";
import { ArrowRight, Code2, Users, Target } from \"lucide-react\";
import { Button } from \"@/components/ui/button\";
import { TIDS } from \"@/constants/testIds\";

function RadialMatch({ pct, size = 92 }) {
    const radius = (size - 12) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return (
        <div className=\"relative\" style={{ width: size, height: size }}>
            < svg width = { size } height = { size } className =\"-rotate-90\">
                < circle
    cx = { size / 2
}
cy = { size / 2}
r = { radius }
stroke =\"rgba(255,255,255,0.06)\"
strokeWidth =\"6\"
fill =\"none\"
    />
    <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke=\"url(#gradEmerald)\"
strokeWidth =\"6\"
fill =\"none\"
strokeLinecap =\"round\"
initial = {{ strokeDashoffset: circumference }}
animate = {{ strokeDashoffset: offset }}
transition = {{
    duration: 1.2, ease: \"easeOut\" }}
    style = {{ strokeDasharray: circumference }
}
        />
    < defs >
    <linearGradient id=\"gradEmerald\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">
        < stop offset =\"0%\" stopColor=\"#34d399\" />
            < stop offset =\"100%\" stopColor=\"#059669\" />
          </linearGradient >
        </defs >
      </svg >
    <div className=\"absolute inset-0 flex flex-col items-center justify-center\">
        < span className =\"font-mono text-lg font-medium text-emerald-300\">
{ pct }%
        </span >
    <span className=\"text-[9px] uppercase tracking-[0.22em] text-zinc-500\">
match
        </span >
      </div >
    </div >
  );
}

function SkillTag({ label, i }) {
    return (
        <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.02 * i, duration: 0.35 }}
            className=\"inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur transition-colors hover:border-emerald-500/40 hover:text-emerald-200\"
                >
                { label }
    </motion.span >
  );
}

export default function CurrentRoleState({ parsed, onContinue }) {
    const { technical_skills = [], soft_skills = [], matched_roles = [], experience_summary = \"\" } = parsed || {};

  return (
        <div className=\"pt-4\">
            < div className =\"mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end\">
                < div >
                <p className=\"text-[11px] uppercase tracking-[0.28em] text-emerald-400\">Step 02</p>
                    < h2 className =\"mt-3 text-4xl font-light tracking-tighter text-zinc-50 sm:text-5xl\">
            Where you stand < span className =\"italic text-emerald-400\">today</span>.
          </h2 >
        { experience_summary && (
            <p className=\"mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base\">
    { experience_summary }
            </p >
          )
}
        </div >
    <Button
        data-testid={TIDS.continueToDream}
        onClick={onContinue}
        className=\"gap-2 rounded-full bg-emerald-500 px-6 py-5 text-sm font-medium text-zinc-950 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400\"
            >
            Choose Dream Role < ArrowRight className =\"h-4 w-4\" />
        </Button >
      </div >

    <div className=\"grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]\">
{/* Skills */ }
<div
    data-testid={TIDS.currentSkills}
    className=\"rounded-3xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-2xl md:p-9\"
        >
        <div className=\"mb-6 flex items-center justify-between\">
            < div className =\"flex items-center gap-3\">
                < div className =\"flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10\">
                    < Code2 className =\"h-4 w-4 text-emerald-300\" />
              </div >
              <div>
                <h3 className=\"text-lg font-medium tracking-tight text-zinc-100\">
                  Current Skills
                </h3>
                <p className=\"text-xs uppercase tracking-[0.22em] text-zinc-500\">
                  extracted from your resume
                </p >
              </div >
            </div >
    <span className=\"rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-zinc-400\">
{ technical_skills.length + soft_skills.length } total
            </span >
          </div >

    <div className=\"mb-7\">
        < p className =\"mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-zinc-500\">
            < Code2 className =\"h-3 w-3\" /> Technical · {technical_skills.length}
            </p >
    <div className=\"flex flex-wrap gap-2\">
{
    technical_skills.length ? (
        technical_skills.map((s, i) => <SkillTag key={s + i} label={s} i={i} />)
    ) : (
    <p className=\"text-sm text-zinc-500\">No technical skills detected.</p>
              )
}
            </div >
          </div >

          <div>
            <p className=\"mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-zinc-500\">
              <Users className=\"h-3 w-3\" /> Soft · {soft_skills.length}
            </p>
            <div className=\"flex flex-wrap gap-2\">
{
    soft_skills.length ? (
        soft_skills.map((s, i) => <SkillTag key={s + i} label={s} i={i} />)
    ) : (
    <p className=\"text-sm text-zinc-500\">No soft skills detected.</p>
              )
}
            </div >
          </div >
        </div >

    {/* Matched Roles */ }
    < div
data - testid={ TIDS.currentRoles }
className =\"flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-2xl md:p-9\"
    >
    <div className=\"mb-6 flex items-center gap-3\">
        < div className =\"flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10\">
            < Target className =\"h-4 w-4 text-emerald-300\" />
            </div >
            <div>
              <h3 className=\"text-lg font-medium tracking-tight text-zinc-100\">
                Current Matched Roles
              </h3>
              <p className=\"text-xs uppercase tracking-[0.22em] text-zinc-500\">
                top 3 data - matched tracks
              </p >
            </div >
          </div >

    <div className=\"flex flex-col gap-4\">
{
    matched_roles.map((r, i) => (
        <motion.div
            key={r.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.4 }}
            className=\"flex items-center gap-5 rounded-2xl border border-white/5 bg-white/[0.015] p-4\"
    >
                <RadialMatch pct={r.match_percentage} />
                <div className=\"flex-1\">
    < p className =\"text-base font-medium tracking-tight text-zinc-100\">
                    { r.title }
                  </p >
        <p className=\"mt-1 text-xs text-zinc-500\">
                    { r.matched_count } of { r.total_skills } core skills present
                  </p >
        <div className=\"mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5\">
    < motion.div
                      initial = {{ width: 0 }}
animate = {{ width: `${r.match_percentage}%` }}
transition = {{
    duration: 1, ease: \"easeOut\" }}
    className =\"h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300\"
        />
                  </div >
                </div >
              </motion.div >
            ))
}
          </div >
        </div >
      </div >
    </div >
  );
}
"