/**
 * Footer — Sources and methodology
 */

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 mt-4">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-muted-foreground">
          <div>
            <div className="font-medium text-foreground mb-2">Data Sources</div>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://www.singstat.gov.sg/standard-classifications/national-classifications/singapore-standard-occupational-classification-ssoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  SingStat SSOC 2024 — 1,001 Occupations
                </a>
              </li>
              <li>
                <a
                  href="https://data.gov.sg/datasets/d_1d7ab908d16d7b9ddf6f2c2985894119/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  MOM Labour Force Survey 2024 — Employment Data
                </a>
              </li>
              <li>
                <a
                  href="https://www.anthropic.com/research/labor-market-impacts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  Anthropic — Labor Market Impacts Research
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-medium text-foreground mb-2">Methodology</div>
            <p className="leading-relaxed">
              Each of 1,001 SSOC 2024 five-digit occupations was scored 0–10 using GPT-4.1-mini
              against the Anthropic AI exposure framework. Employment-weighted averages use
              MOM 2024 Labour Force Survey data at the major occupation group level.
            </p>
          </div>
          <div>
            <div className="font-medium text-foreground mb-2">Disclaimer</div>
            <p className="leading-relaxed">
              AI exposure scores are model-generated estimates based on occupation descriptions.
              They reflect the theoretical feasibility of AI augmentation, not certainty of
              displacement. Employment data covers Singapore residents aged 15+.
            </p>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-muted-foreground font-mono">
            AI Workforce Impact Dashboard · Singapore 2024 · Data as of June 2024
          </span>
          <span className="text-xs text-muted-foreground">
            Built with SSOC 2024 · MOM LFS · Anthropic Framework
          </span>
        </div>
      </div>
    </footer>
  );
}
