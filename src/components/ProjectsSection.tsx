'use client';

const PROJECTS = [
  {
    title: 'PathshalaDB: Classroom Finder',
    description:
      'Mobile application to dynamically identify empty classrooms, eliminating conflicts caused by static timetables. Backend with Flask & Supabase SQL, secure role-based auth for Teachers and Students.',
    tags: ['React Native', 'Flask', 'Supabase', 'REST APIs'],
    date: 'FEB 2025',
    featured: true,
    link: 'https://github.com/soham555-maker',
  },
  {
    title: 'Churn Rate Prediction',
    description:
      'End-to-end ML pipeline with data cleaning, SMOTE balancing, and 5-fold cross-validation. Trained Decision Tree (78%), Random Forest (84%), XGBoost (83%), and ANN (77%) on 7,043 samples.',
    tags: ['Python', 'Scikit-learn', 'XGBoost', 'TensorFlow'],
    date: 'DEC 2025',
    link: 'https://github.com/soham555-maker',
  },
  {
    title: 'ProShopper E-Commerce',
    description:
      'Full-stack e-commerce platform with user auth, product listings, shopping cart, and automated billing. Frontend on Vercel, backend on Heroku, Cloudinary for images.',
    tags: ['MERN Stack', 'JWT', 'Cloudinary', 'Heroku'],
    date: 'DEC 2023',
    link: 'https://github.com/soham555-maker',
  },
];

export default function ProjectsSection() {
  return (
    <section id="work" className="py-32 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="mx-auto w-full" style={{ maxWidth: 1200 }}>
        {/* Header */}
        <div className="flex flex-col mb-16 md:mb-20">
          <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
            // 02. Projects
          </span>
          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">
            SELECTED_WORKS
          </h2>
          <div className="w-24 h-[2px] bg-signal-green mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Featured Project */}
          <div className="md:col-span-7 group cursor-pointer">
            <a href={PROJECTS[0].link} target="_blank" rel="noopener noreferrer">
              <div className="relative aspect-[16/10] bg-surface-low border border-outline-variant/10 overflow-hidden hover:border-signal-green/20 transition-all duration-500">
                {/* Gradient overlay pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-signal-green/10 via-surface-low to-surface-low" />
                <div className="absolute inset-0 grid-bg opacity-50" />
                
                {/* Floating code decoration */}
                <div className="absolute inset-0 flex items-center justify-center opacity-15 group-hover:opacity-30 transition-opacity duration-700">
                  <pre className="font-mono text-signal-green text-xs leading-relaxed transform scale-125">
{`class PathshalaDB {
  async findEmpty() {
    const rooms = await
      db.query(available);
    return rooms.filter(
      r => r.isOpen
    );
  }
}`}
                  </pre>
                </div>

                {/* Label */}
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span className="px-3 py-1 bg-signal-green text-black font-mono text-[10px] font-bold uppercase mb-3 inline-block tracking-tighter">
                    FEATURED_PROJECT
                  </span>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-white group-hover:text-signal-green transition-colors leading-tight">
                    {PROJECTS[0].title}
                  </h3>
                </div>
              </div>
              <p className="text-on-surface-variant text-sm mt-4 leading-relaxed max-w-lg">
                {PROJECTS[0].description}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {PROJECTS[0].tags.map(tag => (
                  <span key={tag} className="font-mono text-xs text-on-surface-variant hover:text-signal-green transition-colors">
                    / {tag}
                  </span>
                ))}
              </div>
            </a>
          </div>

          {/* Side Project */}
          <div className="md:col-span-5 bg-surface-low border border-outline-variant/10 p-8 md:p-10 flex flex-col justify-between group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            <div>
              <span className="font-mono text-xs text-signal-green">{PROJECTS[1].date}</span>
              <h3 className="text-xl md:text-2xl font-headline font-bold mt-4 mb-5">
                {PROJECTS[1].title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {PROJECTS[1].description}
              </p>
            </div>
            <div className="mt-10">
              <div className="flex flex-wrap gap-2 mb-6">
                {PROJECTS[1].tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-[10px] font-mono border border-outline-variant/20 text-on-surface-variant hover:border-signal-green/40 hover:text-signal-green transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={PROJECTS[1].link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-signal-green hover:underline"
              >
                REPO_ACCESS
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </div>
          </div>

          {/* Third Project - Wide */}
          <div className="md:col-span-12 bg-surface-low border border-outline-variant/10 p-8 md:p-10 flex flex-col md:flex-row gap-10 items-start md:items-center group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            {/* Code Preview */}
            <div className="w-full md:w-5/12 aspect-video bg-surface-lowest border border-outline-variant/10 overflow-hidden p-6 relative rounded-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
              <pre className="font-mono text-[10px] text-on-surface-variant leading-relaxed opacity-50 group-hover:opacity-90 transition-opacity">
{`const ProShopper = {
  auth: JWT.verify(token),
  cart: Cart.getItems(userId),
  billing: Billing.auto(cart),
  deploy: {
    frontend: "Vercel",
    backend: "Heroku",
    cdn: "Cloudinary"
  }
};`}
              </pre>
            </div>
            <div className="flex-1">
              <span className="font-mono text-xs text-signal-green mb-3 block uppercase tracking-widest">
                {PROJECTS[2].date}
              </span>
              <h3 className="text-2xl md:text-3xl font-headline font-bold mb-4">
                {PROJECTS[2].title}
              </h3>
              <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">
                {PROJECTS[2].description}
              </p>
              <div className="flex flex-wrap gap-3">
                {PROJECTS[2].tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono border border-outline-variant/20 px-3 py-1.5 uppercase hover:border-signal-green/50 hover:text-signal-green transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
