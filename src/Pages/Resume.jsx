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
            Versatile Senior Java Full Stack Developer with 8+ years of experience designing, developing, and
            deploying scalable enterprise applications. Expert in Spring Boot microservices, AWS cloud
            architecture, and data integration (ETL). Proven ability to migrate and modernize legacy systems into
            secure, cloud-native environments using Docker, Terraform, and CI/CD pipelines. Adept at
            collaborating across teams to deliver performant, maintainable, and cloud-optimized software solutions.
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
            <p className="text-gray-400">Senior Java / Full-stack Developer · May 2024 – Present</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Designed and deployed Spring Boot microservices to AWS ECS and Fargate, integrating with API Gateway, Lambda, and Elastic Load Balancers.</Bullet>
            <Bullet>Built RESTful APIs for data-driven applications supporting enterprise workflows, ensuring security and scalability.</Bullet>
            <Bullet>Automated AWS infrastructure provisioning using Terraform and maintained environment consistency through GitLab Runner and CI/CD pipelines.</Bullet>
            <Bullet>Managed ETL processes for data migration from legacy flat-file systems to Oracle relational databases, improving data accessibility and performance.</Bullet>
            <Bullet>Configured VPCs, subnets, and routing for secure communication between services.</Bullet>
            <Bullet>Collaborated with QA teams to implement JUnit, SonarQube, and Jenkins testing pipelines, maintaining 90%+ code coverage.</Bullet>
            <Bullet>Provided mentorship and code reviews to junior developers on microservices design and AWS best practices.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: Spring Boot microservices, AWS, Relational Database, JUnit, SonarQube, Jenkins, Javascript, Typscript, React</p>
        </Card>

        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">Nexora Systems – Seattle, WA</h3>
            <p className="text-gray-400">Spring Boot / Full-stack Developer ·  Aug 2022 - Apr 2024</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Developed and maintained Java microservices with Spring Boot for distributed analytics systems.</Bullet>
            <Bullet>Implemented ETL pipelines for ingesting and transforming legacy data into relational stores (Oracle, PostgreSQL).</Bullet>
            <Bullet>Deployed cloud-native applications to AWS EC2 and EKS (Kubernetes) with Terraform for automated provisioning.</Bullet>
            <Bullet>Collaborated with DevOps engineers to optimize CI/CD workflows, cutting deployment time by 40%.</Bullet>
            <Bullet>Conducted performance tuning and debugging using AWS CloudWatch and X-Ray for observability.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: Java microservices, Spring Boot, ETL pipelines, AWS, X-Ray, React.js, TypeScript, Context APIs, Docker</p>
        </Card>

        <Card>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl font-semibold text-white">InnovaPath Labs – San Francisco, CA</h3>
            <p className="text-gray-400">Java & Data Integration Developer · Sep 2019 - Jul 2022</p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <Bullet>Developed backend Java Spring Boot APIs and AngularJS frontends for healthcare scheduling and compliance applications.</Bullet>
            <Bullet> Integrated ETL pipelines for migrating legacy operational data to relational databases, improving data reliability.</Bullet>
            <Bullet>Supported REST API development for inter-service communication and external data integrations.</Bullet>
            <Bullet>Assisted in migration from on-prem servers to AWS EC2, implementing infrastructure-as-code templates.</Bullet>
          </ul>
          <p className="text-gray-400 mt-3">Tech: Java Spring Boot, REST APIs, ETL pipelines, Relational Database, AWS, AngularJS</p>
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




