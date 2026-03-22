'use client'

import { Button } from "@/components/ui/button";
import { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";

export default function SigningPage({ params }: { params: { token: string } }) {
  const sigCanvas = useRef<SignatureCanvas>(null);

  const clear = () => {
    sigCanvas.current?.clear();
  };

  const save = () => {
    const signature = sigCanvas.current?.getTrimmedCanvas().toDataURL("image/png");
    // In a real app, you would save the signature to the database
    console.log(signature);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
          Sign Your Contract
        </h1>
        <div className="w-full p-8 border rounded-lg bg-white shadow-md">
          {/* Contract content will go here */}
          <p>Contract content...</p>
        </div>
        <div className="mt-8 w-full">
          <div className="border rounded-lg bg-white shadow-md">
            <SignatureCanvas
              ref={sigCanvas}
              penColor='black'
              canvasProps={{ className: "w-full h-48" }}
            />
          </div>
          <div className="flex justify-end mt-4 space-x-2">
            <Button variant="outline" onClick={clear}>Clear</Button>
            <Button onClick={save}>Sign Contract</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
