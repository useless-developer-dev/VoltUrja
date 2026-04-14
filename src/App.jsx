import { Routes,Route } from "react-router-dom";
import GraphPage from "./pages/GraphPage";
import ReportPage from "./pages/Report";
import NotFound from "./pages/NotFound";

export default function App(){
  return(
    <Routes>
      <Route path="/" element={<GraphPage/>}/>
      <Route path="/reports" element={<ReportPage/>}/>

      <Route path="/*" element={<NotFound/>}/>
    </Routes>
  )
}