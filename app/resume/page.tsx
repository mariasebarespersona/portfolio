"use client";

import React from "react";
import { Mail, MapPin, Download, ArrowLeft, Globe, Linkedin } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[color:var(--on-void)] py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center print:bg-white print:p-0 print:min-h-0">

      {/* Navigation & Actions */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8 print:hidden">
        <Link
            href="/"
            className="flex items-center gap-2 text-[color:var(--void)]/70 hover:text-[color:var(--void)] transition-colors"
        >
            <ArrowLeft size={20} />
            <span>Back to Portfolio</span>
        </Link>
        <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 bg-transparent border border-[color:var(--accent)]/50 text-[color:var(--void)] text-xs uppercase tracking-[0.18em] hover:bg-[color:var(--accent)] hover:text-[color:var(--on-void)] rounded-full font-medium transition-colors"
        >
            <Download size={18} />
            <span>Download PDF</span>
        </button>
      </div>

      {/* Resume Paper */}
      <div className="bg-white w-full max-w-[210mm] min-h-[297mm] p-8 md:p-12 shadow-2xl text-black print:shadow-none print:w-full print:max-w-none print:min-h-0 print:px-[14mm] print:py-[12mm] print:m-0">

        {/* Header */}
        <header className="border-b-2 border-neutral-900 pb-6 mb-6">
            <h1 className="text-4xl font-bold uppercase tracking-tight mb-2">María Sebares</h1>
            <p className="text-xl text-neutral-600 font-medium mb-4">Founder · Neuroscientist and AI Engineer</p>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-neutral-600">
                <div className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    <span>Madrid, Spain</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Mail size={14} />
                    <span>mariasebares9@gmail.com</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Linkedin size={14} />
                    <span>linkedin.com/in/maria-sebares9</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Globe size={14} />
                    <span>mariasebares.com</span>
                </div>
            </div>
            <p className="text-xs text-neutral-500 mt-2">Spanish and British citizen: EU and UK work rights.</p>
        </header>

        {/* Summary */}
        <section className="mb-8">
            <h2 className="text-lg font-bold uppercase border-b border-neutral-300 pb-1 mb-3">Summary</h2>
            <p className="text-sm leading-relaxed text-neutral-800">
                Founder and AI engineer with a neuroscience degree from UCL. I founded <strong>NeuroPop</strong>, a health-tech startup whose app for people after a stroke is already used at home by its <strong>first patients</strong>. I took it from idea to product on my own, set the business model (centres pay per patient after a trial period) and now work with <strong>hospitals</strong> and rehabilitation centres to bring it to their patients. Before that I spent three years at <strong>IBM</strong> shipping agentic LLM systems to production for a bank, on an account worth £5M+. I want to bring brain science, AI and the experience of building a company to a neurotech team.
            </p>
        </section>

        {/* Experience */}
        <section className="mb-8">
            <h2 className="text-lg font-bold uppercase border-b border-neutral-300 pb-1 mb-4">Experience</h2>

            <div className="mb-6">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-base">Founder, NeuroPop (health-tech startup)</h3>
                    <span className="text-sm font-medium">2025 to now</span>
                </div>
                <div className="text-sm text-neutral-600 mb-2 font-medium">Madrid · neurpop.space</div>
                <ul className="list-disc list-outside ml-4 text-sm text-neutral-800 space-y-1.5">
                    <li>Founded a startup that turns neuroscience into tools people use at home. Its first product, an app for people after a stroke, has been used by its <strong>first patients</strong> since November 2026, who came through a national stroke foundation.</li>
                    <li>Working with a Spanish <strong>hospital group</strong> and neuro-rehabilitation centres in Madrid to bring the app to their patients, on a model where centres pay per patient after a trial period.</li>
                    <li>Designed and shipped the app in Spanish and English: <strong>13 games</strong> for visual neglect, emotion in the voice and everyday planning, several of them in 3D, built for users aged 55 to 80.</li>
                    <li>Built the portal where therapists enrol a patient with a QR code, choose their games and follow their activity.</li>
                    <li>Wrote in-browser voice analysis (pitch, loudness, rate) that compares a sentence with the person&apos;s own neutral voice. The audio never leaves the phone.</li>
                    <li>Prepared the EU medical device (MDR) qualification and classification consultation with the Spanish medicines agency (AEMPS), with a scientific summary of 25 referenced papers.</li>
                    <li>Also built an interactive neuroscience site where the brain&apos;s grid cells, its hexagonal spatial map, emerge as you walk.</li>
                </ul>
            </div>

            <div className="mb-6">
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-base">AI Engineer (Consultant Data Scientist), IBM</h3>
                    <span className="text-sm font-medium">Nov 2022 to Nov 2025</span>
                </div>
                <div className="text-sm text-neutral-600 mb-2 font-medium">London, UK</div>
                <ul className="list-disc list-outside ml-4 text-sm text-neutral-800 space-y-1.5">
                    <li>Built an <strong>agentic Gen-AI virtual assistant</strong> for a bank&apos;s customers, giving them insight into their spending.</li>
                    <li>Led the conversational logic (multi-turn context, guardrails, tool use) on <strong>DSPy, LangGraph and the OpenAI Agents SDK</strong>, with production APIs in <strong>FastAPI</strong>.</li>
                    <li>Worked with the client from proof of concept to deployment, on an account worth <strong>£5M+ over 5 quarters</strong>.</li>
                    <li>Built predictive financial models with XGBoost, SVM and random forests.</li>
                </ul>
            </div>

            <div>
                <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-base">Neuro Ad Analyzer (project)</h3>
                    <span className="text-sm font-medium">2024</span>
                </div>
                <div className="text-sm text-neutral-600 mb-2 font-medium">neuro-retail-pro.vercel.app</div>
                <ul className="list-disc list-outside ml-4 text-sm text-neutral-800 space-y-1.5">
                    <li>Scores a piece of creative for attention, emotional response and recall before any money goes into it, combining a neuroscience model of perception with ML.</li>
                </ul>
            </div>
        </section>

        {/* Research */}
        <section className="mb-8">
            <h2 className="text-lg font-bold uppercase border-b border-neutral-300 pb-1 mb-4">Research</h2>
            <ul className="list-disc list-outside ml-4 text-sm text-neutral-800 space-y-1.5">
                <li><strong>Master&apos;s project, UCL:</strong> how the <em>Drosophila</em> retina develops. I did the dissections myself and used 3D models of the developing tissue.</li>
                <li><strong>Bachelor&apos;s project, UCL:</strong> optogenetics in mice, switching on specific neurons to see how they help the animal walk, with the long-term aim of helping people with motor disorders.</li>
            </ul>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Skills */}
            <section>
                <h2 className="text-lg font-bold uppercase border-b border-neutral-300 pb-1 mb-3">Skills</h2>
                <div className="text-sm text-neutral-800 space-y-2">
                    <div>
                        <span className="font-bold">AI and ML:</span> Python, LLM agents (LangGraph, DSPy, OpenAI Agents SDK), RAG, scikit-learn, XGBoost
                    </div>
                    <div>
                        <span className="font-bold">Neuroscience:</span> optogenetics, dissection, 3D tissue models, stroke after-effects (neglect, aprosodia), voice analysis
                    </div>
                    <div>
                        <span className="font-bold">Software:</span> FastAPI, SQL, PostgreSQL, JavaScript, React, Node.js, Go
                    </div>
                    <div>
                        <span className="font-bold">Cloud:</span> AWS, GCP, Docker, Git, Vercel
                    </div>
                </div>
            </section>

            {/* Education */}
            <section>
                <h2 className="text-lg font-bold uppercase border-b border-neutral-300 pb-1 mb-3">Education</h2>
                <div className="space-y-4">
                    <div>
                        <div className="font-bold text-sm">University College London (UCL)</div>
                        <div className="text-sm italic">MSci Neuroscience (Upper 2.1), integrated Bachelor&apos;s and Master&apos;s</div>
                        <div className="text-xs text-neutral-500">Sep 2018 to Jun 2022</div>
                    </div>
                    <div>
                        <div className="font-bold text-sm">Imperial College London</div>
                        <div className="text-sm italic">Mathematics for Machine Learning</div>
                        <div className="text-xs text-neutral-500">Jun 2021 to Aug 2021</div>
                    </div>
                </div>
            </section>
        </div>

        {/* Awards & Languages */}
        <section className="mt-8 pt-4 border-t border-neutral-200">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-sm font-bold uppercase mb-2">Awards and certifications</h3>
                    <ul className="list-disc list-outside ml-4 text-xs text-neutral-800 space-y-1">
                        <li>Datathon Winner 2024, IBM</li>
                        <li>Machine Learning Award, Lloyds</li>
                        <li>AWS Cloud Practitioner</li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-sm font-bold uppercase mb-2">Languages</h3>
                    <ul className="text-sm text-neutral-800 space-y-1">
                        <li><strong>English:</strong> Native</li>
                        <li><strong>Spanish:</strong> Native</li>
                        <li><strong>French:</strong> Highly proficient</li>
                    </ul>
                </div>
             </div>
        </section>

      </div>

      <style jsx global>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }
          body {
            background: white;
          }
        }
      `}</style>
    </div>
  );
}
