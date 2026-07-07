"import { useRef, useState } from \"react\";
import { motion } from \"framer-motion\";
import { UploadCloud, FileText, Sparkles, ArrowRight } from \"lucide-react\";
import { Button } from \"@/components/ui/button\";
import { TIDS } from \"@/constants/testIds\";

export default function UploadState({ onFile }) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [hoverFile, setHoverFile] = useState(null);

    const onDrop = (e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) onFile(file);
    };

    const onSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) onFile(file);
    };

    return (
        <div className=\"grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr]\">
    {/* Left: hero copy */ }
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className=\"inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-emerald-300\"
        >
          <Sparkles className=\"h-3 w-3\" /> AI Career Intelligence
        </motion.div>

        <motion.h1
          data-testid={TIDS.hero}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className=\"mt-6 text-5xl font-light leading-[1.02] tracking-tighter text-zinc-50 sm:text-6xl lg:text-7xl\"
        >
        Map Your
            < br />
            <span className=\"italic text-emerald-400\">Career Trajectory.</span>
        </motion.h1 >

        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className=\"mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg\"
                >
                Drop in your resume.We & apos;ll extract your skills, match you to
          modern tech tracks, and generate a hyper - personalized roadmap to your
          dream role.
        </motion.p >

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className=\"mt-10 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.22em] text-zinc-500\"
                >
                <span className=\"flex items-center gap-2\">
                    < span className =\"h-1.5 w-1.5 rounded-full bg-emerald-400\" /> PDF &
    DOCX
          </span >
        <span className=\"flex items-center gap-2\">
            < span className =\"h-1.5 w-1.5 rounded-full bg-emerald-400\" /> AI
    parsed in ~15s
          </span >
        <span className=\"flex items-center gap-2\">
            < span className =\"h-1.5 w-1.5 rounded-full bg-emerald-400\" />{\" \"}
    Private & amp; encrypted
          </span >
        </motion.div >
      </div >

        {/* Right: dropzone */ }
        < motion.div
    initial = {{ opacity: 0, scale: 0.96 }
}
animate = {{ opacity: 1, scale: 1 }}
transition = {{ duration: 0.7, delay: 0.25 }}
      >
    <label
        data-testid={TIDS.uploadZone}
        htmlFor=\"resume-file\"
onDragOver = {(e) => {
    e.preventDefault();
    setDragging(true);
}}
onDragLeave = {() => setDragging(false)}
onDrop = { onDrop }
onMouseMove = {(e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHoverFile({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
    });
}}
onMouseLeave = {() => setHoverFile(null)}
className = {
    [
    \"group relative block cursor-pointer overflow-hidden rounded-[28px] border p-10 md:p-14\",
    \"border-white/10 bg-white/[0.02] backdrop-blur-2xl transition-all duration-300\",
            dragging
            ?\"border-emerald-400/70 bg-emerald-500/[0.06] shadow-[0_0_60px_rgba(16,185,129,0.25)]\"
        : \"hover:border-emerald-500/40 hover:bg-white/[0.035]\",
          ].join(\" \")}
          style = {
                hoverFile
                ? {
            backgroundImage: `radial-gradient(400px circle at ${hoverFile.x}% ${hoverFile.y}%, rgba(16,185,129,0.10), transparent 60%)`,
        }
              : {}
          }
    >
    <input
        ref={inputRef}
        id=\"resume-file\"
data - testid={ TIDS.uploadInput }
type =\"file\"
accept =\".pdf,.docx,.txt\"
className =\"sr-only\"
onChange = { onSelect }
    />
    <div className=\"flex flex-col items-center gap-6 text-center\">
        < div className =\"relative\">
            < div className =\"absolute inset-0 -z-10 rounded-full bg-emerald-500/20 blur-2xl\" />
                < div className =\"flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.08] transition-transform duration-500 group-hover:-translate-y-1\">
                    < UploadCloud className =\"h-8 w-8 text-emerald-300\" />
              </div >
            </div >

            <div>
              <p className=\"text-lg font-medium tracking-tight text-zinc-100\">
                Drop your resume
              </p>
              <p className=\"mt-1 text-sm text-zinc-500\">
                or click anywhere in this zone to browse
              </p >
            </div >

    <Button
        type=\"button\"
data - testid={ TIDS.uploadCta }
onClick = {(e) => {
    e.preventDefault();
    inputRef.current?.click();
}}
className =\"mt-2 gap-2 rounded-full bg-emerald-500 px-6 py-5 text-sm font-medium text-zinc-950 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 hover:shadow-[0_0_44px_rgba(16,185,129,0.55)]\"
    >
    <FileText className=\"h-4 w-4\" />
              Choose file
    < ArrowRight className =\"h-4 w-4\" />
            </Button >

    <div className=\"mt-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-zinc-600\">
        < span >.PDF</span >
            <span className=\"h-1 w-1 rounded-full bg-zinc-700\" />
                < span >.DOCX</span >
                    <span className=\"h-1 w-1 rounded-full bg-zinc-700\" />
                        < span >.TXT</span >
            </div >
          </div >

    {/* Corner brackets */ }
    < span className =\"pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-emerald-400/40\" />
        < span className =\"pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-emerald-400/40\" />
            < span className =\"pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-emerald-400/40\" />
                < span className =\"pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-emerald-400/40\" />
        </label >
      </motion.div >
    </div >
  );
}
"