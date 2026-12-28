import type { Section } from './projects'

// The SO-101 page: one entry per project, listed on the left. To add the next one, add an object to `chapters`.
// Numbers must match the so101-arm repo's README and results.

export type Chapter = {
  slug: string
  title: string
  date: string
  summary: string
  highlights?: { value: string; label: string }[]
  sections: { id: string; title: string; body: Section; /** Adds the jaw angle chart under the text. */ jawChart?: boolean }[]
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
        id: 'demonstrations', title: '50 demonstrations',
        body: {
          text: ['Each demonstration was recorded by moving a second arm by hand while the white arm copied it at 30 Hz. The pen was moved between recordings, and everything else stayed still, so the model had to look at the pen. Each frame stores one camera image, six joint positions and six joint targets.'],
          videos: [{ src: m('demos.mp4'), poster: m('demos.jpg'), loop: true, caption: 'All 50 demonstrations at once. Each one is stretched or shortened to the same length.' }],
          figures: [{ src: m('pen-map.jpg'), wide: true, caption: 'Every starting position of the pen, with all 50 first images layered into one.' }],
        },
      },
      {
        id: 'method', title: 'Method',
        body: {
          figures: [{ src: m('steps.jpg'), wide: true, caption: 'One trial from left to right. Look, reach, grip, lift, carry and release.' }],
          bullets: [
            'Hardware: a pre-assembled Seeed Studio SO-101 kit with two arms and one USB camera.',
            'Policy: an ACT model trained for 100,000 steps on an NVIDIA L40S. It plans 100 moves from the image and joint positions, carries out 50, then looks again.',
            'Measured grab: the camera finds the pen on the table and inverse kinematics places the jaws across it. The learned policy then carries the pen to the mug.',
            'Safety: speed is capped at 60°/s, the motors run at half torque, and the arm stops if it is blocked.',
          ],
        },
      },
      {
        id: 'noticing-a-miss', title: 'Noticing a miss',
        jawChart: true,
        body: { text: ['The arm has no touch sensor, but the gripper motor reports its own angle. When the jaws close on the pen, the pen stops them at about 5°. When the pen slips out, they keep closing. The arm uses this to notice a miss, fold back, take new pictures and try again.'] },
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
]
