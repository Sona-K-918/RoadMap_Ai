"import { Compass, RotateCcw } from \"lucide-react\";
import { Button } from \"@/components/ui/button\";
import { TIDS } from \"@/constants/testIds\";

export default function Header({ onRestart, showRestart }) {
    return (
        <header className=\"relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 pt-8 md:px-10\">
            < div className =\"flex items-center gap-3\">
                < div className =\"flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_25px_rgba(16,185,129,0.25)]\">
                    < Compass className =\"h-4 w-4 text-emerald-400\" />
        </div >
        <div className=\"flex flex-col leading-tight\">
            < span className =\"text-sm font-medium tracking-tight\">Trajectory</span>
                < span className =\"text-[11px] uppercase tracking-[0.18em] text-zinc-500\">
            Career Pathing OS
          </span >
        </div >
      </div >

        <div className=\"flex items-center gap-4\">
            < span className =\"hidden text-xs uppercase tracking-[0.24em] text-zinc-500 md:inline\">
          v1.0 · Private Beta
        </span >
        { showRestart && (
            <Button
                data-testid={TIDS.restartBtn}
                variant=\"ghost\"
    size =\"sm\"
    onClick = { onRestart }
    className =\"gap-2 rounded-full border border-white/10 text-zinc-300 hover:border-emerald-500/40 hover:bg-white/[0.03] hover:text-emerald-300\"
        >
        <RotateCcw className=\"h-3.5 w-3.5\" />
    Restart
          </Button >
        )
}
      </div >
    </header >
  );
}
"