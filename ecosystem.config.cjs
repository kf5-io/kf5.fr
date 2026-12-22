// Configuration PM2 : `pm2 start ecosystem.config.cjs`
//  - kf5        : sert le site compilé (site/) sur 127.0.0.1:3004
//  - kf5-deploy : surveille GitHub et redéploie à chaque commit sur main
const BUN = process.env.BUN_BIN || "/usr/local/bin/bun";

module.exports = {
  apps: [
    { name: "kf5", cwd: __dirname, script: "server.mjs", interpreter: BUN, env: { NODE_ENV: "production", PORT: "3004" }, restart_delay: 2000, max_restarts: 50 },
    { name: "kf5-deploy", cwd: __dirname, script: "deploy/autodeploy.sh", interpreter: "bash", env: { BUN_BIN: BUN, DEPLOY_BRANCH: "main", DEPLOY_INTERVAL: "30" }, restart_delay: 5000 },
  ],
};
