# AI Module PoC

This repository demonstrates a structure for "AI-Ready" modules. By including an `ai-module.json` manifest, AI agents can automatically discover, understand, and integrate these modules into larger systems.

## Key Features
- **Semantic Metadata**: `ai-module.json` provides machine-readable interface descriptions.
- **Orchestrator Pattern**: A demo script showing how AI picks modules based on user intent.
- **Schema-driven**: Standardized JSON schema for cross-module compatibility.

## Structure
- `/specs`: Contains the `ai-module-schema.json`.
- `/modules`: Sample modules (Auth, Storage) with their manifests.
- `/demo`: The orchestrator script.

## Demo
Run the orchestrator to see it in action:
```bash
node demo/orchestrator.js
```
