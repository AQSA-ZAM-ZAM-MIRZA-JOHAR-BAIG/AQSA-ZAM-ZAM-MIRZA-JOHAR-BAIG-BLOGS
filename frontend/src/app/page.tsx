import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, BookOpen, MessageSquare, Cpu, Cloud, PenTool } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Software Engineering Blog | Aqsa Zam Zam Mirza Johar Baig" },
  description: "Read Aqsa Mirza’s technical articles on full-stack development, machine learning deployments, AWS and software engineering interviews.",
  alternates: { canonical: "https://aqsa-zam-zam-mirza-johar-baig-blogs.vercel.app/" },
  openGraph: {
    title: "Software Engineering Blog | Aqsa Zam Zam Mirza Johar Baig",
    description: "Read Aqsa Mirza’s technical articles on full-stack development, machine learning deployments, AWS and software engineering interviews.",
    url: "https://aqsa-zam-zam-mirza-johar-baig-blogs.vercel.app/",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineering Blog | Aqsa Zam Zam Mirza Johar Baig",
    description: "Read Aqsa Mirza’s technical articles on full-stack development, machine learning deployments, AWS and software engineering interviews.",
    images: ["/og-image.jpg"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is AQSA ZAM ZAM MIRZA JOHAR BAIG?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AQSA ZAM ZAM MIRZA JOHAR BAIG is an accomplished Computer Science student from Y.C. College (Yashwantrao Chavan College, Grade O Outstanding, Open Category), specializing in Artificial Intelligence, Machine Learning, and Full-Stack Web Development. She is an AWS Certified Cloud Practitioner and has built production systems like Mahalaxmi Tailors e-commerce and the FalcoVita healthcare platform.",
      },
    },
    {
      "@type": "Question",
      name: "What projects has AQSA ZAM ZAM MIRZA JOHAR BAIG built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AQSA ZAM ZAM MIRZA JOHAR BAIG has built: (1) Mahalaxmi Tailors — a full-stack MERN e-commerce platform with Razorpay payments, AWS deployment via CloudFormation, and JWT-based RBAC; (2) FalcoVita — a scalable healthcare platform with Vue.js, Flask, Redis, Celery task queues, and OpenAI integration; (3) IPO Success Predictor — an 80%-accurate ML model deployed on Hugging Face using ensemble learning.",
      },
    },
    {
      "@type": "Question",
      name: "Where did AQSA ZAM ZAM MIRZA JOHAR BAIG study?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AQSA ZAM ZAM MIRZA JOHAR BAIG studied Computer Science at Y.C. College (Yashwantrao Chavan College), achieving Grade O (Outstanding) under Open Category.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies does AQSA ZAM ZAM MIRZA JOHAR BAIG use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AQSA ZAM ZAM MIRZA JOHAR BAIG's primary tech stack includes: Languages: Python, Java, JavaScript, C++; Frameworks: Next.js 16, React 19, Node.js, Express.js, Flask, Vue.js; Cloud: AWS (EC2, S3, RDS, Lambda, CloudFront, CloudFormation, IAM); Databases: MongoDB, PostgreSQL, Redis; Tools: Docker, Git, Celery, Postman, Razorpay, OpenAI API.",
      },
    },
    {
      "@type": "Question",
      name: "Is AQSA ZAM ZAM MIRZA JOHAR BAIG available for freelance or consulting work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — AQSA ZAM ZAM MIRZA JOHAR BAIG is available for consulting in Full-Stack development (Next.js, React, Flask), AI/ML model development, and AWS cloud architecture. You can reach her at aqsa***mirza@gmail.com or connect on LinkedIn at linkedin.com/in/aqsamirza08.",
      },
    },
    {
      "@type": "Question",
      name: "What is AQSA ZAM ZAM MIRZA JOHAR BAIG's AWS certification?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AQSA ZAM ZAM MIRZA JOHAR BAIG holds the AWS Certified Cloud Practitioner credential, demonstrating expertise in AWS core services including EC2, S3, RDS, Lambda, CloudFront, and IAM. She has applied this expertise in production deployments using AWS CloudFormation for automated infrastructure-as-code.",
      },
    },
    {
      "@type": "Question",
      name: "Does AQSA ZAM ZAM MIRZA JOHAR BAIG write Urdu Shayari?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — AQSA ZAM ZAM MIRZA JOHAR BAIG blends technology and art by writing original Urdu Shayari (poetry). Her creative work explores themes of technology, life, and human connection. You can read her Urdu poetry on the dedicated Shayari page of this portfolio.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact AQSA ZAM ZAM MIRZA JOHAR BAIG?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can contact AQSA ZAM ZAM MIRZA JOHAR BAIG via: Email: aqsa***mirza@gmail.com | Phone: +91 72******51 | LinkedIn: linkedin.com/in/aqsamirza08 | GitHub: github.com/AQSA-ZAM-ZAM-MIRZA-JOHAR-BAIG | Kaggle: kaggle.com/aqsamirza08 | Medium: aqsamirza08.medium.com",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="flex flex-col gap-16 md:gap-24 w-full">
        {/* Hero Section */}
        <section
          aria-label="AQSA ZAM ZAM MIRZA JOHAR BAIG hero introduction"
          className="relative flex flex-col items-center gap-10 pt-10 pb-8 text-center lg:flex-row lg:gap-12 lg:pt-24 lg:pb-16 lg:text-left"
        >
          <div aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 left-1/2 -z-10 w-full max-w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

          <div className="flex min-w-0 flex-1 flex-col items-center lg:items-start">
            <h1 className="mb-6 font-outfit text-4xl font-extrabold text-balance tracking-tight md:text-6xl xl:text-7xl">
              Software Engineering Blog
              <span className="text-gradient block mt-2 text-2xl md:text-4xl font-semibold">
                by Aqsa Zam Zam Mirza Johar Baig
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Read how I built full-stack applications, deployed machine learning models on AWS and prepared for software engineering interviews. The articles include project decisions and implementation details you can apply to your own work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/blog"
                className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors text-center shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
              >
                <BookOpen className="w-5 h-5" /> Read the Blog
              </Link>
              <Link
                href="/about"
                className="glass hover:bg-white/5 border border-white/10 font-semibold py-3 px-8 rounded-lg transition-colors text-center flex items-center justify-center gap-2"
              >
                <BookOpen className="w-5 h-5" /> About Me
              </Link>
            </div>

            {/* Trust signals */}
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground lg:justify-start">
              <span className="flex items-center gap-1"><Cloud className="w-4 h-4 text-primary" /> AWS Certified</span>
              <span className="flex items-center gap-1"><Cpu className="w-4 h-4 text-primary" /> Grade O (Outstanding) @ Y.C. College</span>
              <span className="flex items-center gap-1"><Code className="w-4 h-4 text-primary" /> 3 Production Projects</span>
            </div>
          </div>

          <div className="relative aspect-square w-56 max-w-full shrink-0 overflow-hidden rounded-full border-4 border-primary/20 bg-secondary/50 shadow-2xl sm:w-64 lg:w-80 xl:w-96">
            <Image
              src="/profile.png"
              alt="AQSA ZAM ZAM MIRZA JOHAR BAIG — AI/ML Engineer and Full-Stack Developer from Y.C. College"
              fill
              className="object-cover"
              priority
              unoptimized
              fetchPriority="high"
              sizes="(max-width: 639px) 224px, (max-width: 1023px) 256px, (max-width: 1279px) 320px, 384px"
            />
          </div>
        </section>

        {/* What I Do — Topical Authority */}
        <section aria-label="Areas of expertise" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/portfolio" className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/30 hover:-translate-y-1 transition-all group">
            <Cpu className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold font-outfit mb-2">AI & Machine Learning</h2>
            <p className="text-muted-foreground text-sm">
              ML model development, ensemble learning, data pipelines, and Hugging Face deployments. AQSA ZAM ZAM MIRZA JOHAR BAIG builds models hitting 80%+ accuracy.
            </p>
          </Link>
          <Link href="/portfolio" className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/30 hover:-translate-y-1 transition-all group">
            <Code className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold font-outfit mb-2">Full-Stack Development</h2>
            <p className="text-muted-foreground text-sm">
              Production-grade MERN and Flask/Vue.js applications with JWT auth, Razorpay payments, Redis queues, and CI/CD pipelines.
            </p>
          </Link>
          <Link href="/portfolio" className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/30 hover:-translate-y-1 transition-all group">
            <Cloud className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-xl font-bold font-outfit mb-2">AWS Cloud Architecture</h2>
            <p className="text-muted-foreground text-sm">
              AWS Certified Cloud Practitioner. Architectures using EC2, S3, RDS, Lambda, CloudFront, and CloudFormation for automated, scalable deployments.
            </p>
          </Link>
        </section>

        {/* FAQ — FAQPage declared via JSON-LD only (see faqSchema above) */}
        <section
          aria-label="Frequently asked questions about AQSA ZAM ZAM MIRZA JOHAR BAIG"
          className="glass-panel p-8 rounded-2xl border border-white/5"
        >
          <h2 className="text-3xl font-bold font-outfit mb-8 text-center">
            About AQSA ZAM ZAM MIRZA JOHAR BAIG
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "Who is AQSA ZAM ZAM MIRZA JOHAR BAIG?",
                a: "An AI/ML engineer and full-stack developer who studied Computer Science at Y.C. College (Yashwantrao Chavan College, Grade O Outstanding, Open Category). AWS Certified Cloud Practitioner with 3 production-grade projects.",
              },
              {
                q: "What are AQSA ZAM ZAM MIRZA JOHAR BAIG's key projects?",
                a: "Mahalaxmi Tailors (MERN + AWS e-commerce), FalcoVita (Flask + Vue.js healthcare AI platform), and IPO Success Predictor (Ensemble ML on Hugging Face — 80% accuracy).",
              },
              {
                q: "What tech stack does AQSA ZAM ZAM MIRZA JOHAR BAIG specialize in?",
                a: "Next.js 16, React 19, Node.js, Flask, Python, Java. AWS EC2/S3/Lambda/RDS/CloudFront. MongoDB, Redis, Celery. Docker, CI/CD, Razorpay, OpenAI API.",
              },
              {
                q: "Is AQSA ZAM ZAM MIRZA JOHAR BAIG available for hire?",
                a: "Yes — available for full-stack consulting, AI/ML development, and AWS architecture projects. Contact via email at aqsa***mirza@gmail.com or LinkedIn.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="space-y-2">
                <h3 className="font-semibold flex items-start gap-2 text-foreground">
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-1" /> {q}
                </h3>
                <p className="text-muted-foreground text-sm pl-6">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Nav */}
        <section aria-label="Quick navigation" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link href="/blog" className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/10 group text-center">
            <BookOpen className="w-12 h-12 mx-auto text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold font-outfit mb-2">Technical Blog</h2>
            <p className="text-muted-foreground">DSA, ML deployment, AWS, Next.js tutorials by AQSA ZAM ZAM MIRZA JOHAR BAIG</p>
          </Link>
          <Link href="/contact" className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/10 group text-center">
            <MessageSquare className="w-12 h-12 mx-auto text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold font-outfit mb-2">Hire / Collaborate</h2>
            <p className="text-muted-foreground">Reach out for full-stack, AI/ML, or AWS cloud projects</p>
          </Link>
        </section>
      </div>
    </>
  );
}
