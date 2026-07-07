"import { useState, useCallback } from \"react\";
import { AnimatePresence, motion } from \"framer-motion\";
import { toast } from \"sonner\";
import UploadState from \"@/pages/states/UploadState\";
import LoadingState from \"@/pages/states/LoadingState\";
import CurrentRoleState from \"@/pages/states/CurrentRoleState\";
import DreamRoleState from \"@/pages/states/DreamRoleState\";
import GapAnalysisState from \"@/pages/states/GapAnalysisState\";
import Header from \"@/components/site/Header\";
import StepIndicator from \"@/components/site/StepIndicator\";
import { parseResume, analyzeGap } from \"@/lib/api\";

/**
 * Steps:
 *  1 upload -> 2 loading -> 3 currentRole -> 4 dreamRole -> 5 gap
 */
export default function Dashboard() {
    const [step, setStep] = useState(1);
    const [parsed, setParsed] = useState(null); // resume payload
    const [selectedRoleId, setSelectedRoleId] = useState(null);
    const [gap, setGap] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    const handleFile = useCallback(async (file) => {
        if (!file) return;
        setStep(2);
        try {
            const data = await parseResume(file);
            setParsed(data);
            setStep(3);
        } catch (e) {
            const msg = e?.response?.data?.detail || e.message || \"Failed to parse resume\";
            toast.error(msg);
            setStep(1);
        }
    }, []);

    const handleAnalyze = useCallback(async () => {
        if (!parsed || !selectedRoleId) return;
        setAnalyzing(true);
        try {
            const res = await analyzeGap({
                technical: parsed.technical_skills,
                soft: parsed.soft_skills,
                dreamRoleId: selectedRoleId,
            });
            setGap(res);
            setStep(5);
        } catch (e) {
            const msg = e?.response?.data?.detail || e.message || \"Gap analysis failed\";
            toast.error(msg);
        } finally {
            setAnalyzing(false);
        }
    }, [parsed, selectedRoleId]);

    const restart = () => {
        setStep(1);
        setParsed(null);
        setSelectedRoleId(null);
        setGap(null);
    };

    const displayStep = step === 2 ? 1 : step >= 3 && step <= 4 ? step - 1 : step === 5 ? 4 : 1;

    return (
        <div className=\"grain-overlay relative min-h-screen\">
            < div className =\"aurora\" />
                < Header onRestart = { restart } showRestart = { step > 1
} />

    < main className =\"relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-8 md:px-10\">
        < StepIndicator current = { displayStep } />

            <AnimatePresence mode=\"wait\">
{
    step === 1 && (
        <motion.section
            key=\"upload\"
    initial = {{ opacity: 0, y: 24 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -24 }}
transition = {{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
    <UploadState onFile={handleFile} />
            </motion.section >
          )}

{
    step === 2 && (
        <motion.section
            key=\"loading\"
    initial = {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
exit = {{ opacity: 0 }}
transition = {{ duration: 0.4 }}
            >
    <LoadingState />
            </motion.section >
          )}

{
    step === 3 && parsed && (
        <motion.section
            key=\"current\"
    initial = {{ opacity: 0, y: 24 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -24 }}
transition = {{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
    <CurrentRoleState parsed={parsed} onContinue={() => setStep(4)} />
            </motion.section >
          )}

{
    step === 4 && (
        <motion.section
            key=\"dream\"
    initial = {{ opacity: 0, y: 24 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -24 }}
transition = {{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
    <DreamRoleState
        selectedRoleId={selectedRoleId}
        setSelectedRoleId={setSelectedRoleId}
        onAnalyze={handleAnalyze}
        analyzing={analyzing}
        onBack={() => setStep(3)}
    />
            </motion.section >
          )}

{
    step === 5 && gap && (
        <motion.section
            key=\"gap\"
    initial = {{ opacity: 0, y: 24 }
}
animate = {{ opacity: 1, y: 0 }}
exit = {{ opacity: 0, y: -24 }}
transition = {{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
    <GapAnalysisState gap={gap} onRestart={restart} onEditDream={() => setStep(4)} />
            </motion.section >
          )}
        </AnimatePresence >
      </main >
    </div >
  );
}
"