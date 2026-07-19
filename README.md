# Persistent Multi-Container Web Architecture

A production-grade, two-tier microservices application deployed on an AWS EC2 cloud instance. This infrastructure containerizes a stateless Node.js web application and bridges it to an isolated, stateful MongoDB data layer using an optimized Docker Compose orchestration layout.

## 🚀 Key Architectural Achievements
- **Separated Compute & Data:** Isolated the execution layers into distinct Alpine Linux containers to guarantee independent component lifecycles.
- **Data State Persistence:** Managed data decoupling by mounting a persistent Docker volume driver to secure application records directly onto the host AWS storage hardware.
- **Isolated Virtual Switching:** Built a private, custom internal bridge subnet (`172.19.0.0/16`) ensuring the database remains completely unexposed to the public internet while permitting secure, internal container-to-container DNS resolution.

## 🛠️ Technology Stack
- **Cloud Provider:** AWS (EC2 Ubuntu Host)
- **Containerization & Orchestration:** Docker, Docker Compose
- **Runtime & Database:** Node.js (v18-alpine), MongoDB (v6.0)

## 📦 Infrastructure Blueprint

\`\`\`yaml
# services snippet summary
services:
  web:
    image: node:18-alpine
    ports: - "8080:3000"
    volumes: - .:/app
  database:
    image: mongo:6.0
    volumes: - mongo_data:/data/db
\`\`\`

## 🔧 Deployment & Inspection Lifecycle
1. Spin up the infrastructure in detached mode:
   \`\`\`bash
   docker compose up -d
   \`\`\`
2. Verify live isolated bridge networking metrics:
   \`\`\`bash
   docker network inspect multi-container-app_default
   \`\`\`
3. Inspect physical hardware storage anchorage points:
   \`\`\`bash
   docker volume inspect multi-container-app_mongo_data
   \`\`\`
