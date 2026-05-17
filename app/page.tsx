import Link from "next/link";

const stack = [
  "Java", "Golang", "MySQL", "DynamoDB", "Redis",
  "Apache Kafka", "Apache Flink", "Spring", "Go GIN",
  "AWS S3", "AWS SQS", "Protobuf", "Docker",
];


export default function Home() {
  return (
    <div className="flex flex-col gap-12">

      {/* Intro */}
      <div className="flex flex-col gap-4">
        <h1 className="text-xl font-medium tracking-tight text-muted">Merge Cop at CodeRabbit</h1>
        <div className="flex flex-col gap-4 text-base leading-7 text-muted max-w-prose">
          <p>
            Backend engineer by trade. I spend my days at{" "}
            <a
              href="https://coderabbit.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:text-muted transition-colors"
            >
              CodeRabbit
            </a>{" "}
            — we build AI code review tooling, hence the title. Previously at{" "}
            <a
              href="https://cred.club"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:text-muted transition-colors"
            >
              CRED
            </a>{" "}
            where I built RentPay and Bill Payments zero-to-one.
          </p>
          <p>
            Outside of work I travel solo — Japan, Singapore, Thailand, Dubai.
            Back home I ride motorbikes; I&apos;ve done multiple trips across South India.
          </p>
        </div>
        <Link
          href="/writing"
          className="text-sm text-foreground underline underline-offset-4 hover:text-muted transition-colors w-fit"
        >
          Read my writing →
        </Link>
      </div>

      {/* Stack */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xs font-medium tracking-widest uppercase text-muted">Stack</h2>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="text-sm px-3 py-1 rounded-full border border-border text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
