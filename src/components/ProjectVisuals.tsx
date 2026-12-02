import React from 'react';
import { ProjectVisualId } from '../data/portfolioData';

interface ProjectVisualProps {
  id: ProjectVisualId;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ id }) => {
  switch (id) {
    case 'bhojpath':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="BhojPath Tuned XGBoost delivery ETA regression chart showing R squared 0.83 and RMSE 3.91 minutes"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <g stroke="#241F45" strokeWidth="1">
            <line x1="34" y1="32" x2="34" y2="164" />
            <line x1="34" y1="164" x2="232" y2="164" />
            <line x1="34" y1="120" x2="232" y2="120" strokeDasharray="3 3" />
            <line x1="34" y1="76" x2="232" y2="76" strokeDasharray="3 3" />
            <line x1="34" y1="36" x2="232" y2="36" strokeDasharray="3 3" />
          </g>
          <g fill="#A855F7">
            <circle cx="52" cy="144" r="3" />
            <circle cx="70" cy="135" r="3" />
            <circle cx="88" cy="126" r="3" />
            <circle cx="105" cy="117" r="3" />
            <circle cx="122" cy="106" r="3" />
            <circle cx="144" cy="95" r="3" />
            <circle cx="164" cy="86" r="3" />
            <circle cx="182" cy="72" r="3" />
            <circle cx="204" cy="62" r="3" />
            <circle cx="220" cy="50" r="3" />
          </g>
          <polygon points="44,158 226,60 226,36 44,138" fill="#8B5CF6" fillOpacity="0.14" />
          <path d="M44 148 Q134 100 226 46" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="164" cy="82" r="5.5" fill="#090A1A" stroke="#A855F7" strokeWidth="2.5" />
          <line x1="164" y1="88" x2="164" y2="164" stroke="#A855F7" strokeWidth="1" strokeDasharray="3 3" />

          <text x="38" y="24" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#94A3B8">
            XGBOOST REGRESSION • 45,593 ORDERS
          </text>
          <text x="112" y="180" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#64748B">
            HAVERSINE DIST &amp; TRAFFIC
          </text>

          <rect x="248" y="26" width="132" height="148" rx="10" fill="#11122B" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1.2" />
          <text x="262" y="47" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#22D3EE" fontWeight="600">
            LIVE FLASK API
          </text>
          <text x="262" y="75" fontFamily="Poppins, sans-serif" fontSize="22" fill="#F8FAFC" fontWeight="700">
            R² 0.83
          </text>
          <text x="262" y="93" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#C084FC" fontWeight="600">
            RMSE 3.91 min
          </text>
          <line x1="262" y1="104" x2="366" y2="104" stroke="#241F45" strokeWidth="1" />
          <text x="262" y="121" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            Haversine km
          </text>
          <rect x="262" y="126" width="98" height="5" rx="2.5" fill="#1F1B3A" />
          <rect x="262" y="126" width="78" height="5" rx="2.5" fill="#22D3EE" />
          <text x="262" y="145" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            Traffic &amp; Prep
          </text>
          <rect x="262" y="150" width="98" height="5" rx="2.5" fill="#1F1B3A" />
          <rect x="262" y="150" width="60" height="5" rx="2.5" fill="#A855F7" />
        </svg>
      );

    case 'hr-assist-mcp':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="HR Assist MCP Server architecture connecting Claude Desktop to 12 Pydantic v2 validated HR tools"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <rect x="20" y="64" width="98" height="72" rx="10" fill="#11122B" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.4" />
          <text x="31" y="85" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            MCP CLIENT
          </text>
          <text x="31" y="103" fontFamily="Poppins, sans-serif" fontSize="10.5" fill="#F8FAFC" fontWeight="700">
            Claude Desktop
          </text>
          <text x="31" y="119" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            Natural Language
          </text>

          <rect x="146" y="44" width="106" height="112" rx="12" fill="#161233" stroke="#A855F7" strokeWidth="1.7" />
          <rect x="157" y="56" width="84" height="16" rx="4" fill="#8B5CF6" fillOpacity="0.24" />
          <text x="164" y="67" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#E9D5FF" fontWeight="700">
            12 MCP TOOLS
          </text>
          <text x="158" y="94" fontFamily="Poppins, sans-serif" fontSize="12" fill="#F8FAFC" fontWeight="700">
            HR Assist
          </text>
          <text x="158" y="111" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE">
            Pydantic v2 • uv
          </text>
          <text x="158" y="130" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            @mcp.tool()
          </text>
          <text x="158" y="144" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#C084FC">
            Gmail SMTP Sync
          </text>

          <line x1="118" y1="100" x2="146" y2="100" stroke="#22D3EE" strokeWidth="1.8" />
          <circle cx="132" cy="100" r="3" fill="#22D3EE" />

          <path d="M252 72 H274 V42 H284" fill="none" stroke="#A855F7" strokeWidth="1.4" strokeOpacity="0.9" />
          <path d="M252 100 H284" fill="none" stroke="#22D3EE" strokeWidth="1.4" strokeOpacity="0.9" />
          <path d="M252 128 H274 V158 H284" fill="none" stroke="#A855F7" strokeWidth="1.4" strokeOpacity="0.9" />

          <rect x="284" y="25" width="98" height="34" rx="7" fill="#11122B" stroke="#241F45" strokeWidth="1.2" />
          <text x="293" y="40" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE">
            onboard_emp()
          </text>
          <text x="293" y="52" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#94A3B8">
            Leave &amp; Roster
          </text>

          <rect x="284" y="83" width="98" height="34" rx="7" fill="#11122B" stroke="#241F45" strokeWidth="1.2" />
          <text x="293" y="98" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE">
            book_meeting()
          </text>
          <text x="293" y="110" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#94A3B8">
            Conflict-Aware
          </text>

          <rect x="284" y="141" width="98" height="34" rx="7" fill="#11122B" stroke="#241F45" strokeWidth="1.2" />
          <text x="293" y="156" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE">
            ticket_email()
          </text>
          <text x="293" y="168" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#94A3B8">
            IT + Gmail SMTP
          </text>
        </svg>
      );

    case 'shopmate-ai':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="ShopMate AI semantic intent router diagram splitting queries to Text-to-SQL SQLite and ChromaDB RAG on Groq LLMs"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <rect x="18" y="70" width="84" height="60" rx="9" fill="#11122B" stroke="#241F45" strokeWidth="1.3" />
          <text x="27" y="91" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            USER QUERY
          </text>
          <text x="27" y="108" fontFamily="Poppins, sans-serif" fontSize="10" fill="#F8FAFC" fontWeight="700">
            Streamlit UI
          </text>
          <text x="27" y="121" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#94A3B8">
            Groq LLM
          </text>

          <rect x="128" y="54" width="110" height="92" rx="11" fill="#161233" stroke="#A855F7" strokeWidth="1.6" />
          <rect x="138" y="65" width="90" height="15" rx="4" fill="#8B5CF6" fillOpacity="0.22" />
          <text x="145" y="75" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#E9D5FF" fontWeight="700">
            SEMANTIC ROUTER
          </text>
          <text x="138" y="99" fontFamily="Poppins, sans-serif" fontSize="10.5" fill="#F8FAFC" fontWeight="700">
            Intent Classifier
          </text>
          <text x="138" y="115" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#22D3EE">
            all-MiniLM-L6-v2
          </text>
          <text x="138" y="132" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#94A3B8">
            cos_sim routing
          </text>

          <line x1="102" y1="100" x2="128" y2="100" stroke="#22D3EE" strokeWidth="1.6" />
          <path d="M238 80 H258 V56 H270" fill="none" stroke="#22D3EE" strokeWidth="1.6" />
          <path d="M238 120 H258 V144 H270" fill="none" stroke="#A855F7" strokeWidth="1.6" />

          <rect x="270" y="24" width="112" height="64" rx="9" fill="#11122B" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.3" />
          <text x="280" y="42" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            TEXT-TO-SQL
          </text>
          <text x="280" y="59" fontFamily="Poppins, sans-serif" fontSize="10.5" fill="#F8FAFC" fontWeight="700">
            SQLite Catalog
          </text>
          <text x="280" y="74" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            903 Products
          </text>

          <rect x="270" y="112" width="112" height="64" rx="9" fill="#11122B" stroke="#A855F7" strokeOpacity="0.55" strokeWidth="1.3" />
          <text x="280" y="130" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#C084FC" fontWeight="600">
            GROUNDED RAG
          </text>
          <text x="280" y="147" fontFamily="Poppins, sans-serif" fontSize="10.5" fill="#F8FAFC" fontWeight="700">
            ChromaDB
          </text>
          <text x="280" y="162" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            Policy &amp; FAQs
          </text>
        </svg>
      );

    case 'credit-risk':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="Credit Risk Modeling scorecard ROC-AUC chart showing 0.98 AUC-ROC and 0.96 Gini"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <rect x="42" y="24" width="192" height="142" rx="6" fill="#11122B" stroke="#241F45" strokeWidth="1.2" />
          <g stroke="#241F45" strokeWidth="1">
            <line x1="42" y1="60" x2="234" y2="60" />
            <line x1="42" y1="96" x2="234" y2="96" />
            <line x1="42" y1="132" x2="234" y2="132" />
            <line x1="90" y1="24" x2="90" y2="166" />
            <line x1="138" y1="24" x2="138" y2="166" />
            <line x1="186" y1="24" x2="186" y2="166" />
          </g>
          <line x1="42" y1="166" x2="234" y2="24" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M42 166 C45 50, 58 29, 234 24 L234 166 Z" fill="#A855F7" fillOpacity="0.16" />
          <path d="M42 166 C45 50, 58 29, 234 24" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="62" cy="40" r="5" fill="#090A1A" stroke="#A855F7" strokeWidth="2.5" />

          <text x="104" y="182" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#64748B">
            FALSE POSITIVE RATE
          </text>
          <text
            x="22"
            y="124"
            fontFamily="JetBrains Mono, monospace"
            fontSize="7.5"
            fill="#64748B"
            transform="rotate(-90 22 124)"
          >
            TRUE POSITIVE
          </text>

          <rect x="250" y="24" width="130" height="142" rx="10" fill="#11122B" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1.2" />
          <text x="263" y="45" fontFamily="JetBrains Mono, monospace" fontSize="7.8" fill="#22D3EE" fontWeight="600">
            SCORECARD METRICS
          </text>
          <text x="263" y="74" fontFamily="Poppins, sans-serif" fontSize="20" fill="#F8FAFC" fontWeight="700">
            0.98 AUC
          </text>
          <text x="263" y="93" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#C084FC" fontWeight="600">
            0.96 Gini Index
          </text>
          <line x1="263" y1="105" x2="366" y2="105" stroke="#241F45" strokeWidth="1" />
          <text x="263" y="124" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            VIF + WOE/IV
          </text>
          <text x="263" y="141" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
            Optuna + SMOTETomek
          </text>
          <text x="263" y="156" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#22D3EE">
            Decile Rank-Ordered
          </text>
        </svg>
      );

    case 'tenderlive':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="TenderLiveAI procurement compliance workbench combining GeM and CPPP scrapers with GSTN Udyam MCA21 verification"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <rect x="20" y="16" width="360" height="168" rx="10" fill="#11122B" stroke="#241F45" strokeWidth="1.3" />
          <path d="M20 26 a10 10 0 0 1 10 -10 h340 a10 10 0 0 1 10 10 v16 H20 Z" fill="#161233" />
          <line x1="20" y1="42" x2="380" y2="42" stroke="#241F45" strokeWidth="1" />
          <circle cx="36" cy="29" r="3" fill="#475569" />
          <circle cx="47" cy="29" r="3" fill="#A855F7" />
          <circle cx="58" cy="29" r="3" fill="#22D3EE" />
          <text x="74" y="32" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#94A3B8">
            TenderLiveAI • GeM &amp; CPPP Compliance Workbench
          </text>

          <rect x="34" y="54" width="128" height="116" rx="8" fill="#0D0E22" stroke="#241F45" strokeWidth="1.1" />
          <text x="44" y="71" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            SCRAPER PIPELINE
          </text>
          <rect x="44" y="80" width="108" height="24" rx="5" fill="#11122B" stroke="#A855F7" strokeOpacity="0.45" strokeWidth="1" />
          <text x="52" y="95" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#F8FAFC">
            GeM Portal Feed
          </text>
          <rect x="44" y="110" width="108" height="24" rx="5" fill="#11122B" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1" />
          <text x="52" y="125" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#F8FAFC">
            CPPP Tender Sync
          </text>
          <text x="44" y="156" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#94A3B8">
            Exportable Audit Log
          </text>

          <rect x="174" y="54" width="192" height="116" rx="8" fill="#0D0E22" stroke="#241F45" strokeWidth="1.1" />
          <text x="186" y="71" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            BIDDER VERIFICATION
          </text>

          <g fontFamily="JetBrains Mono, monospace" fontSize="7.8">
            <rect x="186" y="80" width="168" height="22" rx="4" fill="#11122B" />
            <text x="194" y="94" fill="#E2E8F0">GSTN Registry</text>
            <text x="314" y="94" fill="#22D3EE" fontWeight="600">PASS</text>

            <rect x="186" y="108" width="168" height="22" rx="4" fill="#11122B" />
            <text x="194" y="122" fill="#E2E8F0">Udyam MSME</text>
            <text x="314" y="122" fill="#22D3EE" fontWeight="600">PASS</text>

            <rect x="186" y="136" width="168" height="22" rx="4" fill="#11122B" />
            <text x="194" y="150" fill="#E2E8F0">MCA21 Check</text>
            <text x="308" y="150" fill="#C084FC" fontWeight="600">AUDIT</text>
          </g>
        </svg>
      );

    case 'telco-churn':
      return (
        <svg
          viewBox="0 0 400 200"
          className="w-full h-full"
          role="img"
          aria-label="Telco Customer Churn Stacking Ensemble performance chart showing 0.61 F1 and 0.30 tuned threshold"
        >
          <rect width="400" height="200" fill="#090A1A" />
          <rect x="22" y="20" width="356" height="160" rx="10" fill="#11122B" stroke="#241F45" strokeWidth="1.2" />
          <text x="38" y="43" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fill="#22D3EE" fontWeight="600">
            STACKING ENSEMBLE (RF + XGB + LR) • 7,043 RECORDS
          </text>

          <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#CBD5E1">
            <text x="38" y="72">Baseline Model</text>
            <rect x="136" y="63" width="128" height="11" rx="5.5" fill="#1F1B3A" />
            <rect x="136" y="63" width="84" height="11" rx="5.5" fill="#475569" />

            <text x="38" y="99">Tuned XGBoost</text>
            <rect x="136" y="90" width="128" height="11" rx="5.5" fill="#1F1B3A" />
            <rect x="136" y="90" width="102" height="11" rx="5.5" fill="#A855F7" />

            <text x="38" y="126">Stacking + 0.30</text>
            <rect x="136" y="117" width="128" height="11" rx="5.5" fill="#1F1B3A" />
            <rect x="136" y="117" width="118" height="11" rx="5.5" fill="#22D3EE" />
          </g>

          <rect x="276" y="56" width="88" height="106" rx="8" fill="#161233" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" />
          <text x="288" y="76" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE" fontWeight="600">
            F1 SCORE
          </text>
          <text x="288" y="103" fontFamily="Poppins, sans-serif" fontSize="22" fill="#F8FAFC" fontWeight="700">
            0.61
          </text>
          <text x="288" y="120" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#C084FC" fontWeight="600">
            +6.4% Lift
          </text>
          <line x1="288" y1="130" x2="352" y2="130" stroke="#241F45" strokeWidth="1" />
          <text x="288" y="146" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fill="#94A3B8">
            Thresh: 0.30
          </text>

          <text x="38" y="158" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#64748B">
            SMOTE Balanced • Streamlit Inference UI
          </text>
        </svg>
      );
  }
};
