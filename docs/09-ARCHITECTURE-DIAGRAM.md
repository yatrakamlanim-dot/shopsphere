# 9. Architecture Diagram

```mermaid
flowchart LR
    Browser[React Web Client] -->|HTTPS / REST| API[Express API]
    API --> Store[(PostgreSQL)]
    API --> ML[Recommendation Engine]
    ML --> Model[(Trained Model)]
    API --> Auth[Authentication]
```
