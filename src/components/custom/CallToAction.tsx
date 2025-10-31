import React from "react";
import { Button } from "../ui/button";

const CallToAction = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-center py-20 text-white">
      <h2 className="text-3xl font-semibold mb-4">
        Ready to transform your workflow?
      </h2>
      <p className="text-lg mb-8">
        Join thousands of teams already using TaskFlow
      </p>
      <Button size={"lg"}>
        Get Started Free
      </Button>
    </section>
  );
};

export default CallToAction;
