"import { motion } from \"framer-motion\";

const STEPS = [
    {
        n: 1, label: \"Upload\" },
  {
            n: 2, label: \"Current Role\" },
  {
                n: 3, label: \"Dream Role\" },
  { n: 4, label: \"Roadmap\" },
];

export default function StepIndicator({ current }) {
    return (
        <div className=\"mx-auto mb-14 mt-10 flex max-w-2xl items-center gap-3 md:gap-5\">
    {
        STEPS.map((s, i) => {
            const active = current === s.n;
            const done = current > s.n;
            return (
                <div key={s.n} className=\"flex flex-1 items-center gap-3 md:gap-5\">
                    < div className =\"flex flex-col items-center gap-2\">
                        < motion.div
            initial = { false}
            animate = {{
                scale: active ? 1.15 : 1,
                    boxShadow: active
                        ?\"0 0 24px rgba(16,185,129,0.55)\"
                    : \"0 0 0 rgba(16,185,129,0)\",
            }
        }
                transition = {{ duration: 0.4 }}
    className = {
        [
        \"flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-medium\",
                  active
                ?\"border-emerald-400 bg-emerald-500/20 text-emerald-200\"
            : done
                ?\"border-emerald-500/40 bg-emerald-500/10 text-emerald-400\"
            : \"border-white/10 bg-white/[0.02] text-zinc-500\",
                ].join(\" \")}
                >
            {
                done?\"✓\" : s.n}
              </motion.div >
                    <span
                        className={[
                            \"text-[10px] uppercase tracking-[0.2em]\",
                  active
                                ?\"text-emerald-300\"
                    : done
                                ?\"text-zinc-300\"
                      : \"text-zinc-600\",
                        ].join(\" \")}
                            >
                            { s.label }
              </span >
            </div >
                            {
                                i<STEPS.length - 1 && (
                                    <div className=\"mt-[-18px] h-px flex-1 bg-gradient-to-r from-white/10 via-white/5 to-white/10 md:mt-[-22px]\">
                                    <motion.div
                  initial={ false}
                  animate={{ scaleX: done ? 1 : 0 }}
                        style={{ originX: 0 }}
                        transition={{
                            duration: 0.5, ease: \"easeOut\" }}
                  className =\"h-full bg-gradient-to-r from-emerald-500/80 to-emerald-400/20\"
                />
              </div>
            )
    }
          </div >
        );
})}
    </div >
  );
}
"