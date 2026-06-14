import { useState } from "react";
import { FitnessForm, FitnessData } from "@/components/FitnessForm";
import { AnalysisResults, AnalysisResult } from "@/components/AnalysisResults";
import { Leaf } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (data: FitnessData) => {
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-fitness`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to analyze");
      }

      const analysisResult = await response.json();
      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to analyze. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-soft">
      {/* Header */}
      <header className="py-6 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-center gap-2">
          <div className="p-2 gradient-fresh rounded-xl shadow-soft">
            <Leaf className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">FitBalance</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pb-12">
        <div className="max-w-lg mx-auto space-y-8">
          {/* Intro Text */}
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              Track your fitness, sleep, and diet to get personalized AI recommendations.
            </p>
          </div>

          {/* Form Card */}
          <div className="card-elevated p-6">
            <FitnessForm onSubmit={handleAnalyze} isLoading={isLoading} />
          </div>

          {/* Results Section */}
          {result && (
            <div className="pt-4">
              <AnalysisResults result={result} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
