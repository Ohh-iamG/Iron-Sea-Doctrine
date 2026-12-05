const fs = require("fs");
const path = require("path");

const operationalPrerequisites = [
      "feedback loop",
      "regenerative capacity",
      "nutrient stream",
      "category 1 systemic failure",
      "drift guard",
      "rhythm engine",
      "return metrics"
    ];

const scanDirs = ["./docs", "./spec"];
let complianceErrors = 0;

const specFiles = [];

scanDirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
            console.warn(`[WARNING] Directory not found, skipping: ${dir}`);
            return;
      }
      fs.readdirSync(dir)
            .filter(f => f.endsWith(".md"))
            .forEach(f => specFiles.push({ dir, file: f }));
});

if (specFiles.length === 0) {
      console.error("Critical Specifications Path Unavailable — no .md files found in ./docs or ./spec.");
      process.exit(1);
}

specFiles.forEach(({ dir, file }) => {
      const content = fs.readFileSync(path.join(dir, file), "utf8").toLowerCase();

      operationalPrerequisites.forEach(term => {
            if (!content.includes(term)) {
                  console.error(`[MALFORMED SPECIFICATION] Token missing: '${term}' in specification file ${dir}/${file}`);
                  complianceErrors++;
            }
      });
});

if (complianceErrors > 0) {
      console.error(`\n[VALIDATION FAILED] ${complianceErrors} core closed-loop architectural requirements missing.`);
      process.exit(1);
}

console.log("[SPECIFICATION VALID] All critical technical primitives conform to closed-loop mandates.");
process.exit(0);
