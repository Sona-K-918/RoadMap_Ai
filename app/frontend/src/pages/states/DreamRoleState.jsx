"import { useEffect, useMemo, useState } from \"react\";
import { motion } from \"framer-motion\";
import { Search, ArrowRight, ArrowLeft, Target, Loader2, CheckCircle2 } from \"lucide-react\";
import { Input } from \"@/components/ui/input\";
import { Button } from \"@/components/ui/button\";
import { fetchRoles } from \"@/lib/api\";
import { TIDS } from \"@/constants/testIds\";
import { toast } from \"sonner\";

export default function DreamRoleState({
    selectedRoleId,
    setSelectedRoleId,
    onAnalyze,
    analyzing,
    onBack,
}) {
    const [roles, setRoles] = useState([]);
    const [q, setQ] = useState(\"\");
  const [loading, setLoading] = useState(true);

    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const data = await fetchRoles();
                if (alive) setRoles(data);
            } catch (e) {
                toast.error(\"Failed to load roles\");
      } finally {
                if (alive) setLoading(false);
            }
        })();
        return () => {
            alive = false;
        };
    }, []);

    const filtered = useMemo(() => {
        const needle = q.trim().toLowerCase();
        if (!needle) return roles;
        return roles.filter(
            (r) =>
                r.title.toLowerCase().includes(needle) ||
                r.skills.some((s) => s.toLowerCase().includes(needle)),
        );
    }, [q, roles]);

    return (
        <div className=\"pt-4\">
            < div className =\"mb-10 flex flex-col gap-2\">
                < p className =\"text-[11px] uppercase tracking-[0.28em] text-emerald-400\">Step 03</p>
                    < h2 className =\"text-4xl font-light tracking-tighter text-zinc-50 sm:text-5xl\">
          Where do you want to < span className =\"italic text-emerald-400\">go next?</span>
        </h2 >
        <p className=\"mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base\">
          Choose a curated modern role.We & apos;ll benchmark you against its skill
          taxonomy and craft a personalized learning trajectory.
        </p >
      </div >

        <div className=\"mb-8 flex flex-col items-stretch gap-4 md:flex-row md:items-center\">
            < div className =\"relative flex-1\">
                < Search className =\"pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500\" />
                    < Input
    data - testid={ TIDS.dreamSearch }
    value = { q }
    onChange = {(e) => setQ(e.target.value)
}
placeholder =\"Search 18 roles by title or skill (e.g., MLOps, Solidity, System Design)…\"
className =\"h-14 rounded-2xl border-white/10 bg-white/[0.03] pl-11 text-base text-zinc-100 placeholder:text-zinc-600 focus-visible:border-emerald-400/60 focus-visible:ring-0\"
    />
        </div >
    <div className=\"flex items-center gap-3\">
        < Button
variant =\"ghost\"
onClick = { onBack }
className =\"h-14 gap-2 rounded-2xl border border-white/10 px-5 text-sm text-zinc-300 hover:border-white/20 hover:bg-white/[0.03]\"
    >
    <ArrowLeft className=\"h-4 w-4\" /> Back
          </Button >
    <Button
        data-testid={TIDS.analyzeGapBtn}
        disabled={!selectedRoleId || analyzing}
        onClick={onAnalyze}
        className=\"h-14 gap-2 rounded-2xl bg-emerald-500 px-6 text-sm font-medium text-zinc-950 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none\"
            >
        {
            analyzing?(
              <>
            <Loader2 className=\"h-4 w-4 animate-spin\" /> Analyzing…
              </>
            ) : (
    <>
        Analyze Gap <ArrowRight className=\"h-4 w-4\" />
    </>
)}
          </Button >
        </div >
      </div >

{
    loading?(
        <div className =\"grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3\">
        { Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className=\"h-40 animate-pulse rounded-2xl border border-white/10 bg-white/[0.02]\" />
        ))
}
        </div >
      ) : filtered.length === 0 ? (
    <p className=\"rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center text-sm text-zinc-500\">
          No roles match & quot; { q }& quot;. Try a different keyword.
        </p >
      ) : (
    <div className=\"grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3\">
{
    filtered.map((r, i) => {
        const active = selectedRoleId === r.id;
        return (
            <motion.button
                key={r.id}
                data-testid={TIDS.dreamRoleCard(r.id)}
                onClick={() => setSelectedRoleId(r.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(0.02 * i, 0.4), duration: 0.35 }}
                whileHover={{ y: -2 }}
                className={[
                    \"group relative overflow-hidden rounded-2xl border p-6 text-left transition-all\",
                  active
                        ?\"border-emerald-400/60 bg-emerald-500/[0.06] shadow-[0_0_36px_rgba(16,185,129,0.25)]\"
                    : \"border-white/10 bg-white/[0.02] hover:border-emerald-500/30 hover:bg-white/[0.035]\",
                ].join(\" \")}
                    >
                    <div className=\"mb-4 flex items-center justify-between\">
                < div
                    className = {
                        [
                        \"flex h-8 w-8 items-center justify-center rounded-lg border transition-colors\",
                      active
                                ?\"border-emerald-400/70 bg-emerald-500/15 text-emerald-300\"
                            : \"border-white/10 bg-white/[0.02] text-zinc-400 group-hover:border-emerald-500/40 group-hover:text-emerald-300\",
                    ].join(\" \")}
                                >
                                <Target className=\"h-3.5 w-3.5\" />
                  </div >
                                { active && (
                                    <span className=\"flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-emerald-300\">
                            < CheckCircle2 className =\"h-3 w-3\" /> Selected
                    </span >
                  )
                    }
                </div >
                    <h3 className=\"text-base font-medium tracking-tight text-zinc-100\">
                  { r.title }
                </h3 >
                    <p className=\"mt-2 line-clamp-2 text-xs text-zinc-500\">
                  Core: {
                    r.skills.slice(0, 4).join(\" · \")}
                </p >
                        <div className=\"mt-4 flex flex-wrap gap-1.5\">
                  {
                            r.skills.slice(0, 3).map((s) => (
                                <span
                                    key={s}
                                    className=\"rounded-full border border-white/5 bg-white/[0.02] px-2 py-0.5 text-[10px] text-zinc-400\"
                            >
                            { s }
                    </span >
                  ))
                }
                  {
                        r.skills.length > 3 && (
                            <span className=\"text-[10px] text-zinc-600\">
                      +{ r.skills.length - 3 }
                    </span>
                  )}
                </ div>
            </motion.button>
        );
    })
}
        </div >
      )}
    </div >
  );
}
"