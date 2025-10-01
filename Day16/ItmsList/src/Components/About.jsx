import React from "react";

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 p-6">
      <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8 text-center ">
        <h1 className="text-3xl font-bold text-green-700 mb-4">
          About Satyam Bhiya Grocery Store
        </h1>
        <p className="text-gray-700 leading-relaxed mb-4">
          Welcome to <span className="font-semibold">Satyam Bhiya Grocery Store</span> —
          your one-stop destination for all daily essentials.  
          We bring you fresh vegetables, fruits, pulses, grains, and household
          items at the best prices with trusted quality.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Our mission is to make grocery shopping simple, affordable, and
          convenient. With years of trust in the community, we ensure that
          every product you buy is handpicked and delivered with care.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Whether it’s your monthly ration, fresh produce for your kitchen, or
          daily essentials, Satyam Bhiya Grocery Store is always here to serve
          you.
        </p>
        <h2 className="text-xl font-semibold text-green-600 mt-6">
          Why Choose Us?
        </h2>
        <ul className="list-disc text-left text-gray-700 mt-3 ml-6">
          <li>Fresh and quality products</li>
          <li>Affordable pricing</li>
          <li>Friendly and reliable service</li>
          <li>Trusted by our community</li>
        </ul>
      </div>
    </div>
  );
};

 export default About;