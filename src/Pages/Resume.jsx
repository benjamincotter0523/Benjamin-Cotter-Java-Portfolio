import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

// eslint-disable-next-line react/prop-types
const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-8">
    <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]" data-aos="zoom-in-up">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 text-gray-400 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="150">
        {subtitle}
      </p>
    )}
  </div>
)

// eslint-disable-next-line react/prop-types
const Card = ({ children }) => (
  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-white/10" data-aos="fade-up">
    {children}
  </div>
)

// eslint-disable-next-line react/prop-types
const Bullet = ({ children }) => (
  <li className="text-gray-300 leading-relaxed">{children}</li>
)

export default function Resume() {
  useEffect(() => {
    AOS.init({ once: false })
  }, [])

  return (
    <section id="Resume" className="px-[5%] sm:px-[5%] lg:px-[10%] py-16">
      <SectionHeader
        title="Resume"
        subtitle="Benjamin Cotter — Senior Software Engineer | Full-stack | Front End Solutions Architect"
      />

      {/* Summary */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <Card>
          <h3 className="text-xl font-semibold text-white mb-3">Summary</h3>
          <p className="text-gray-300 leading-relaxed">
            Accomplished .NET Developer with 8+ years of experience designing and developing high-performance, scalable web applications using .NET Core, React.js, Angular, and C#.
            Proven expertise in building Full-stack healthcare and enterprise solutions with a focus on performance, maintainability, and clean architecture. Strong collaborator skilled in Agile delivery, CI/CD pipelines, and cloud deployment.
          </p>
        </Card>
      </div>

      {/* Skills */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <Card>
          <h3 className="text-xl font-semibold text-white mb-4">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-white font-medium mb-2">Programming Languages</h4>
              <p className="text-gray-300">TypeScript, JavaScript, Python, Go, PHP, C#</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Front-End</h4>
              <p className="text-gray-300">React, Next.js, Angular, Vue, Redux, Nuxt.js, Tailwind CSS, Material UI, AntD, D3.js, RxJS, PrimeVue, HTML5, CSS3, Bootstrap, jQuery, Webpack, Vite</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Back-End</h4>
              <p className="text-gray-300">Node.js, Express.js, NestJS, Django, Flask, FastAPI, Laravel, Kafka, Golang, Ruby on Rails, JavaSpring, Spring Boot, ASP.NET</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Database & Storage</h4>
              <p className="text-gray-300">PostgreSQL, MySQL, MongoDB, Redis, DynamoDB, Elasticsearch, Snowflake</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Cloud & DevOps</h4>
              <p className="text-gray-300">AWS (EKS/ECS, Lambda, S3, CloudFront), Kubernetes, Terraform, Docker, Azure, GCP, Jenkins, GitLab CI/CD, GitHub Actions, CircleCI, Apache, Firebase, Supabase</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">APIs & Integrations</h4>
              <p className="text-gray-300">GraphQL, WebSockets, RESTful APIs, Stripe API, PayPal API, Algolia, OAuth, Swagger</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Testing & Tools</h4>
              <p className="text-gray-300">Jest, Vitest, Mocha, Cypress, Playwright, PHPUnit, ESLint, Babel, Git, Jira</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-2">Other</h4>
              <p className="text-gray-300">Agile/Scrum, System Design, Microservices, Technical Documentation, Data Analytics, Financial Modeling, Responsive Design, Code Review, Google Chrome Extension</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Experience */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">Crestwave Technologies – Austin, TX</h3>
            <p className="text-gray-400">Senior .NET / Full-stack Developer · May 2024 – Present</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Led Full-stack development of enterprise healthcare and analytics platforms using .NET Core (C#) for backend APIs and React.js/Angular 14 for modern frontends.</Bullet>
            <Bullet>Designed and implemented RESTful API services integrated with SQL Server and Azure for secure, performant data access.</Bullet>
            <Bullet>Developed reusable UI components in React.js leveraging TypeScript, Redux, and React Hooks, improving front-end efficiency by 25%.</Bullet>
            <Bullet>Created and maintained Angular 14 modules for form validation, routing, and state management in hybrid web environments.</Bullet>
            <Bullet>Integrated backend APIs with authentication/authorization layers (JWT, OAuth2).</Bullet>
            <Bullet>Participated in code reviews, unit testing (xUnit, Jest), and performance tuning, reducing load times and improving scalability.</Bullet>
            <Bullet>Collaborated with designers and QA teams in Agile sprints, using Azure DevOps and Git for version control and CI/CD automation.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: .NET Core, C#, React.js, Angular 14, RESTful API, SQL, Azure, TypeScript, xUnit, Jest</p>
        </Card>

        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">Nexora Systems – Seattle, WA</h3>
            <p className="text-gray-400">Full Stack Developer (.NET / Frontend) ·  Aug 2022 - Apr 2024</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Developed and optimized data-driven .NET Core web APIs to support healthcare and analytics dashboards.</Bullet>
            <Bullet>Built interactive React.js frontends for high-volume users, implementing lazy loading, context APIs, and accessibility improvements.</Bullet>
            <Bullet>Designed modular MVC components integrated with backend microservices and distributed systems.</Bullet>
            <Bullet>Implemented CI/CD pipelines using GitHub Actions and Azure Pipelines for automated builds and deployments.</Bullet>
            <Bullet>Worked closely with QA to introduce automated regression tests and SonarQube code-quality metrics.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: .NET Core, C#, React.js, TypeScript, Context APIs, MVC Components, Docker</p>
        </Card>

        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">InnovaPath Labs – San Francisco, CA</h3>
            <p className="text-gray-400">Full Stack Developer (Frontend & .NET MVC) · Sep 2019 - Jul 2022</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Built .NET MVC applications and AngularJS dashboards for healthcare service management.</Bullet>
            <Bullet>Designed responsive UI/UX interfaces in HTML5, CSS3, improving accessibility compliance (WCAG 2.1).</Bullet>
            <Bullet>Integrated backend REST APIs for employee scheduling, reporting, and data visualization.</Bullet>
            <Bullet>Maintained and upgraded legacy .NET Framework apps to .NET Core environments.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: .NET Core, REST APIs, UI/UX, HTML5, CSS3, JavaScript</p>
        </Card>

        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">Robinhood – Menlo Park, CA</h3>
            <p className="text-gray-400">Frontend Developer · Jul 2017 - Aug 2019</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Contributed to the development of a modern Single-Page Application (SPA) using React, Redux, and ES6, creating dynamic, responsive user interfaces that improved usability and visual consistency.</Bullet>
            <Bullet>Built interactive components with Angular 5 and integrated RESTful APIs, ensuring smooth data exchange and enhanced application reliability.</Bullet>
            <Bullet>Applied SASS and modular CSS techniques to maintain consistent styling and improve front-end scalability across multiple pages.</Bullet>
            <Bullet>Participated in performance optimization efforts, including image compression, lazy loading, and JavaScript/CSS minification, resulting in faster page load speeds and better user experience.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: React, Angular, Redux, CSS, SASS, SPA, RESTful APIs</p>
        </Card>
      </div>

      {/* Education */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
            <h3 className="text-xl font-semibold text-white mb-2">Education</h3>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <p className="text-white">University of San Francisco – San Francisco, CA</p>
              <p className="text-gray-400">Aug 2013 - May 2017</p>
            </div>
            <p className="text-gray-300 mt-1">Bachelor of Computer Science</p>
        </Card>
      </div>
    </section>
  )
}




