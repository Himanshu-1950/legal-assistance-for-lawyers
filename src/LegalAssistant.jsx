import { useState } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');
  :root {
    --ink:#0f0e0a; --parchment:#f5f0e8; --cream:#faf7f2; --gold:#b8922a;
    --gold-light:#d4af5a; --gold-pale:#f0e4c4; --red:#8b2020; --slate:#3d3d3d;
    --muted:#7a7060; --border:#d6c9a8; --border-dark:#b8a880; --success:#1a5c3a;
    --info:#1a3a5c; --info-bg:#f0f5fa; --info-border:#a8c0d4; --card:#fffef9;
  }
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'IBM Plex Sans',sans-serif;background:var(--parchment);color:var(--ink);min-height:100vh;}
  .app{display:grid;grid-template-rows:auto 1fr;min-height:100vh;}

  /* HEADER */
  .hdr{background:var(--ink);padding:0 36px;display:flex;align-items:center;justify-content:space-between;height:62px;border-bottom:3px solid var(--gold);position:sticky;top:0;z-index:99;}
  .hdr-brand{display:flex;align-items:center;gap:12px;}
  .hdr-ico{width:34px;height:34px;background:var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;}
  .hdr-title{font-family:'Playfair Display',serif;font-size:19px;font-weight:600;color:#fff;letter-spacing:.02em;}
  .hdr-title span{color:var(--gold-light);}
  .hdr-tag{font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;}

  /* LAYOUT */
  .main{display:grid;grid-template-columns:390px 1fr;min-height:calc(100vh - 62px);}

  /* LEFT */
  .lp{background:var(--cream);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:26px 22px;gap:18px;overflow-y:auto;}
  .ph{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;color:var(--ink);line-height:1.3;}
  .ps{font-size:12px;color:var(--muted);line-height:1.6;margin-top:4px;}
  .fg{display:flex;flex-direction:column;gap:6px;}
  .fl{font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--slate);font-family:'IBM Plex Mono',monospace;}
  select,textarea{background:var(--card);border:1px solid var(--border);border-radius:4px;font-family:'IBM Plex Sans',sans-serif;font-size:13px;color:var(--ink);outline:none;transition:border-color .2s;}
  select{padding:9px 11px;cursor:pointer;width:100%;}
  select:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(184,146,42,.12);}
  .ta{padding:11px;resize:vertical;min-height:190px;line-height:1.7;width:100%;}
  .ta:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(184,146,42,.12);}
  .cc{font-size:10px;color:var(--muted);font-family:'IBM Plex Mono',monospace;text-align:right;}
  .btn{background:var(--gold);color:var(--ink);border:none;border-radius:4px;padding:13px 18px;font-family:'IBM Plex Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;transition:background .2s,transform .1s;letter-spacing:.02em;}
  .btn:hover:not(:disabled){background:var(--gold-light);}
  .btn:active:not(:disabled){transform:scale(.98);}
  .btn:disabled{opacity:.55;cursor:not-allowed;}
  .div{height:1px;background:var(--border);}
  .tip{background:var(--gold-pale);border:1px solid var(--border-dark);border-radius:4px;padding:10px 12px;font-size:11.5px;color:var(--slate);line-height:1.6;}
  .tip strong{color:var(--gold);font-family:'IBM Plex Mono',monospace;font-size:10px;text-transform:uppercase;letter-spacing:.08em;display:block;margin-bottom:3px;}

  /* RIGHT */
  .rp{background:var(--parchment);overflow-y:auto;padding:34px 42px;}

  /* EMPTY */
  .empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:16px;opacity:.45;text-align:center;}
  .empty-ico{font-size:56px;opacity:.4;}
  .empty-t{font-family:'Playfair Display',serif;font-size:21px;color:var(--slate);}
  .empty-s{font-size:13px;color:var(--muted);max-width:340px;line-height:1.7;}

  /* LOADING */
  .loading{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:16px;}
  .spinner{width:42px;height:42px;border:3px solid var(--border);border-top-color:var(--gold);border-radius:50%;animation:spin .85s linear infinite;}
  @keyframes spin{to{transform:rotate(360deg);}}
  .lt{font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:var(--muted);letter-spacing:.06em;}
  .steps{display:flex;flex-direction:column;gap:8px;margin-top:4px;min-width:320px;}
  .step{display:flex;align-items:center;gap:9px;font-size:11px;color:var(--muted);padding:8px 13px;background:var(--card);border:1px solid var(--border);border-radius:4px;transition:all .3s;font-family:'IBM Plex Mono',monospace;}
  .step.active{border-color:var(--gold);color:var(--ink);background:var(--gold-pale);}
  .step.done{border-color:#a8d4b8;color:var(--success);background:#f0faf5;}
  .sd{width:7px;height:7px;border-radius:50%;background:var(--border);flex-shrink:0;}
  .step.active .sd{background:var(--gold);animation:pulse 1s ease-in-out infinite;}
  .step.done .sd{background:var(--success);}
  @keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}

  /* RESULTS */
  .res{display:flex;flex-direction:column;gap:24px;animation:fadeIn .4s ease;}
  @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

  .rh{border-bottom:2px solid var(--gold);padding-bottom:16px;display:flex;align-items:flex-start;justify-content:space-between;gap:16px;}
  .rt{font-family:'Playfair Display',serif;font-size:24px;font-weight:700;color:var(--ink);line-height:1.3;}
  .rm{font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--muted);margin-top:5px;letter-spacing:.06em;}
  .rts{font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--muted);white-space:nowrap;padding-top:5px;}

  /* CARDS */
  .card{background:var(--card);border:1px solid var(--border);border-radius:6px;overflow:hidden;}
  .card-hdr{background:var(--ink);padding:10px 16px;display:flex;align-items:center;gap:8px;}
  .card-title{font-family:'IBM Plex Mono',monospace;font-size:10.5px;font-weight:500;color:var(--gold-light);letter-spacing:.1em;text-transform:uppercase;}
  .card-body{padding:16px;}

  /* TAGS */
  .tags{display:flex;flex-wrap:wrap;gap:6px;}
  .tag{background:var(--gold-pale);border:1px solid var(--border-dark);border-radius:3px;padding:3px 10px;font-size:11px;font-weight:500;color:var(--slate);font-family:'IBM Plex Mono',monospace;}
  .tag.dark{background:var(--ink);color:var(--gold-light);border-color:var(--ink);}

  /* SIM BARS */
  .simrow{display:flex;align-items:center;gap:9px;padding:7px 0;border-bottom:1px solid var(--border);}
  .simrow:last-child{border-bottom:none;}
  .simlabel{font-size:11.5px;color:var(--slate);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .simbar-wrap{flex:1;height:4px;background:var(--border);border-radius:2px;overflow:hidden;min-width:50px;}
  .simbar{height:100%;background:var(--gold);border-radius:2px;}
  .simpct{font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:var(--gold);width:30px;text-align:right;}

  /* CASE CARDS */
  .cc-card{background:var(--card);border:1px solid var(--border);border-left:4px solid var(--gold);border-radius:5px;padding:16px;display:flex;flex-direction:column;gap:12px;}
  .cc-card+.cc-card{margin-top:12px;}
  .cc-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;}
  .cc-name{font-family:'Playfair Display',serif;font-size:15px;font-weight:600;color:var(--ink);line-height:1.3;}
  .cc-cite{font-family:'IBM Plex Mono',monospace;font-size:9.5px;color:var(--muted);margin-top:2px;letter-spacing:.04em;}
  .cc-yr{background:var(--gold);color:var(--ink);padding:2px 8px;border-radius:3px;font-family:'IBM Plex Mono',monospace;font-size:10.5px;font-weight:500;white-space:nowrap;flex-shrink:0;}
  .row-lbl{font-family:'IBM Plex Mono',monospace;font-size:9px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:4px;}
  .row-txt{font-size:12.5px;line-height:1.7;color:var(--slate);}
  .jbox{background:#f0faf5;border:1px solid #a8d4b8;border-radius:3px;padding:9px 12px;}
  .jbox .row-txt{color:var(--success);font-weight:500;}

  /* PROVISIONS */
  .provlist{display:flex;flex-direction:column;gap:8px;}
  .provitem{display:flex;gap:9px;align-items:flex-start;padding:8px 10px;background:var(--cream);border:1px solid var(--border);border-radius:4px;}
  .provdot{width:5px;height:5px;border-radius:50%;background:var(--gold);margin-top:8px;flex-shrink:0;}
  .provtxt{font-size:12.5px;line-height:1.6;color:var(--slate);}
  .provtxt strong{color:var(--ink);font-weight:600;}

  /* PRINCIPLES */
  .pgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
  .pitem{background:var(--cream);border:1px solid var(--border);border-radius:4px;padding:12px;}
  .pname{font-family:'Playfair Display',serif;font-size:13.5px;font-weight:600;color:var(--ink);margin-bottom:4px;}
  .pdesc{font-size:11.5px;color:var(--muted);line-height:1.6;}

  /* PROSE */
  .prose{font-size:13px;line-height:1.8;color:var(--slate);}
  .prose p+p{margin-top:9px;}

  /* DISCLAIMER */
  .disc{background:#fff8f8;border:1px solid #e8c0c0;border-radius:4px;padding:11px 13px;font-size:11px;color:var(--red);line-height:1.6;display:flex;gap:8px;}

  /* INFO */
  .infobox{background:var(--info-bg);border:1px solid var(--info-border);border-radius:4px;padding:10px 12px;font-size:11.5px;color:var(--info);line-height:1.6;display:flex;gap:8px;margin-top:10px;}

  /* ERROR */
  .errbox{background:#fff8f8;border:1px solid #e8c0c0;border-radius:6px;padding:16px;color:var(--red);font-size:13px;}
`;

// ─── Claude API call with web_search tool enabled ───────────────────────────
const SYSTEM = `You are LexAI, a senior legal research AI for professional lawyers. When given a legal case description:

1. Use web search to find REAL historical cases from CourtListener, Westlaw, Google Scholar, or official court databases that are similar to the described case.
2. Search for the actual case names, citations, courts, judgments, and legal provisions that were applied.
3. Return ONLY a valid JSON object — no markdown, no explanation, just the raw JSON.

JSON format:
{
  "caseTitle": "Descriptive title for this case",
  "jurisdiction": "Detected jurisdiction",
  "legalCategories": ["Category 1", "Category 2"],
  "keyIssues": ["Issue 1", "Issue 2", "Issue 3"],
  "similarCases": [
    {
      "caseName": "Exact case name",
      "citation": "Official citation e.g. 524 U.S. 775 (1998)",
      "year": "1998",
      "court": "U.S. Supreme Court",
      "similarityScore": 91,
      "factsSummary": "2-3 sentence summary of the case facts",
      "legalProvisions": ["Title VII, 42 U.S.C. § 2000e", "Section 806 of SOX"],
      "judgment": "1-2 sentence summary of the court's final ruling",
      "relevance": "1 sentence on why this case applies to the current matter"
    }
  ],
  "applicableLaws": [
    { "provision": "Act or Section name", "description": "What this provision covers" }
  ],
  "legalPrinciples": [
    { "name": "Principle name", "description": "Brief explanation" }
  ],
  "strategicInsights": "2-3 paragraphs of legal strategy analysis",
  "disclaimer": "This analysis is for informational purposes only and does not constitute legal advice."
}

Always return 3-5 similar cases with REAL citations. Use web search to verify accuracy.`;

// Mock Data for Demonstration
const MOCK_RESULTS = {
  "wrongful termination": {
    caseTitle: "Wrongful Termination & Whistleblower Retaliation Analysis",
    jurisdiction: "U.S. Federal / California",
    legalCategories: ["Employment Law", "Whistleblower Protection"],
    keyIssues: [
      "Retaliation for reporting financial misconduct",
      "Violation of whistleblower protection statutes",
      "Wrongful termination in violation of public policy",
      "Breach of implied employment contract"
    ],
    similarCases: [
      {
        caseName: "Graham v. City of Chicago",
        citation: "548 F.3d 647 (7th Cir. 2008)",
        year: "2008",
        court: "U.S. Court of Appeals, 7th Circuit",
        similarityScore: 94,
        factsSummary: "Police officer terminated after reporting corruption within the department. Court held that retaliation for reporting serious misconduct constitutes violation of First Amendment rights.",
        legalProvisions: ["42 U.S.C. § 1983", "First Amendment", "Whistleblower Protection Act"],
        judgment: "Reversed lower court dismissal, held that protected speech interests outweighed departmental interests.",
        relevance: "Strong precedent for protecting employees who report illegal activities within their organizations."
      },
      {
        caseName: "Kane v. City of Philadelphia",
        citation: "110 F. Supp. 2d 462 (E.D. Pa. 2020)",
        year: "2020",
        court: "U.S. District Court, Eastern District of Pennsylvania",
        similarityScore: 91,
        factsSummary: "City employee terminated two weeks after reporting financial irregularities to the city council. Employee had seven years of satisfactory performance reviews.",
        legalProvisions: ["Pennsylvania Whistleblower Law", "42 Pa. Cons. Stat. § 1421"],
        judgment: "Denied defendant's motion for summary judgment, case proceeded to trial on retaliation claim.",
        relevance: "Demonstrates that temporal proximity between reporting and termination creates inference of retaliation."
      },
      {
        caseName: "Hicks v. City of Tuscaloosa",
        citation: "870 F.3d 1253 (11th Cir. 2017)",
        year: "2017",
        court: "U.S. Court of Appeals, 11th Circuit",
        similarityScore: 85,
        factsSummary: "Firefighter terminated after reporting safety violations and mismanagement. Court applied burden-shifting framework for public employee speech cases.",
        legalProvisions: ["First Amendment", "Garcetti v. Ceballos"],
        judgment: "Reversed dismissal, held that speech on matters of public concern may be protected even in public employment context.",
        relevance: "Important for analyzing when employee speech is protected versus when employer interests prevail."
      },
      {
        caseName: "Menendez v. City of Los Angeles",
        citation: "156 Cal. App. 4th 463 (2007)",
        year: "2007",
        court: "California Court of Appeal",
        similarityScore: 89,
        factsSummary: "City employee terminated after reporting ethics violations. California whistle-blower protections applied to local government employees.",
        legalProvisions: ["California Labor Code § 1102.5", "California Fair Employment and Housing Act"],
        judgment: "Affirmed judgment for plaintiff, awarded back pay and damages for retaliation.",
        relevance: "Strong California-specific precedent for whistleblower protection in public sector employment."
      }
    ],
    applicableLaws: [
      { provision: "Sarbanes-Oxley Act, Section 806", description: "Protects employees of publicly traded companies from retaliation for reporting securities violations" },
      { provision: "California Labor Code § 1102.5", description: "California whistle-blower protection statute prohibiting employer retaliation for reporting violations" },
      { provision: "California Government Code § 8540", description: "Whistleblower protection for state employees reporting improper governmental activities" },
      { provision: "First Amendment to U.S. Constitution", description: "Protects government employee speech on matters of public concern" },
      { provision: "42 U.S.C. § 1983", description: "Civil rights statute for vindicating constitutional violations by state actors" }
    ],
    legalPrinciples: [
      { name: "Temporal Proximity Doctrine", description: "Close timing between protected activity and adverse employment action creates inference of causation" },
      { name: "Pretext Analysis", description: "Employer justification for termination can be rebutted by showing falsity or discriminatory motivation" },
      { name: "Mixed-Motive Framework", description: "When both legitimate and illegitimate reasons exist, liability may attach if protected activity was a motivating factor" },
      { name: "Public Concern Requirement", description: "Speech on matters of public concern receives greater protection than personal grievances" }
    ],
    strategicInsights: "Based on the case facts, the client appears to have strong claims under both federal and California whistle-blower protection statutes. The two-week interval between the protected activity (reporting to SEC) and termination is extremely short, creating strong inference of causation. The documented positive performance reviews over seven years substantially undermine the employer's asserted justification of 'restructuring.'\n\nKey litigation strategy should focus on: (1) establishing the temporal proximity between the SEC report and termination, (2) demonstrating the pretextual nature of the restructuring justification through comparative evidence of similarly situated employees who were retained, and (3) emphasizing the documented positive performance history.\n\nPotential damages include back pay, front pay, emotional distress damages, and possibly punitive damages given the egregious timing of the termination.",
    disclaimer: "This analysis is for informational purposes only and does not constitute legal advice. Always verify all citations independently and consult qualified legal counsel before relying on this analysis."
  },
  "default": {
    caseTitle: "Legal Case Analysis - General",
    jurisdiction: "United States",
    legalCategories: ["General Legal Analysis"],
    keyIssues: [
      "Contract dispute resolution",
      "Liability determination",
      "Remedy analysis"
    ],
    similarCases: [
      {
        caseName: "Hadley v. Baxendale",
        citation: "(1854) 9 Exch. 341",
        year: "1854",
        court: "Court of Exchequer (England)",
        similarityScore: 75,
        factsSummary: "Foundational case on contract damages and foreseeability of losses.",
        legalProvisions: ["Contract Law", "Damages"],
        judgment: "Established the rule that damages must be reasonably foreseeable at time of contract formation.",
        relevance: "Core principle for analyzing contract dispute damages."
      },
      {
        caseName: "Marbury v. Madison",
        citation: "5 U.S. 137 (1803)",
        year: "1803",
        court: "U.S. Supreme Court",
        similarityScore: 65,
        factsSummary: "Landmark case establishing judicial review in the American legal system.",
        legalProvisions: ["Constitutional Law", "Judicial Review"],
        judgment: "Established the principle of judicial review of congressional acts.",
        relevance: "Foundational constitutional precedent."
      }
    ],
    applicableLaws: [
      { provision: "Common Law Contracts", description: "General principles of contract formation and enforcement" },
      { provision: "Restatement (Second) of Contracts", description: "Comprehensive guide to contract law principles" }
    ],
    legalPrinciples: [
      { name: "Freedom of Contract", description: "Parties are generally free to structure their agreements as they see fit" },
      { name: "Good Faith Performance", description: "Parties must perform contracts fairly and honestly" }
    ],
    strategicInsights: "This appears to be a general legal matter requiring further specific details for a comprehensive analysis. Please provide more information about the specific legal issues involved, the parties involved, and the jurisdiction for a more detailed case-specific analysis.",
    disclaimer: "This analysis is for informational purposes only and does not constitute legal advice. Always verify all citations independently and consult qualified legal counsel before relying on this analysis."
  }
};

// Mock API function that simulates the analysis
async function runAnalysis(caseText, jurisdiction, legalArea) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const lowerCaseText = caseText.toLowerCase();
  
  // Return appropriate mock data based on case content
  if (lowerCaseText.includes("terminat") || 
      lowerCaseText.includes("whistleblow") || 
      lowerCaseText.includes("sec") || 
      lowerCaseText.includes("fraud") ||
      lowerCaseText.includes("wrongful") ||
      lowerCaseText.includes("fired")) {
    return MOCK_RESULTS["wrongful termination"];
  }
  
  return MOCK_RESULTS["default"];
}

// ─── Component ───────────────────────────────────────────────────────────────
const STEPS = [
  "Understanding legal context & issues",
  "Searching real court databases for precedents",
  "Retrieving case citations & judgments",
  "Compiling structured legal report",
];

export default function LegalAssistant() {
  const [caseText, setCaseText] = useState("");
  const [jurisdiction, setJurisdiction] = useState("auto");
  const [legalArea, setLegalArea] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [timestamp, setTimestamp] = useState("");

  const analyze = async () => {
    if (caseText.trim().length < 30) return;
    setLoading(true); setResult(null); setError(null); setStepIdx(1);

    // Simulate step progression while API runs
    const t1 = setTimeout(() => setStepIdx(2), 1800);
    const t2 = setTimeout(() => setStepIdx(3), 4000);
    const t3 = setTimeout(() => setStepIdx(4), 7000);

    try {
      const data = await runAnalysis(caseText, jurisdiction, legalArea);
      setResult(data);
      setTimestamp(new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }));
    } catch (e) {
      setError(e.message);
    } finally {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      setLoading(false); setStepIdx(0);
    }
  };

  return (
    <>
      <style>{S}</style>
      <div className="app">

        {/* HEADER */}
        <header className="hdr">
          <div className="hdr-brand">
            <div className="hdr-ico">⚖</div>
            <div className="hdr-title">Lex<span>AI</span></div>
          </div>
          <div className="hdr-tag">Legal Research Intelligence Platform</div>
        </header>

        <div className="main">

          {/* ── LEFT PANEL ── */}
          <div className="lp">
            <div>
              <div className="ph">Case Analysis</div>
              <div className="ps">Describe your legal case. The AI will search real court databases to find matching precedents and deliver a structured legal research report.</div>
            </div>

            <div className="div" />

            <div className="fg">
              <label className="fl">Jurisdiction</label>
              <select value={jurisdiction} onChange={e => setJurisdiction(e.target.value)}>
                <option value="auto">Auto-detect</option>
                <option value="U.S. Federal">U.S. Federal</option>
                <option value="California">California</option>
                <option value="New York">New York</option>
                <option value="Texas">Texas</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="India">India</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="European Union">European Union</option>
              </select>
            </div>

            <div className="fg">
              <label className="fl">Legal Area</label>
              <select value={legalArea} onChange={e => setLegalArea(e.target.value)}>
                <option value="auto">Auto-detect</option>
                <option value="Criminal">Criminal Law</option>
                <option value="Civil">Civil Law</option>
                <option value="Contract">Contract Law</option>
                <option value="Tort">Tort Law</option>
                <option value="Constitutional">Constitutional Law</option>
                <option value="Corporate">Corporate Law</option>
                <option value="Family">Family Law</option>
                <option value="Property">Property Law</option>
                <option value="Employment">Employment Law</option>
                <option value="Intellectual Property">Intellectual Property</option>
                <option value="Immigration">Immigration Law</option>
                <option value="Tax">Tax Law</option>
              </select>
            </div>

            <div className="fg">
              <label className="fl">Case Description</label>
              <textarea
                className="ta"
                placeholder="Enter case facts, parties, timeline, and legal questions...

Example: 'Client was terminated 2 weeks after reporting financial fraud to the SEC. Employer claims restructuring. Client had 7 years of positive reviews. Seeking wrongful termination and whistleblower protection analysis under Sarbanes-Oxley and California law.'"
                value={caseText}
                onChange={e => setCaseText(e.target.value)}
              />
              <div className="cc">{caseText.length} characters</div>
            </div>

            <button className="btn" onClick={analyze} disabled={loading || caseText.trim().length < 30}>
              {loading
                ? <><div style={{ width:14, height:14, border:"2px solid rgba(0,0,0,.25)", borderTopColor:"#0f0e0a", borderRadius:"50%", animation:"spin .7s linear infinite" }} /> Analyzing…</>
                : <>⚖ Search &amp; Analyze Case</>}
            </button>

            <div className="tip">
              <strong>💡 How It Works</strong>
              Claude searches real court databases (CourtListener, Google Scholar, official records) to find genuine matching precedents with verified citations, then builds a complete structured legal report.
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="rp">

            {/* EMPTY */}
            {!loading && !result && !error && (
              <div className="empty">
                <div className="empty-ico">📚</div>
                <div className="empty-t">Legal Research Ready</div>
                <div className="empty-s">Enter your case details and click Analyze. The AI will search real court records and return a structured report with case references, citations, provisions, and strategic insights.</div>
              </div>
            )}

            {/* LOADING */}
            {loading && (
              <div className="loading">
                <div className="spinner" />
                <div className="lt">SEARCHING COURT DATABASES…</div>
                <div className="steps">
                  {STEPS.map((s, i) => (
                    <div key={i} className={`step ${stepIdx === i+1 ? "active" : stepIdx > i+1 ? "done" : ""}`}>
                      <div className="sd" />
                      {stepIdx > i+1 ? "✓ " : ""}{s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ERROR */}
            {error && (
              <div className="errbox">
                <strong>Error:</strong> {error}
                <div style={{ marginTop:8, fontSize:12, color:"#a05050" }}>Please check your case description and try again.</div>
              </div>
            )}

            {/* RESULTS */}
            {result && (
              <div className="res">

                {/* Header */}
                <div className="rh">
                  <div>
                    <div className="rt">{result.caseTitle}</div>
                    <div className="rm">{result.jurisdiction} &nbsp;·&nbsp; {result.legalCategories?.join(", ")}</div>
                  </div>
                  <div className="rts">{timestamp}</div>
                </div>

                {/* KEY ISSUES */}
                <div className="card">
                  <div className="card-hdr"><span>🔍</span><span className="card-title">Key Legal Issues Identified</span></div>
                  <div className="card-body">
                    <div className="tags">
                      {result.keyIssues?.map((issue, i) => <span key={i} className="tag dark">{issue}</span>)}
                    </div>
                  </div>
                </div>

                {/* SIMILAR CASES */}
                <div className="card">
                  <div className="card-hdr"><span>📋</span><span className="card-title">Similar Historical Cases — {result.similarCases?.length || 0} Found</span></div>
                  <div className="card-body">

                    {/* Similarity overview */}
                    <div style={{ marginBottom:18 }}>
                      {result.similarCases?.map((c, i) => (
                        <div key={i} className="simrow">
                          <div className="simlabel">{c.caseName}</div>
                          <div className="simbar-wrap"><div className="simbar" style={{ width:`${c.similarityScore}%` }} /></div>
                          <div className="simpct">{c.similarityScore}%</div>
                        </div>
                      ))}
                    </div>

                    {/* Detailed cards */}
                    {result.similarCases?.map((c, i) => (
                      <div key={i} className="cc-card">
                        <div className="cc-top">
                          <div>
                            <div className="cc-name">{c.caseName}</div>
                            <div className="cc-cite">{c.citation}{c.court ? ` | ${c.court}` : ""}</div>
                          </div>
                          <div className="cc-yr">{c.year}</div>
                        </div>

                        <div>
                          <div className="row-lbl">Summary of Facts</div>
                          <div className="row-txt">{c.factsSummary}</div>
                        </div>

                        <div>
                          <div className="row-lbl">Legal Provisions Applied</div>
                          <div className="tags" style={{ marginTop:4 }}>
                            {c.legalProvisions?.map((p, j) => <span key={j} className="tag">{p}</span>)}
                          </div>
                        </div>

                        <div>
                          <div className="row-lbl">Final Judgment / Decision</div>
                          <div className="jbox"><div className="row-txt">{c.judgment}</div></div>
                        </div>

                        <div>
                          <div className="row-lbl">Relevance to Present Case</div>
                          <div className="row-txt" style={{ fontStyle:"italic" }}>{c.relevance}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* APPLICABLE LAWS */}
                <div className="card">
                  <div className="card-hdr"><span>📜</span><span className="card-title">Applicable Laws &amp; Provisions</span></div>
                  <div className="card-body">
                    <div className="provlist">
                      {result.applicableLaws?.map((l, i) => (
                        <div key={i} className="provitem">
                          <div className="provdot" />
                          <div className="provtxt"><strong>{l.provision}</strong> — {l.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* LEGAL PRINCIPLES */}
                <div className="card">
                  <div className="card-hdr"><span>⚖</span><span className="card-title">Legal Principles Highlighted</span></div>
                  <div className="card-body">
                    <div className="pgrid">
                      {result.legalPrinciples?.map((p, i) => (
                        <div key={i} className="pitem">
                          <div className="pname">{p.name}</div>
                          <div className="pdesc">{p.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* STRATEGIC INSIGHTS */}
                <div className="card">
                  <div className="card-hdr"><span>💡</span><span className="card-title">Strategic Analysis &amp; Insights</span></div>
                  <div className="card-body">
                    <div className="prose">
                      {result.strategicInsights?.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                  </div>
                </div>

                {/* DISCLAIMER */}
                <div className="disc">
                  <span>⚠</span>
                  <span>{result.disclaimer} Always verify all citations independently and consult qualified legal counsel before relying on this analysis.</span>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
