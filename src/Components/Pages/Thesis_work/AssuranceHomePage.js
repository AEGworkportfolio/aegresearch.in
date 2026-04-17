import React from "react";
import { Element } from "react-scroll";
import { BookOpen, History, FileText } from "lucide-react";

import Navigation from "../Thesis_work/Navigation";   // 
import HomeCrousal from "../Thesis_work/HomeCrousal";
// import Se from "../Thesis_work/ResearchHubPage";
import FlowChart from "../Thesis_work/FlowChart";
import Form from "../Thesis_work/ContactForm";
import ContactForm from "../Thesis_work/ContactForm";
import ResearchHubPage from "./ResearchHubPage";

const AssuranceHomePage = () => {
  return (
    <div>
      {/* Navbar fixed top pe rahega */}
      <Navigation />
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSeHeauxibJQo0Vk_jJP2MI2U_Vz2oAK8uuUBZqkihljTOBf1Q/viewform?usp=send_form"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-50 bottom-3 right-3 inline-flex items-center gap-2 
                  rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white 
                  shadow-2xl shadow-blue-500/30
                  transition-all duration-300
                  hover:bg-blue-700 hover:scale-110
                  animate-bounce-slow"
      >
        <BookOpen className="w-4 h-4 animate-pulse" />
        Registration
      </a>

      {/* Sections */}
      {/* <main className=" ">
       <Element 
  name="home" 
  className="h-screen w-full"
>
  <HomeCrousal />
</Element>

        <Element name="services" className="  min-h-screen w-screen flex items-center justify-center">
       <ResearchHubPage/>
        </Element>

        <Element name="flowchart" className="min-h-screen w-screen flex items-center justify-center overflow-x-hidden">
          <FlowChart />
        </Element>

        <Element name="contact" className="min-h-screen w-full flex items-center justify-center">
         <ContactForm/>
        </Element>
      </main> */}
    </div>
  );
};

export default AssuranceHomePage;
