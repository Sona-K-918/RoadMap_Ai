"import { motion } from \"framer-motion\";
import { Brain } from \"lucide-react\";
import { TIDS } from \"@/constants/testIds\";

const LINES = [
\"Extracting technical & soft skills\",
\"Evaluating current market fit\",
\"Matching against 18 modern career tracks\",
];

export default function LoadingState() {
    return (
        <div
            data-testid={TIDS.loading}
            className=\"mx-auto flex max-w-3xl flex-col items-center pt-6 text-center\"
                >
                <div className=\"relative\">
                    < div className =\"absolute inset-0 -z-10 animate-pulse rounded-full bg-emerald-500/30 blur-3xl\" />
                        < motion.div
    animate = {{ rotate: 360 }
}
transition = {{
    duration: 4, repeat: Infinity, ease: \"linear\" }}
    className =\"flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.08]\"
        >
        <Brain className=\"h-8 w-8 text-emerald-300\" />
        </motion.div >
      </div >

        <h2 className=\"mt-10 text-3xl font-light tracking-tighter text-zinc-100 sm:text-4xl\">
        Parsing skills and evaluating
        < br />
        <span className=\"italic text-emerald-400\">
          current market fit
        </span >
        <span className=\"ml-1 inline-block animate-pulse\">…</span>
      </h2 >

        <div className=\"mt-10 grid w-full gap-3\">
    {
        LINES.map((line, i) => (
            <motion.div
                key={line}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.6, duration: 0.5 }}
                className=\"flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left\"
        >
        <span className=\"h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]\" />
        < span className =\"flex-1 text-sm text-zinc-300\">{line}</span>
        < div className =\"h-2 flex-[0.6] overflow-hidden rounded-full bg-white/5\">
        < div className =\"shimmer h-full w-2/3 rounded-full\" />
            </div >
          </motion.div >
        ))
    }
      </div >

        <div className=\"mt-10 grid w-full grid-cols-1 gap-3 md:grid-cols-3\">
    {
        [0, 1, 2].map((k) => (
            <div key={k} className=\"h-28 rounded-2xl border border-white/10 bg-white/[0.02] p-4\">
        < div className =\"shimmer mb-3 h-3 w-1/2 rounded-full\" />
        < div className =\"shimmer mb-2 h-2 w-full rounded-full\" />
        < div className =\"shimmer mb-2 h-2 w-4/5 rounded-full\" />
        < div className =\"shimmer h-2 w-3/5 rounded-full\" />
          </div >
        ))
    }
      </div >
    </div >
  );
}
"