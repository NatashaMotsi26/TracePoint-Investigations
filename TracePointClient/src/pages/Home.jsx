import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <section className="hero">
            <p className="eyebrow">TRACEPOINT INVESTIGATIONS</p>
            <h1>THE MISSING PROTOTYPE</h1>
            <p>A prototype has disappeared from a secure research laboratory.</p>
            <p>Your task is to investigate the evidence and identify the most likely suspect.</p>
            <Link className="btn primary" to="/case">START INVESTIGATION</Link>
        </section>
    )
}