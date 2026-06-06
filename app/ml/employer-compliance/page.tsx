"use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { industries, provinces } from "@/lib/constants";
import { Label } from "@/components/ui/label";

type FormData = {
  location: string;
  industry: string;
  num_employees: number;
  past_payment_score: number;
  contribution_amount_usd: number;
  payment_delays_last_12m: number;
};

export default function RiskModelForm() {
  const { register, handleSubmit, setValue, watch } = useForm<FormData>({
    defaultValues: {
      location: "Harare",
      industry: "Retail",
      num_employees: 0,
      past_payment_score: 0,
      contribution_amount_usd: 0,
      payment_delays_last_12m: 0,
    },
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);

      const res = await axios.post(
        "https://employer-compliance.onrender.com/predict",
        data,
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* FORM */}
      <Card className="p-6 space-y-4">
        <h2 className="text-xl font-bold">Risk Prediction Input</h2>

        {/* LOCATION */}
        <div>
          <label className="text-sm">Location</label>
          <Select
            defaultValue="Harare"
            onValueChange={(val) => setValue("location", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {provinces.map((prov) => (
                <SelectItem key={prov} value={prov}>
                  {prov}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* INDUSTRY */}
        <div>
          <label className="text-sm">Industry</label>
          <Select
            defaultValue="Retail"
            onValueChange={(val) => setValue("industry", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((sector) => (
                <SelectItem value={sector} key={sector}>
                  {sector}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* NUM EMPLOYEES */}

        <div>
          <Label>Number of Employees</Label>
          <Input
            type="number"
            defaultValue={0}
            {...register("num_employees", { valueAsNumber: true })}
          />
        </div>

        {/* PAYMENT SCORE */}
        <div>
          <Label>Past Payment Score</Label>
          <Input
            type="number"
            defaultValue={0}
            {...register("past_payment_score", { valueAsNumber: true })}
          />
        </div>

        {/* CONTRIBUTION */}
        <div>
          <Label>Contribution Amount</Label>
          <Input
            type="number"
            defaultValue={0}
            {...register("contribution_amount_usd", { valueAsNumber: true })}
          />
        </div>

        {/* DELAYS */}
        <div>
          <Label>Payment Delays (Last 12 Months)</Label>
          <Input
            type="number"
            placeholder=""
            {...register("payment_delays_last_12m", { valueAsNumber: true })}
          />
        </div>

        <Button onClick={handleSubmit(onSubmit)} disabled={loading}>
          {loading ? "Predicting..." : "Run Prediction"}
        </Button>
      </Card>

      {/* RESULT */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Model Output</h2>

        {result ? (
          <div className="space-y-4">
            <div className="p-4 rounded-md bg-sky-400 text-white">
              <p>
                <strong>Prediction:</strong> {result.prediction}
              </p>
              <p>
                <strong>Probability:</strong> {result.probability}
              </p>
              <p>
                <strong>Risk Level:</strong> {result.risk_level}
              </p>
              <p>
                <strong>Status:</strong> {result.status}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No prediction yet</p>
        )}
      </Card>
    </div>
  );
}
