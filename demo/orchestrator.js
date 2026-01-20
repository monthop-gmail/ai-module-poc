const fs = require('fs');
const path = require('path');

// Mocking a Search Engine / Registry
const registry = [
    'modules/auth-service/ai-module.json',
    'modules/storage-service/ai-module.json'
];

function aiOrchestrator(intent) {
    console.log(`[AI Orchestrator] Analyzing Intent: "${intent}"...`);

    // 1. Discovery Phase
    const foundModules = registry.filter(modPath => {
        const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', modPath), 'utf8'));
        return manifest.tags.some(tag => intent.toLowerCase().includes(tag)) ||
            manifest.description.toLowerCase().includes(intent.toLowerCase());
    });

    if (foundModules.length === 0) {
        console.log("No modules found for this intent.");
        return;
    }

    console.log(`[AI Orchestrator] Found ${foundModules.length} matching modules.`);

    // 2. Planning Phase
    foundModules.forEach(modPath => {
        const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', modPath), 'utf8'));
        console.log(`\n--- Integrating Module: ${manifest.name} ---`);
        console.log(`Description: ${manifest.description}`);
        console.log(`Setup: Run "${manifest.integration.setupCommands.join(' && ')}"`);
        console.log(`Env Needed: ${manifest.integration.environmentVariables.join(', ')}`);
        console.log(`AI Instructions: ${manifest.aiInstructions}`);

        // Simulating code generation
        console.log(`[Code Gen] import { ${manifest.capabilities[0].action} } from '${manifest.name}';`);
    });
}

// Demo usage
aiOrchestrator("I want to add login and connect to supabase");
