import type { Section } from './projects'

// The SO-101 page: one entry per project, listed on the left. To add the next one, add an object to `chapters`.
// Numbers must match the so101-arm repo's README and results.

export type Chapter = {
  slug: string
  title: string
  date: string
  summary: string
  highlights?: { value: string; label: string }[]
  sections: { id: string; title: string; body: Section }[]
}

const m = (file: string) => `${import.meta.env.BASE_URL}media/so101-arm/${file}`

export const chapters: Chapter[] = [
  {
    slug: 'pen-in-mug',
    title: 'Pen in a mug',
    date: 'Dec 2026',
    summary: 'The arm learned to pick up a pen and drop it in a mug from 50 demonstrations. It then gained a way to notice a miss, look again and retry.',
    highlights: [
      { value: '13 / 20', label: 'trials ended with the pen in the mug, 11 with no help' },
      { value: '50', label: 'demonstrations recorded by hand (25,766 frames)' },
      { value: '~33 ms', label: 'to plan the next 3.3 s of motion on a laptop' },
    ],
    sections: [
      {
        id: 'demo', title: 'Demo',
        body: {
          videos: [
            { src: m('solo.mp4'), poster: m('solo.jpg'), caption: 'A trial from the last test, with nobody touching the arm. 2x speed.' },
            { src: m('recovery.mp4'), poster: m('recovery.jpg'), caption: 'The pen slips out of the jaws. The arm notices, looks again, and gets it into the mug on the second grab. 2x speed.' },
          ],
        },
      },
      {
        id: 'method', title: 'Method',
        body: {
          bullets: [
            'Demonstrations: 50 examples recorded by moving the leader arm by hand, with the pen in a new spot each time. Each frame stores one camera image, six joint positions and six joint targets.',
            'Policy: an ACT model trained for 100,000 steps on an NVIDIA L40S. It plans 100 moves from the image and joint positions, carries out 50, then looks again.',
            'Measured grab: the camera finds the pen on the table and inverse kinematics places the jaws across it. The learned policy then carries the pen to the mug.',
            'Retry: the jaws stop at about 5° on the pen and about 2° on nothing, so the arm can tell when it missed. It folds back, takes new pictures and tries again.',
            'Safety: speed is capped at 60°/s, the motors run at half torque, and the arm stops if it is blocked.',
          ],
        },
      },
      {
        id: 'results', title: 'Results',
        body: {
          text: ['Each version was tested over 20 trials, and every result was checked against the recording.'],
          table: {
            head: ['Version', 'In the mug with no help'],
            rows: [
              ['Learned policy alone', '11 of 20'],
              ['Measured grab, first test', '9 of 20'],
              ['Measured grab, after five fixes', '11 of 20'],
            ],
            caption: 'In the last test the pen ended up in the mug in 13 trials. In two of them it was moved by hand partway through.',
          },
          bullets: [
            'The measured grab has not yet scored higher than the learned policy alone. What it added is recovery, since 3 of the 11 successes came after a miss or a drop that the arm fixed by itself.',
            'Most successes needed one grab and took about 16 to 19 seconds.',
          ],
        },
      },
      {
        id: 'failures', title: 'What failed and why',
        body: {
          bullets: [
            'Pens tipped out of the mug. In all five cases the heavy cap was hanging outside, so the camera now finds the cap and the arm grips closer to it.',
            'The hand pushed the pen away. It was sliding forward 1 to 2 cm on the way down, so it now comes straight down.',
            'The hand landed in the wrong place. The error changed across the table, so a correction was fitted on 56 grabs, with a median error of about 5 mm on grabs left out of the fit.',
            'Pens lying at a flat angle are still hard. With the wrist turned to its set limit, 2 of 9 grabs held, compared with 12 of 12 at every other angle.',
          ],
        },
      },
      {
        id: 'next', title: 'Next steps',
        body: { bullets: ['Let the wrist turn further for pens lying at a flat angle.', 'Record about 50 more demonstrations of the weak spots, retrain, and run a new 20-trial test.'] },
      },
    ],
  },
  {
    slug: 'setup-and-teleoperation',
    title: 'Setup and teleoperation',
    date: 'Dec 2026',
    summary: 'Both arms calibrated, and the white follower arm copying the black leader arm as it is moved by hand.',
    highlights: [
      { value: '30 Hz', label: 'control loop, with 0 late steps in 5,400' },
      { value: '0.5–2.2°', label: 'median gap between the two arms, by joint (90 s run)' },
      { value: '12', label: 'motors checked and calibrated across two arms' },
    ],
    sections: [
      {
        id: 'demo', title: 'Demo',
        body: { videos: [{ src: m('teleop.mp4'), poster: m('teleop.jpg'), caption: 'One of the 50 demonstrations. The leader arm is being moved by hand, out of view.' }] },
      },
      {
        id: 'method', title: 'Method',
        body: {
          bullets: [
            'Hardware: a pre-assembled Seeed Studio SO-101 kit with a leader arm on 5 V, a follower arm on 12 V, and one USB camera.',
            'Motor check: a script reads the position, voltage and temperature of every motor without moving it.',
            'Calibration: each joint is moved from end to end so that both arms share the same angles.',
            'Teleoperation: the follower reads the leader’s joints 30 times a second and follows them under a speed limit.',
          ],
        },
      },
      {
        id: 'failures', title: 'What was learned',
        body: {
          bullets: [
            'After power-up, every follower motor had a stored target of 0. Switching the motors on could have swung the arm hard, so the program first sets each target to the present position.',
            'On fast moves the follower fell up to 81° behind because of the speed limit.',
          ],
        },
      },
    ],
  },
]
