import { useRef } from "react";
import {
  UploadCloud,
  ChartNoAxesCombined,
  ArrowRight,
  FileSpreadsheet,
  Database,
  ShieldCheck,
  ChartColumn,
} from "lucide-react";

interface WelcomeScreenProps {
  onFileSelect: (file: File) => void;
}

function WelcomeScreen({ onFileSelect }: WelcomeScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    {
      icon: FileSpreadsheet,
      title: "Upload Data",
      description: "Import your business data using a CSV file.",
    },
    {
      icon: Database,
      title: "Process Data",
      description: "Clean and organize your business records.",
    },
    {
      icon: ChartColumn,
      title: "Analyze Performance",
      description: "Explore key metrics and business performance.",
    },
    {
      icon: ShieldCheck,
      title: "Review Data Quality",
      description: "Identify missing values and duplicate records.",
    },
  ];

  return (
    <div className="space-y-10">

      {/* Hero Section */}
      <section className="overflow-hidden rounded-3xl border border-border bg-white">

        <div className="grid items-center gap-10 p-6 sm:p-10 xl:grid-cols-2">

          {/* Introduction */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-primary">
              <ChartNoAxesCombined size={16} />
              Intelligent Business Analytics
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
              Turn your business data into{" "}
              <span className="text-primary">
                meaningful insights.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
              Upload your dataset, understand business
              performance, and explore meaningful analytics
              through a simple and intuitive workspace.
            </p>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Get Started
              <ArrowRight size={18} />
            </button>

            <p className="mt-4 text-xs text-text-secondary">
              No account required. Start with a CSV file.
            </p>
          </div>

          {/* Upload Section */}
          <div className="rounded-2xl border border-border bg-background p-6">

            <h2 className="text-lg font-semibold">
              Upload your dataset
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Select a CSV file to get started.
            </p>

            <div className="mt-5 flex flex-col items-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center">

              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-primary">
                <UploadCloud size={32} />
              </div>

              <h3 className="font-semibold">
                Choose your CSV file
              </h3>

              <p className="mt-2 text-sm text-text-secondary">
                Browse files from your computer.
              </p>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-hover"
              >
                Browse Files
              </button>

              <p className="mt-4 text-xs text-text-secondary">
                Supported format: CSV
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (file) {
                    onFileSelect(file);
                  }

                  event.target.value = "";
                }}
              />

            </div>

            <p className="mt-4 text-center text-xs text-text-secondary">
              Currently supports salon booking datasets.
            </p>

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            How it works
          </h2>

          <p className="mt-2 text-sm text-text-secondary">
            From raw data to business insights in four simple steps.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-border bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary">
                  <step.icon size={24} />
                </div>

                <span className="text-sm font-semibold text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-5 font-semibold">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </article>
          ))}

        </div>
      </section>

    </div>
  );
}

export default WelcomeScreen;