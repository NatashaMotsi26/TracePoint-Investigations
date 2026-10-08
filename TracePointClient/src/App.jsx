import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import CasePage from './pages/CasePage'
import SuspectsPage from './pages/SuspectsPage'
import EvidencePage from './pages/EvidencePage'
import InvestigationPage from './pages/InvestigationPage'

export default function App() {
    const [selectedSuspectId, setSelectedSuspectId] = useState(null)

    return (
        <>
            <header><Navigation /></header>
            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/case" element={<CasePage />} />
                    <Route path="/suspects" element={
                        <SuspectsPage selectedSuspectId={selectedSuspectId} onSelect={setSelectedSuspectId} />} />
                    <Route path="/evidence" element={<EvidencePage />} />
                    <Route path="/investigation" element={
                        <InvestigationPage selectedSuspectId={selectedSuspectId} onSuspectChange={setSelectedSuspectId} />} />
                    <Route path="*" element={<p>Page not found.</p>} />
                </Routes>
            </main>
        </>
    )
}