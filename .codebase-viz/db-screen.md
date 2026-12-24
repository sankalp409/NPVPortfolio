# Data Flow (Screen ↔ Data Source)

```mermaid
%%{init:{'theme':'base','themeVariables':{'background':'#060810','primaryColor':'#0c1a30','primaryTextColor':'#7dd3fc','primaryBorderColor':'#0e3a6e','edgeLabelBackground':'#0c1a30','lineColor':'#334155','secondaryColor':'#0f172a','clusterBkg':'#060c18','clusterBorder':'#1e3a5f','fontFamily':'JetBrains Mono','fontSize':'14'}}}%%
graph LR
  classDef ssr fill:#0d1a0d,stroke:#16a34a,color:#86efac
  classDef ctrl fill:#042f2e,stroke:#0d9488,color:#5eead4
  classDef csr fill:#2d1200,stroke:#c2410c,color:#fb923c
  classDef ssg fill:#1a0d1a,stroke:#7c3aed,color:#c4b5fd
  classDef isr fill:#1a1a0d,stroke:#ca8a04,color:#fde047
  classDef ppr fill:#0d1a2d,stroke:#2563eb,color:#93c5fd
  classDef unk fill:#1a1a1a,stroke:#6b7280,color:#9ca3af
  classDef pkg fill:#0c1018,stroke:#475569,color:#cbd5e1
  classDef ext fill:#2d1a06,stroke:#d97706,color:#fcd34d
  classDef muted fill:#0a0d14,stroke:#374151,color:#64748b,stroke-dasharray: 3 3
  classDef hdr fill:#06080f,stroke:#1e3a5f,color:#7dd3fc
  classDef apiAxios fill:#1a0d1a,stroke:#a855f7,color:#e9d5ff
  classDef apiFetch fill:#0d1a1a,stroke:#06b6d4,color:#a5f3fc
  classDef apiQuery fill:#1a0d0d,stroke:#f43f5e,color:#fecdd3
  route_src_App_tsx__["/ · CSR"]:::csr
  ep_GET_category["GET category → axios"]:::apiAxios
  ep_GET_interest["GET interest → axios"]:::apiAxios
  subgraph PROJECTS_API["📁 /projects"]
    route_src_App_tsx__projects["projects · CSR"]:::csr
    subgraph PROJECTS__SLUG_API["📄 /:slug"]
      route_src_App_tsx__projects__slug[":slug · CSR"]:::csr
    end
  end
  subgraph UPDATES_API["📄 /updates"]
    route_src_App_tsx__updates["updates · CSR"]:::csr
  end
  subgraph ABOUT_API["👤 /about"]
    route_src_App_tsx__about["about · CSR"]:::csr
  end
  subgraph CONTACT_API["📬 /contact"]
    route_src_App_tsx__contact["contact · CSR"]:::csr
  end
  route_src_App_tsx__ --> ep_GET_category
  route_src_App_tsx__ --> ep_GET_interest
  route_src_App_tsx__projects --> ep_GET_category
  route_src_App_tsx__projects --> ep_GET_interest
  route_src_App_tsx__projects__slug --> ep_GET_category
  route_src_App_tsx__projects__slug --> ep_GET_interest
  route_src_App_tsx__updates --> ep_GET_category
  route_src_App_tsx__updates --> ep_GET_interest
  route_src_App_tsx__about --> ep_GET_category
  route_src_App_tsx__about --> ep_GET_interest
  route_src_App_tsx__contact --> ep_GET_category
  route_src_App_tsx__contact --> ep_GET_interest
```
