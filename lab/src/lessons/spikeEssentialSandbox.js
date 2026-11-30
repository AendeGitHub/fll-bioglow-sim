// The SPIKE Essential sandbox: no lessons and no checks, just the small hub. Any device on port A or B
// (motor, light matrix, colour sensor), a list of colour cards for the sensor, and Blocks or Python.

import * as B from '../engine/blockBuild.js';

export default {
  id: 'spike-essential-sandbox',
  icon: '🧪',
  title: { kk: 'SPIKE Essential · құмсалғыш', ru: 'SPIKE Essential · песочница', en: 'SPIKE Essential · sandbox' },
  steps: [
    {
      id: 'sandbox', kind: 'sandbox', sim: 'bench',
      title: { kk: 'SPIKE Essential құмсалғышы', ru: 'Песочница SPIKE Essential', en: 'SPIKE Essential sandbox' },
      starter: {
        blocks: B.program(B.esShow('smile', 'yellow'), B.esRun('A', 1, 1, 'rotations'), B.esGoTo('A', 90), B.wait(1), B.esFill('green')),
        python: "from essential import *\n\nshow_image('smile', 'yellow')\nmotor_run('A', 1)\nmotor_go_to('A', 90)\nwait(1)\nfill('green')\n",
      },
    },
  ],
};
