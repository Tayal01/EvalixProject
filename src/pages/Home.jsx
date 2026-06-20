import React from "react";
import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import LeaderboardPreview from "../components/LeaderboardPreview/ LeaderboardPreview";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <LeaderboardPreview />
      <Footer />
    </>
  );
};

export default Home;
