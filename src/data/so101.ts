import type { Section } from './projects'

// The SO-101 page: one entry per project, listed on the left. To add the next one, add an object to `chapters`.
// Numbers must match the so101-arm repo's README and results.

export type Chapter = {
  slug: string
  title: string
  date: string
  summary: string
  /** Full-width looping video under the title. */
  cover: { src: string; poster: string; caption: string }
  highlights?: { value: string; label: string }[]
  sections: { id: string; title: string; body: Section; /** Drawn figures shown under the text. */ charts?: ('loop' | 'jaw' | 'wrist')[] }[]
}

const m = (file: string) => `${import.meta.env.BASE_URL}media/so101-arm/${file}`

export const chapters: Chapter[] = [
  {
    slug: 'pen-in-mug',
    title: 'Vision-Guided Robotic Grasping',
    date: 'Dec 2026',
    summary: 'An ACT policy trained on 50 teleoperated demonstrations, combined with camera-based grasp planning and gripper feedback so the arm can detect a failed grasp and retry.',
    cover: { src: m('demos.mp4'), poster: m('demos.jpg'), caption: 'All 50 training demonstrations at once. Each one is stretched or shortened to the same length.' },
    highlights: [
      { value: '13 / 20', label: 'trials ended with the pen in the mug, 11 with no help' },
      { value: '50', label: 'demonstrations recorded by hand (25,766 frames)' },
      { value: '~33 ms', label: 'to predict a 100-step action chunk (3.3 s) on a MacBook Air M2' },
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
          text: ['The hardware is a pre-assembled Seeed Studio SO-101 kit with two arms and one USB camera. Each demonstration was recorded by moving the second arm by hand while the white arm copied it at 30 Hz. The pen was moved between recordings, and everything else stayed still, so the model had to look at the pen. Each frame stores one camera image, six joint positions and six joint targets.'],
          figures: [{ src: m('pen-map.jpg'), wide: true, maxWidth: 460, caption: 'The 50 starting positions of the pen, layered onto one photo.' }],
        },
      },
      {
        id: 'policy', title: 'Learned policy',
        body: {
          text: ['The policy is an Action Chunking Transformer (ACT). It maps one image and the current joint positions to the next 100 joint targets. The arm carries out 50 of them and then predicts again from a new image.'],
          table: {
            head: ['Setting', 'Value'],
            rows: [
              ['Input', '480 × 480 RGB image and 6 joint positions'],
              ['Output', '100 × 6 joint targets at 30 Hz'],
              ['Network', 'ResNet-18 backbone, 4 encoder layers, 1 decoder layer, width 512, 8 heads'],
              ['Size', '51.7 M parameters, including the VAE encoder used only in training'],
              ['Loss', 'L1 on the actions, plus KL with weight 10'],
              ['Training', 'AdamW, learning rate 1e-5, batch size 8, 100,000 steps on an NVIDIA L40S'],
              ['Final loss', 'about 0.055 (L1 about 0.054)'],
            ],
          },
          figures: [{ src: m('steps.jpg'), wide: true, caption: 'One trial from left to right. Look, reach, grip, lift, carry and release.' }],
        },
      },
      {
        id: 'grasp', title: 'Grasp planning',
        body: {
          text: ['The policy alone often closed the jaws just beside the pen. A geometric planner now makes the grab, and the policy carries the pen to the mug.'],
          figures: [{ src: m('vision.jpg'), wide: true, caption: 'Camera image, blue minus red after background removal, and the detected pen on a 50 mm table grid. The orange dot is the grip point. This pen measured 147 mm, and its real length is 149 mm.' }],
          parts: [
            {
              title: 'Finding the pen',
              bullets: [
                'The blue minus red channel is compared with its local median, thresholded and split into connected components. The principal axis of the longest thin component gives the two ends of the pen.',
                'A homography fitted on the demonstration grabs maps pixels to millimeters on the table. Its median error on held-out grabs is 4.5 mm.',
                'If the mug hides one end, that end is rebuilt from the known length of the pen.',
              ],
            },
            {
              title: 'Reaching it',
              bullets: [
                'Closed-form inverse kinematics solves the shoulder and elbow as a two-link arm (116 mm and 135 mm), with a 160 mm hand. The same model predicts jaw height with 1.6 mm of scatter over 49 grabs.',
                'The wrist roll turns the jaws across the pen, and the hand comes straight down in 5 mm steps. Paths that would press into the table are rejected.',
                'The hand did not land exactly where it was sent. The error is modeled as a linear function of table position and jaw direction, fitted on 56 grabs with Huber-weighted least squares. The median error on held-out grabs is about 5 mm.',
              ],
            },
          ],
        },
      },
      {
        id: 'recovery', title: 'Detecting a miss and retrying',
        charts: ['loop', 'jaw'],
        body: {
          text: ['The arm has no touch sensor, but the gripper motor reports its own angle. The pen stops the jaws at about 5°, and without it they close to about 3°. That difference is enough to tell a good grasp from a failed one.'],
          bullets: [
            'Empty: the jaws read 3.8° or less after a measured grab and lift.',
            'Dropped: the jaws fall below 3.6° for more than 8 frames (about 0.3 s) while carrying.',
            'Missed the mug: after release, the pen is still found on the table in most of 7 camera frames.',
            'Every retry aims at a slightly different point, so the arm does not repeat the same miss.',
          ],
        },
      },
      {
        id: 'control', title: 'Control and safety',
        body: {
          bullets: [
            'The control loop runs at 30 Hz and sends position targets to six Feetech servos over USB serial.',
            'Every target is clipped to the range seen in the demonstrations, and joint speed is capped at 60°/s.',
            'The motors run at half torque. The arm stops if a joint falls more than 20° behind its target for 0.5 s.',
            'A click on the second arm’s trigger stops the arm at any time.',
          ],
        },
      },
      {
        id: 'results', title: 'Results',
        body: {
          text: ['Each version was tested over 20 trials with the pen in a new place each time. Every result was checked against the recording, and a trial with any help counts as a miss.'],
          table: {
            head: ['Version', 'In the mug with no help', '95% interval'],
            rows: [
              ['ACT policy alone', '11 of 20 (55%)', '34–74%'],
              ['Planned grasp + ACT, first test', '9 of 20 (45%)', '26–66%'],
              ['Planned grasp + ACT, after five fixes', '11 of 20 (55%)', '34–74%'],
            ],
            caption: 'Wilson intervals. In the last test the pen ended up in the mug in 13 trials. In two of them it was moved by hand partway through.',
          },
          bullets: [
            'With 20 trials per version the intervals overlap, so these tests do not show that one version is better than another.',
            'The planner added recovery. In the last test, 3 of the 11 successes came after a miss or a drop that the arm fixed by itself.',
            'The other 8 successes needed one grab and took 16 to 19 seconds.',
          ],
        },
      },
      {
        id: 'failures', title: 'Failure analysis',
        charts: ['wrist'],
        body: {
          bullets: [
            'Pens tipped out of the mug. In all five cases the heavy cap was hanging outside. The camera now finds the cap from its color saturation, and the arm grips closer to it.',
            'The hand pushed the pen away. It was sliding forward 1 to 2 cm on the way down, so the descent is now a straight line.',
            'The pen spun out of the jaws. They were about 9° off square and closing hard, so the angle was corrected and the grip made slower and softer.',
            'Pens lying at a flat angle are the main failure left. They need more wrist roll than the limit allows, so the jaws close at an angle and the pen slips out.',
          ],
        },
      },
      {
        id: 'next', title: 'Next steps',
        body: { bullets: ['Extend the wrist roll limit for pens lying at a flat angle.', 'Record about 50 more demonstrations of the weak spots, retrain, and run a new 20-trial test.', 'Fine-tune a small vision-language-action model (SmolVLA) on the same data as a comparison.'] },
      },
    ],
  },
]
