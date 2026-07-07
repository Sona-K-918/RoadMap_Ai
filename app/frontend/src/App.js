"import \"@/index.css\";
import { BrowserRouter, Routes, Route } from \"react-router-dom\";
import { Toaster } from \"sonner\";
import Dashboard from \"@/pages/Dashboard\";

function App() {
  return (
    <div className=\"App min-h-screen bg-zinc-950 text-zinc-50\">
      < BrowserRouter >
      <Routes>
        <Route path=\"/\" element={<Dashboard />} />
      </Routes>
      </BrowserRouter >
    <Toaster theme=\"dark\" position=\"top-right\" richColors />
    </div >
  );
}

export default App;
"