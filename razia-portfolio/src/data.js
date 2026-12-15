export const nav = ['About', 'Skills', 'Projects', 'Process', 'Education', 'Contact']

export const skills = [
  { title: 'Programming', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'CMS', items: ['WordPress'] },
  { title: 'Graphic Design', items: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Canva'] },
  { title: 'Digital Marketing', items: ['SEO', 'Google Analytics', 'Google Ads', 'HubSpot','Canva','Capcut'] },
  { title: 'Other', items: ['Microsoft Office'] },
]

export const projects = [
  { title: 'Afghan Gift Website', type: 'dev', tech: ['WordPress'], mark: 'Wp',
    image: '/projects/afghan-gift.jpg',
    desc: 'An online storefront presenting traditional Afghan gifts, with a clear product catalogue, simple navigation and a layout that works on phones.',
      behance: 'https://www.behance.net/raziaishaqzai' },
  { title: 'Explore World Travel Website', type: 'dev', tech: ['React', 'CSS'], mark: 'Re',
    image: '/projects/travel.jpg',
    desc: 'A component-based travel website with destination sections and a responsive layout, built to practise React structure and reusable UI.',
    github: 'https://github.com/raziaishaqzai-droid?tab=repositories', demo: 'https://travel-website-4e4b.vercel.app/' },
  { title: 'Coffee Website', type: 'dev', tech: ['HTML', 'CSS', 'JavaScript'], mark: 'Js',
    image: '/projects/coffee.jpg',
    desc: 'A coffee shop landing page with a menu section, interactive elements and a warm visual style, written in plain front-end code.',
    github: 'https://github.com/raziaishaqzai-droid?tab=repositories', demo: ' https://javascript-project-taupe-ten.vercel.app/' },

  { title: 'Restaurant Website', type: 'dev', tech: ['HTML', 'CSS'], mark: 'Ht',
    image: '/projects/restaurant.jpg',
    desc: 'A restaurant website with menu, about and contact sections, focused on clean semantic markup and responsive styling.',
    github: 'https://github.com/raziaishaqzai-droid?tab=repositories', demo: 'https://html-project-bk8y.vercel.app/' },
  { title: 'HTML & CSS Practice Projects', type: 'dev', tech: ['HTML', 'CSS'], mark: '</>',
    image: '/projects/html-css.jpg',
    desc: 'A collection of exercises covering layouts, Flexbox, Grid, forms and responsive design, used to build a strong front-end foundation.',
    github: 'https://github.com/raziaishaqzai-droid?tab=repositories', demo: 'https://css-2nd-project.vercel.app/' },



  { title: 'English Alphabet Book', type: 'design', tech: ['Adobe Illustrator'], mark: 'Ai',
    image: '/projects/alphabet-book.jpg',
    desc: 'An illustrated alphabet book for young learners, with vector artwork and a consistent colour system across every page.',
    behance: 'https://www.behance.net/raziaishaqzai' },
  { title: 'Dari Alphabet Flash Cards', type: 'design', tech: ['Adobe Photoshop'], mark: 'Ps',
    image: '/projects/flash-cards.jpg',
    desc: 'Printable flash cards that help children learn the Dari alphabet, combining bold lettering with friendly imagery.',
    behance: 'https://www.behance.net/raziaishaqzai' },
  { title: 'Graphic Design Collection', type: 'design', tech: ['Posters', 'Banners', 'Book Covers', 'Business Cards'], mark: 'Gd',
    image: '/projects/graphic-collection.jpg',
    desc: 'A selection of print and digital work: posters, banners, book covers, business cards.',
    behance: 'https://www.behance.net/raziaishaqzai' },
]
export const education = [
  { title: 'Bachelor of Computer Science', place: 'University of the People', date: '2024 – Present' },
  { title: 'Bachelor of Computer Science', place: 'Indira Gandhi National Open University (IGNOU)', date: '2025 – Present' },
  { title: 'English Language Diploma', place: 'Kabul Center', date: 'Completed 2022' },
  { title: 'High School Diploma', place: 'Niswan Wahdat High School', date: 'Graduated 2019' },
]

export const certifications = [
  { name: 'Digital Marketing', year: 2026 },
  { name: 'Web Design', year: 2026 },
  { name: 'Graphic Design', year: 2025 },
  { name: 'Microsoft Office', year: 2025 },
  { name: "Women's Leadership Development", year: 2019 },
]

export const languages = [
  { name: 'Pashto', level: 'Native', pct: 100 },
  { name: 'Dari', level: 'Native', pct: 100 },
  { name: 'English', level: 'Advanced', pct: 80 },
]

// TODO: replace '#' and the email with your real links.
export const contact = [
  { label: 'Email', value: 'raziaishaqzai@gmail.com', href: 'https://mail.google.com/mail/?view=cm&to=raziaishaqzai@gmail.com' },
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/razia-ishaqzai-156b10299/', href: 'https://www.linkedin.com/in/razia-ishaqzai-156b10299/' },
  { label: 'GitHub', value: 'https://github.com/raziaishaqzai-droid?tab=repositories', href: 'https://github.com/raziaishaqzai-droid?tab=repositories' },
  { label: 'Behance', value: 'https://www.behance.net/raziaishaqzai', href: 'https://www.behance.net/raziaishaqzai' },
  { label: 'Location', value: 'Kabul, Afghanistan' },
]

// Skill levels are estimates: adjust them to match your own experience.
export const expertise = [
  { name: 'HTML / CSS', pct: 90 },
  { name: 'WordPress', pct: 85 },
  { name: 'Photoshop / Illustrator', pct: 85 },
  { name: 'JavaScript', pct: 80 },
  { name: 'SEO / Digital Marketing', pct: 75 },
  { name: 'React', pct: 75 },
]

export const process = [
  { t: 'Discover', d: 'Understanding goals, audience and project scope.', i: '⌕' },
  { t: 'Plan', d: 'Sitemap, wireframes and content structure.', i: '☰' },
  { t: 'Design', d: 'Layouts, colour and typography in Adobe tools.', i: '✎' },
  { t: 'Develop', d: 'Clean, responsive code in React or WordPress.', i: '</>' },
  { t: 'Test', d: 'Checking devices, browsers and performance.', i: '✓' },
  { t: 'Launch', d: 'Publishing the site and fixing final details.', i: '➚' },
]

export const numbers = [['8', 'Projects'], ['5', 'Certifications'], ['2', 'Bachelor degrees'], ['3', 'Languages']]
