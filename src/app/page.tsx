"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle } from "lucide-react";

type BmiInfo = {
  category: string;
  className: string;
};

const getBmiInfo = (bmi: number): BmiInfo => {
  if (bmi < 18.5) {
    return { category: "Underweight", className: "text-info" };
  } else if (bmi < 25) {
    return { category: "Normal weight", className: "text-success" };
  } else if (bmi < 30) {
    return { category: "Overweight", className: "text-warning" };
  } else {
    return { category: "Obese", className: "text-destructive" };
  }
};

export default function Home() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiInfo, setBmiInfo] = useState<BmiInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setError("Please enter valid positive numbers for weight and height.");
      setBmi(null);
      setBmiInfo(null);
      return;
    }

    setError(null);
    const heightInMeters = h / 100;
    const bmiValue = w / (heightInMeters * heightInMeters);
    setBmi(bmiValue);
    setBmiInfo(getBmiInfo(bmiValue));
  };

  const handleReset = () => {
    setWeight("");
    setHeight("");
    setBmi(null);
    setBmiInfo(null);
    setError(null);
  };

  const tips = [
    {
      range: "Below 18.5",
      description: "Indicates you may be underweight. It's a good idea to consult a healthcare provider.",
    },
    {
      range: "18.5 - 24.9",
      description: "Falls within the healthy weight range for most adults. Keep up the good work!",
    },
    {
      range: "25.0 and above",
      description: "Suggests you may be overweight or obese. Lifestyle changes and medical advice can be beneficial.",
    },
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 md:p-6">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center">
          <h1 className="text-4xl font-bold font-headline text-primary">
            MetricShift
          </h1>
          <p className="text-muted-foreground">Your friendly BMI Calculator</p>
        </header>

        {!bmi ? (
          <Card className="shadow-lg">
            <form onSubmit={handleCalculate}>
              <CardHeader>
                <CardTitle>Enter Your Details</CardTitle>
                <CardDescription>
                  Enter your weight in kilograms and height in centimeters.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="e.g., 70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    aria-label="Weight in kilograms"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="e.g., 175"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                    aria-label="Height in centimeters"
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full" size="lg">
                  Calculate BMI
                </Button>
              </CardFooter>
            </form>
          </Card>
        ) : (
          <Card className="text-center shadow-lg animate-in fade-in zoom-in-95">
            <CardHeader>
              <CardTitle>Your Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-6xl font-bold text-primary">
                {bmi.toFixed(1)}
              </p>
              {bmiInfo && (
                <p className={`text-xl font-semibold ${bmiInfo.className}`}>
                  {bmiInfo.category}
                </p>
              )}
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Reset
              </Button>
            </CardFooter>
          </Card>
        )}

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Understanding Your BMI</CardTitle>
            <CardDescription>
              BMI is a general guide and may not be accurate for everyone, like
              athletes or the elderly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {tips.map((tip) => (
                <li key={tip.range} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 mt-1 text-primary shrink-0" />
                  <div>
                    <p className="font-semibold">
                      {tip.range}:{" "}
                      <span className="font-normal">{tip.description}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
