"use client";

import { PaymentAnalyticsTrigger } from "@/components/payment/PaymentAnalyticsTrigger";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-[90rem] px-4 md:px-6 lg:px-8">
      <PaymentAnalyticsTrigger error={error.message} />
      <div className="flex items-center justify-center">
        <div className="my-36">
          <h2 className="text-2xl text-center">
            Something went wrong while fetching your transaction!
          </h2>
          <button
            type="button"
            onClick={
              // Attempt to recover by trying to re-render the booking
              () => reset()
            }
            className="btn bg-teal-700 text-white"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
