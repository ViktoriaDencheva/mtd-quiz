import type { Quiz } from './quizzes.ts'

export const SEED_QUIZZES: Quiz[] = [
  {
    slug: 'web-fundamentals',
    title: 'Web Fundamentals',
    topic: 'Web',
    color: 'peach',
    illustration: 'web',
    questions: [
      {
        text: 'Which HTML element is meant for the main navigation links of a page?',
        answers: ['<div class="menu">', '<nav>', '<section>', '<aside>'],
        correctIndex: 1,
        explanation:
          '<nav> marks a block of navigation links. Screen readers can list it as a landmark and jump straight to it.',
      },
      {
        text: 'In the CSS box model, what lies directly between the content and the border?',
        answers: ['Margin', 'Outline', 'Padding', 'Gap'],
        correctIndex: 2,
        explanation: 'Padding is the space inside the border, around the content. Margin is the space outside the border.',
      },
      {
        text: 'What does "box-sizing: border-box" change?',
        answers: [
          'The width also includes the margin',
          'The element gets a visible border',
          'The element becomes a flex container',
          'The width also includes padding and border',
        ],
        correctIndex: 3,
        explanation:
          'With border-box, width and height include padding and border, so a box with width: 200px stays 200px wide.',
      },
      {
        text: 'Which declaration creates a grid with three equal columns?',
        answers: [
          'grid-template-columns: repeat(3, 1fr);',
          'grid-template-rows: repeat(3, 1fr);',
          'grid-columns: 3;',
          'display: grid-3;',
        ],
        correctIndex: 0,
        explanation: '1fr is one part of the free space. repeat(3, 1fr) makes three columns that share the width equally.',
      },
      {
        text: 'Which JavaScript method returns the first element that matches a CSS selector?',
        answers: [
          'document.querySelectorAll()',
          'document.getElementsByClassName()',
          'document.querySelector()',
          'document.getElement()',
        ],
        correctIndex: 2,
        explanation:
          'querySelector() returns the first match or null. querySelectorAll() returns all matches as a NodeList.',
      },
      {
        text: 'Which of these is valid JSON?',
        answers: [
          '{ name: "Quiz", points: 10 }',
          '{ "name": "Quiz", "points": 10 }',
          "{ 'name': 'Quiz', 'points': 10 }",
          '{ "name": "Quiz", "points": 10, }',
        ],
        correctIndex: 1,
        explanation: 'JSON needs double quotes around keys and strings, and it does not allow a comma after the last item.',
      },
      {
        text: 'What is aria-label used for?',
        answers: [
          'It shows a tooltip when you hover over an element',
          'It translates the text of an element',
          'It checks if a form field is filled in',
          'It gives an element an accessible name when there is no visible text',
        ],
        correctIndex: 3,
        explanation:
          'aria-label is read by screen readers, e.g. for an icon button with only a ☰ symbol: aria-label="Open menu".',
      },
      {
        text: 'Which Git command saves your staged changes in the local history?',
        answers: ['git commit', 'git add', 'git push', 'git status'],
        correctIndex: 0,
        explanation: 'git add stages changes, git commit saves them in the local history, git push uploads them to GitHub.',
      },
    ],
  },
  {
    slug: 'user-experience-design',
    title: 'User Experience Design',
    topic: 'Design',
    color: 'lime',
    illustration: 'design',
    questions: [
      {
        text: 'In human-centred design, what happens after a prototype is built?',
        answers: [
          'It is released right away',
          'It is evaluated with users',
          'The research phase is closed for good',
          'The requirements are frozen',
        ],
        correctIndex: 1,
        explanation:
          'Human-centred design is iterative: understand, define, prototype, evaluate – and the results lead to the next round.',
      },
      {
        text: 'What does Nielsen’s heuristic "Visibility of system status" ask for?',
        answers: [
          'All features are visible on one screen',
          'A status bar at the top of every page',
          'The system keeps users informed with timely feedback',
          'A public page that shows if the server is online',
        ],
        correctIndex: 2,
        explanation: 'Users should always know what is going on, e.g. a spinner while loading or a message after saving.',
      },
      {
        text: 'According to Nielsen, how many users are usually enough for a small qualitative usability test?',
        answers: ['1', '5', '20', '50'],
        correctIndex: 1,
        explanation:
          'About 5 users already reveal most usability problems. It is better to test again with 5 more after fixing them.',
      },
      {
        text: 'What is a wireframe?',
        answers: [
          'A low-fidelity layout that shows structure and content, not the final look',
          'The final design with colours and images',
          'A description of a typical user',
          'A coded prototype that runs in the browser',
        ],
        correctIndex: 0,
        explanation: 'Wireframes focus on layout and hierarchy. Colours, images and details come later in the visual design.',
      },
      {
        text: 'What contrast ratio does WCAG AA require for normal body text?',
        answers: ['2:1', '3:1', '7:1', '4.5:1'],
        correctIndex: 3,
        explanation: 'AA needs 4.5:1 for normal text and 3:1 for large text. 7:1 is the stricter AAA level.',
      },
      {
        text: 'What is a heuristic evaluation?',
        answers: [
          'Users fill in a questionnaire after using the product',
          'Two versions are compared with real traffic',
          'Experts check the interface against a set of usability principles',
          'Users sort cards into groups to plan the navigation',
        ],
        correctIndex: 2,
        explanation:
          'A few experts go through the interface and note where it breaks principles like Nielsen’s 10 heuristics.',
      },
    ],
  },
  {
    slug: 'audio-video-technology-1',
    title: 'Audio/Video Technology I',
    topic: 'Media',
    color: 'lavender',
    illustration: 'media',
    questions: [
      {
        text: 'What does sampling mean when an analogue signal is digitised?',
        answers: [
          'Rounding each value to the nearest step',
          'Measuring the signal at regular time intervals',
          'Making the file smaller',
          'Turning a digital signal back into an analogue one',
        ],
        correctIndex: 1,
        explanation: 'Sampling takes a value at fixed points in time. The sample rate says how many values per second.',
      },
      {
        text: 'What does quantisation mean?',
        answers: [
          'Each sample value is mapped to one of a fixed number of levels',
          'The signal is measured at regular time intervals',
          'Several audio channels are mixed into one',
          'Noise is removed from the recording',
        ],
        correctIndex: 0,
        explanation: 'The bit depth decides how many levels there are. Rounding to these levels causes quantisation noise.',
      },
      {
        text: 'Human hearing goes up to about 20 kHz. What sample rate is needed at least to record it?',
        answers: ['10 kHz', '20 kHz', 'Just over 40 kHz', '80 kHz'],
        correctIndex: 2,
        explanation:
          'Nyquist–Shannon: the sample rate must be more than twice the highest frequency. That is why CDs use 44.1 kHz.',
      },
      {
        text: 'How many amplitude levels does 16-bit audio have?',
        answers: ['16', '256', '32,768', '65,536'],
        correctIndex: 3,
        explanation: '16 bits give 2¹⁶ = 65,536 possible values for each sample.',
      },
      {
        text: 'Which of these audio formats is lossy?',
        answers: ['WAV', 'MP3', 'FLAC', 'AIFF'],
        correctIndex: 1,
        explanation:
          'MP3 removes sounds we hardly hear to save space. WAV and AIFF are uncompressed, FLAC is compressed without loss.',
      },
      {
        text: 'What does the image sensor in a digital camera do?',
        answers: [
          'It turns electrical signals into light',
          'It turns sound into electrical signals',
          'It turns light into electrical signals',
          'It compresses the image to JPEG',
        ],
        correctIndex: 2,
        explanation: 'Each pixel of the sensor (CCD or CMOS) collects light and turns it into an electrical charge.',
      },
      {
        text: 'Compared with an 85 mm lens, an 18 mm lens on the same camera gives…',
        answers: ['a wider angle of view', 'a narrower angle of view', 'more zoom', 'always a sharper image'],
        correctIndex: 0,
        explanation: 'A shorter focal length shows more of the scene (wide angle). A longer one shows less but larger (tele).',
      },
      {
        text: 'Video codecs like H.264 save the most space by storing only the changes between frames. What is this called?',
        answers: ['Intra-frame compression', 'Interlacing', 'Lossless compression', 'Inter-frame compression'],
        correctIndex: 3,
        explanation:
          'Inter-frame (temporal) compression stores full key frames only now and then, and only differences in between.',
      },
    ],
  },
  {
    slug: 'motion-design',
    title: 'Motion Design',
    topic: 'Motion',
    color: 'lavender',
    illustration: 'motion',
    questions: [
      {
        text: 'Which animation principle makes a ball flatten when it hits the ground and stretch when it falls fast?',
        answers: ['Staging', 'Squash and stretch', 'Appeal', 'Solid drawing'],
        correctIndex: 1,
        explanation: 'Squash and stretch gives objects weight and flexibility. The volume should stay about the same.',
      },
      {
        text: 'What does "ease in and ease out" (slow in and slow out) mean?',
        answers: [
          'The motion has the same speed from start to end',
          'The object fades in and out',
          'The motion starts slowly, speeds up and slows down again before it stops',
          'The animation is played backwards at the end',
        ],
        correctIndex: 2,
        explanation: 'Real objects need time to speed up and slow down. Linear motion looks mechanical.',
      },
      {
        text: 'What is anticipation in animation?',
        answers: [
          'A small movement that prepares the main action',
          'Parts that keep moving after the main action stops',
          'Showing the action from a better camera angle',
          'Adding sound before the picture',
        ],
        correctIndex: 0,
        explanation: 'A character bends its knees before a jump. This prepares the viewer for what comes next.',
      },
      {
        text: 'What does a keyframe in After Effects store?',
        answers: [
          'A whole rendered frame of the video',
          'The value of a property at a specific point in time',
          'The name of a layer',
          'The frame rate of the composition',
        ],
        correctIndex: 1,
        explanation: 'You set keyframes for e.g. position or opacity. After Effects calculates the frames in between.',
      },
      {
        text: 'Why are vector graphics often used for motion graphics and explainer videos?',
        answers: [
          'They always have smaller files than video',
          'They can show photos more realistically',
          'They are the only format After Effects can import',
          'They can be scaled without losing quality',
        ],
        correctIndex: 3,
        explanation: 'Vectors are described by shapes and paths, not pixels, so they stay sharp when you scale them up.',
      },
      {
        text: 'How many frames does a 2-second animation at 25 fps have?',
        answers: ['25', '12', '50', '100'],
        correctIndex: 2,
        explanation: '25 frames per second × 2 seconds = 50 frames.',
      },
      {
        text: 'What does "follow-through and overlapping action" mean?',
        answers: [
          'Hair or clothes keep moving for a moment after the body stops',
          'Two animations are played at the same time on different layers',
          'The camera follows the character',
          'The animation repeats in a loop',
        ],
        correctIndex: 0,
        explanation: 'Loose parts move with a delay and settle after the main movement. This makes motion feel natural.',
      },
    ],
  },
  {
    slug: 'algorithmic-thinking',
    title: 'Algorithmic Thinking',
    topic: 'Programming',
    color: 'peach',
    illustration: 'algorithm',
    questions: [
      {
        text: 'What does information hiding (encapsulation) mean?',
        answers: [
          'Internal data of a class is hidden behind public methods',
          'Code is encrypted so nobody can read it',
          'Variables are deleted after use',
          'A class can only have one method',
        ],
        correctIndex: 0,
        explanation:
          'Fields are private and only reachable through methods. The class can change inside without breaking other code.',
      },
      {
        text: 'A class Dog extends a class Animal. What is this called?',
        answers: ['Composition', 'Inheritance', 'Polymorphism', 'Recursion'],
        correctIndex: 1,
        explanation: 'With inheritance, Dog takes over the fields and methods of Animal and can add or change some.',
      },
      {
        text: 'What is polymorphism?',
        answers: [
          'A class has many fields',
          'A method calls itself',
          'The same method call behaves differently depending on the actual class of the object',
          'A variable can change its name',
        ],
        correctIndex: 2,
        explanation: 'animal.makeSound() barks for a Dog and meows for a Cat. Which method runs is decided at run time.',
      },
      {
        text: 'What does an interface define?',
        answers: [
          'The fields and their starting values',
          'How the class looks on screen',
          'A finished implementation that every class uses',
          'Methods a class must have, without their implementation',
        ],
        correctIndex: 3,
        explanation: 'An interface is a contract. Every class that implements it has to provide those methods.',
      },
      {
        text: '"A car has an engine." Which concept fits best?',
        answers: ['Composition', 'Inheritance', 'Polymorphism', 'Generics'],
        correctIndex: 0,
        explanation: '"Has a" means composition: Car contains an Engine object. "Is a" (a car is a vehicle) means inheritance.',
      },
      {
        text: 'Which data structure is best for finding a value quickly by its key, e.g. a phone number by name?',
        answers: ['List', 'Stack', 'Map (dictionary)', 'Queue'],
        correctIndex: 2,
        explanation: 'A map stores key–value pairs. A hash map finds a key in about constant time, a list must search.',
      },
      {
        text: 'In a tree, what is a node without children called?',
        answers: ['Root', 'Leaf', 'Edge', 'Branch'],
        correctIndex: 1,
        explanation: 'The root is the top node, leaves are the nodes at the ends, edges connect the nodes.',
      },
      {
        text: 'What are generics, like List<String>, good for?',
        answers: [
          'They make the program run faster',
          'They turn every value into a string',
          'They let a class work with any type while staying type-safe',
          'They let a class inherit from several classes',
        ],
        correctIndex: 2,
        explanation: 'One List class works for every type, and the compiler still checks that only Strings go in.',
      },
    ],
  },
  {
    slug: 'modern-code',
    title: 'Modern Code',
    topic: 'Programming',
    color: 'lime',
    illustration: 'code',
    questions: [
      {
        text: 'Which loop always runs at least once?',
        answers: ['while', 'for', 'do-while', 'for-each'],
        correctIndex: 2,
        explanation: 'A do-while loop checks the condition only after the first run. The others check before.',
      },
      {
        text: 'What is the result of 7 % 3?',
        answers: ['1', '2', '0', '2.33'],
        correctIndex: 0,
        explanation: '% gives the remainder of the division: 7 = 2 × 3 + 1.',
      },
      {
        text: 'In C, Java and JavaScript, what is the index of the first element of an array?',
        answers: ['1', '0', '-1', 'It depends on the length'],
        correctIndex: 1,
        explanation: 'Arrays start at index 0, so the last element of an array with n elements is at index n − 1.',
      },
      {
        text: 'What does step-wise refinement mean?',
        answers: [
          'Running the program step by step in the debugger',
          'Making the code shorter after it works',
          'Testing every line on its own',
          'Breaking a problem into smaller sub-problems until each is easy to code',
        ],
        correctIndex: 3,
        explanation: 'You start with a rough plan and refine each step until it can be written directly as code.',
      },
      {
        text: 'Which data type fits best for a value that can only be true or false?',
        answers: ['int', 'string', 'float', 'boolean'],
        correctIndex: 3,
        explanation: 'A boolean has exactly two values. Conditions in if and while always result in a boolean.',
      },
      {
        text: 'A 2×3 matrix is multiplied with a vector with 3 rows (3×1). What size is the result?',
        answers: ['2×1', '3×2', '3×3', '1×2'],
        correctIndex: 0,
        explanation: '(2×3) · (3×1) = 2×1. The inner numbers must match, the outer numbers give the size of the result.',
      },
    ],
  },
]
