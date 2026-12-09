import { createBroker } from './index.mjs';
import { createDockerRunner } from './docker-runner.mjs';
import { createHermesRunner } from '../hermes/worker-runner.mjs';
import { reconcilePilotContainers } from './reconcile.mjs';

const secret = process.env.MUSE_BROKER_TOKEN;
const image = process.env.MUSE_BRIDGE_IMAGE_ID;
if (!secret || secret.length < 32 || !image || !process.env.MUSE_PILOT_MEMBER_ID) throw new Error('broker secret, image ID and pilot member required');
const taskRunner = process.env.MUSE_HERMES_IMAGE_ID && process.env.MUSE_MEMBER_OPENAI_KEY
  ? createHermesRunner({ image: process.env.MUSE_HERMES_IMAGE_ID, inferenceKey: process.env.MUSE_MEMBER_OPENAI_KEY })
  : null;
const broker = createBroker({ secret, runner: createDockerRunner({ image }), taskRunner, maxTenants: 1, idleMs: 300000, pilotMemberId: process.env.MUSE_PILOT_MEMBER_ID });
await reconcilePilotContainers();
broker.server.listen(8788, '0.0.0.0');
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => {
  void broker.close().then(() => process.exit(0));
});
