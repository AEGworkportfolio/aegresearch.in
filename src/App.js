import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ConferenceAward from './Components/Pages/Conference/core/ConferenceAward';
import ConferenceList from './Components/Pages/Conference/core/ConferenceList';
import UpcomingConference from './Components/Pages/Conference/info/UpcomingConference';
import PlanScientificPage from './Components/Pages/Conference/info/PlanScientificPage';
import ConferenceProceding from './Components/Pages/Conference/core/ConferenceProceding';
import Webinar from './Components/Pages/Conference/webinar/Webinar';
import PastConference from './Components/Pages/Conference/Pastconference/Home/PastCoference';
import ConferenceGallery from './Components/Pages/Gallery/ConferenceGallery';
import ContactForm from './Components/Forms/ContactForm';
import SubmitProposalForm from './Components/Forms/SubmitProposelForm';
import Sponsor from './Components/Pages/Conference/info/Sponsor';
import NewWorkshop from './Components/Pages/Workshop/NewWorkShop';
import Faq from './Components/common/Faq';
import ConferenceHome from './Components/Pages/Conference/core/ConferenceHome';
import Achievements from './Components/Pages/Research/Achivements/Achivements';
// import ResearchNav from './Components/Pages/Research/ResearchHome';
import ResearchHome from './Components/Pages/Research/ResearchHome';
import Services from './Components/Pages/Services/Services';
import Products from './Components/Pages/Products/Products';
// import VideoCarousel from './Components/Pages/Home/VideoCrousal';
// import Index from './Components/Pages/Home/Index';
// import VideoCarousel from './Components/Pages/Home/VideoCrousal';
// import VideoCarouselPage from './Components/Pages/Home/Test/VideoCarouselPage';
// import SoftwareDevelopmentPage from './Components/Pages/Services/SoftwareServices/SoftwareDevelopmentPage';
import Index from './Components/Pages/Home/Index';
import ServicesPage from './Components/Pages/Thesis_work/Services/ServicesPage';
// import Navigation from '../../AEG/client/src/Components/Home/Navigation';
import Navigation from './Components/Pages/Thesis_work/Nav'
import HomeCrousal from './Components/Pages/Thesis_work/HomeCrousal';
import Nav from './Components/Pages/Thesis_work/Nav';
// import AssuranceHomePage from './Components/Pages/Thesis_work/AssuranceHomePage';
import ConferencePapers from './Components/Pages/Conference/core/ConferencePapers';
import CareersPage from './Components/Pages/Thesis_work/CareerPage';
import NewContactForm from './Components/Forms/NewContactForm';
import AssuranceHomePage from './Components/Pages/Thesis_work/AssuranceHomePage';
import ContactSection from './Components/Pages/Home/ContactSection';
import ScrollToTop from './Components/Pages/Home/ScrollToTop';
import CareerPage from './Components/Pages/Thesis_work/CareerPage';
import ServicesSection from './Components/Pages/Home/ServicesSection';
import IfrmrmaeContactForm from './Components/Pages/Contact/Research/IfrmrmaeContactForm';
// import ServicesSection from './Components/Pages/Home/ServicesSection';
// import ApiDevelopmentPage from './Components/Pages/Services/SoftwareServices/ApiDevelopmentPage';
// import CustomSoftwarePage from './Components/Pages/Services/SoftwareServices/CustomSoftwarePage';
// import MobileAppPage from './Components/Pages/Services/SoftwareServices/MobileAppPage';
// import SEOServicesPage from './Components/Pages/Services/SoftwareServices/SEOServicesPage';
// import WebDevelopmentPage from '../../src/pages/WebDevelopmentPage';
// import WebHostingPage from '../../src/pages/WebHostingPage';
// import WebDevelopmentPage from './Components/Pages/Services/SoftwareServices/WebDevelopmentPage';
// import WebHostingPage from './Components/Pages/Services/SoftwareServices/WebHostingPage';
// import ApiDevelopmentPage from '../../src/pages/Services/SoftwareServices/ApiDevelopmentPage';
// import SoftwareDevelopmentPage from '../../src/pages/SoftwareDevelopmentPage';
// import VideoCarouselPage from '../../src/pages/VideoCarouselPage';
// import Index from './Components/Pages/Home/Index';
// import Navbar from './Components/common/Navbar';

const App = () => {
  return (    <>

    <Router>
    <ScrollToTop/>
      <Routes>
        {/*++++++++++++++++++++++++++++++ Conference Pages++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ */}
        <Route path="/ConferenceHome" element={<ConferenceHome/>} />
        <Route path="/conferenceAward" element={<ConferenceAward/>} />
        <Route path="/ConferenceList" element={<ConferenceList/>} />
        <Route path="/UpcomingConference" element={<UpcomingConference/>} />
        <Route path="/PlanScientificPage" element={<PlanScientificPage/>} />
        <Route path="/ConferenceProceding" element={<ConferenceProceding/>} />
        <Route path="/ConferencePapers" element={<ConferencePapers/>} />
        {/* <Route path="/ConferenceNav" element={<ConferenceNav/>} /> */}
         <Route path="/webinar" element={<Webinar/>} />
          <Route path="/PastConference" element={<PastConference/>} />
           <Route path="/SubmitProposalForm" element={<SubmitProposalForm/>} />
            <Route path="/ContactForm" element={<ContactForm/>} />
                     <Route path="/Sponsor" element={<Sponsor/>} />
        <Route path="/Workshop" element={<NewWorkshop/>} />
        <Route path="/faq" element={<Faq/>} />
         <Route path="/ConferenceGallery" element={<ConferenceGallery/>} />
         {/* ++++++++++++++++++++++++++++++++++++++++++++ Research Page +++++++++++++++++++++++++++++++++++++++++++++++ */}
     
        <Route path="/ResearchHome" element={<ResearchHome/>} />
        <Route path="/Achievements" element={<Achievements/>} />
        <Route path="/Services" element={<Services/>} />
         <Route path="/Products" element={<Products/>} />
           <Route path="/Iframe" element={<IfrmrmaeContactForm/>} />

        {/* ++++++++++++++++++++++++++++++++++++++++++ Home Pages +++++++++++++++++++++++++++++++++++++++++++++++++ */}
       
       
        <Route path="/" element={<Index/>} />
        
       
        <Route path="/home-ServicesSection" element={<ServicesSection/>} />

        {/* ++++++++++++++++++++++++++++++++++++++++++ Assurance Home Pages +++++++++++++++++++++++++++++++++++++++++++++++++ */}

        {/* <Route path="/Thesis-Services" element={<ServicesPage/>} /> */}
         {/* <Route path="/Thesis-Navigation" element={<Nav/>} /> */}
           <Route path="/Thesis-careerpage" element={<CareerPage/>} />
            <Route path="/Thesis-Home" element={<AssuranceHomePage/>} />
            <Route path="/ContactSection" element={<ContactSection/>} />


        {/* <Route path="/Software" element={<SoftwareDevelopmentPage/>} />
         <Route path="/ApiDevelopmentPage" element={<ApiDevelopmentPage/>} /> 
          <Route path="/CustomSoftwarePage" element={<CustomSoftwarePage/>} /> 
           <Route path="/MobileAppPage" element={<MobileAppPage/>} /> 
            <Route path="/SEOServicesPage" element={<SEOServicesPage/>} /> 
            <Route path="/WebDevelopmentPage" element={<WebDevelopmentPage/>} />
             <Route path="/WebHostingPage" element={<WebHostingPage/>} /> */}

      </Routes>
    </Router>
   </>
  )
}

export default App
