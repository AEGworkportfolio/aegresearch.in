import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import ConferenceList from './Pages/Conference/core/ConferenceList';
import UpcomingConference from './Pages/Conference/info/UpcomingConference';
import PlanScientificPage from './Pages/Conference/info/PlanScientificPage';
import ConferenceProceding from './Pages/Conference/core/ConferenceProceding';
import Webinar from './Pages/Conference/webinar/Webinar';
import PastConference from './Pages/Conference/Pastconference/Home/PastCoference';
import ConferenceGallery from './Pages/Gallery/ConferenceGallery';
import ContactForm from './Components/Forms/ContactForm';
import Sponsor from './Pages/Conference/info/Sponsor';
import NewWorkshop from './Pages/Workshop/NewWorkShop';
import Faq from './Components/common/Faq';
import ConferenceHome from './Pages/Conference/core/ConferenceHome';
import Achievements from './Pages/Research/Achivements/Achivements';
import ResearchHome from './Pages/Research/ResearchHome';
import Services from './Pages/Services/Services';
import Products from './Pages/Products/Products';
import Index from './Pages/Home/Index';
import ConferencePapers from './Pages/Conference/core/ConferencePapers';
// import AssuranceHomePage from './Pages/Thesis_work/AssuranceHomePage';
import ScrollToTop from './Pages/Home/ScrollToTop';
import NotFound from './Components/common/NotFound';





//===================  Research Lens =======================================
// import ThesisHomePage from './Pages/Research-Lens/thesis-home';
import ThesisHomePage from './Pages/Thesis_work/AssuranceHomePage';
import Explore from './Pages/Thesis_work/Explore';
// import ThesisContactPage from './Pages/Thesis_work/ContactForm';
// import DissertationDevelopment from './Pages/Research-Lens/dissertation-development';
// import AboutResearchLens from './Pages/Research-Lens/about';
// import ServicesPage from './Pages/Research-Lens/services';
// import ProfessionalThesisAssistance from './Pages/Research-Lens/professional-thesis-assistance';
// import ResearchProposalDevelopment from './Pages/Research-Lens/research-proposal-development';
// import AcademicEditingProofreading from './Pages/Research-Lens/academic-editing-proofreading';
// import ThesisDefenseVivaPreparation from './Pages/Research-Lens/thesis-defense-viva-preparation';
// import AdvancedResearchDataAnalytics from './Pages/Research-Lens/advanced-research-data-analytics';
// import ResearchMethodologyStudyDesign from './Pages/Research-Lens/research-methodology-study-design';
// import AcademicReferencingCitationManagement from './Pages/Research-Lens/academic-referencing-citation-management';
// import ResearchOriginalityAcademicIntegrity from './Pages/Research-Lens/research-originality-academic-integrity';
import TermsAndConditions from './Pages/Research-Lens/terms-and-conditions';




const LowercaseRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== location.pathname.toLowerCase()) {
      navigate(location.pathname.toLowerCase() + location.search + location.hash, { replace: true });
    }
  }, [location, navigate]);

  return null;
};


const App = () => {
  return (
    <>
      <Router>
        <ScrollToTop />
        <LowercaseRedirect />
        <Routes>
          {/* Research Lens Core Pages */}
          <Route path="/thesis-home" element={<ThesisHomePage/>} />
          {/* <Route path='/thesis-home/contact' element={<ThesisContactPage/>} /> */}
          {/* <Route path="/thesis-home/about" element={<AboutResearchLens/>} /> */}
          {/* <Route path='/thesis-home/services' element={<ServicesPage/>} /> */}
          <Route path='/terms-and-conditions' element={<TermsAndConditions/>} />

          {/* Service 1: Dissertation Development & Guidance */}
          {/* <Route path="/dissertation-development-guidance" element={<DissertationDevelopment/>} /> */}

          {/* Service 2: Professional Thesis Assistance */}
          {/* <Route path="/professional-thesis-assistance" element={<ProfessionalThesisAssistance/>} /> */}

          {/* Service 3: Research Proposal Development */}
          {/* <Route path="/research-proposal-development" element={<ResearchProposalDevelopment/>} /> */}

          {/* Service 4: Academic Editing & Proofreading */}
          {/* <Route path="/academic-editing-proofreading" element={<AcademicEditingProofreading/>} /> */}
          {/* Service 5: Thesis Defense & Viva Preparation */}
          {/* <Route path="/thesis-defense-viva-preparation" element={<ThesisDefenseVivaPreparation/>} /> */}

          {/* Service 6: Advanced Research Data Analytics */}
          {/* <Route path="/advanced-research-data-analytics" element={<AdvancedResearchDataAnalytics/>} /> */}

          {/* Service 7: Research Methodology & Study Design */}
          {/* <Route path="/research-methodology-study-design" element={<ResearchMethodologyStudyDesign/>} /> */}

          {/* Service 8: Academic Referencing & Citation Management */}
          {/* <Route path="/citation-reference-integrity" element={<AcademicReferencingCitationManagement/>} /> */}

          {/* Service 9: Research Originality & Academic Integrity Review */}
          {/* <Route path="/research-originality-academic-integrity-review" element={<ResearchOriginalityAcademicIntegrity/>} /> */}
        
        
        
        {/* Conference Pages */}
        <Route path="/conference-home" element={<ConferenceHome/>} />
        <Route path="/thesis-home/explore" element={<Explore/>}/>
        {/* <Route path="/conference-award" element={<ConferenceAward/>} /> */}
        <Route path="/conference-list" element={<ConferenceList/>} />
        <Route path="/upcoming-conference" element={<UpcomingConference/>} />
        <Route path="/plan-scientific-page" element={<PlanScientificPage/>} />
        <Route path="/conference-proceding" element={<ConferenceProceding/>} />
        <Route path="/conference-papers" element={<ConferencePapers/>} />

        <Route path="/webinar" element={<Webinar/>} />
        <Route path="/past-conference" element={<PastConference/>} />
        {/* <Route path="/submit-proposal-form" element={<SubmitProposalForm/>} /> */}
        <Route path="/contact-form" element={<ContactForm/>} />
        <Route path="/sponsor" element={<Sponsor/>} />
        <Route path="/workshop" element={<NewWorkshop/>} />
        <Route path="/faq" element={<Faq/>} />
        <Route path="/conference-gallery" element={<ConferenceGallery/>} />

        {/* Research Pages */}
        <Route path="/research-home" element={<ResearchHome/>} />
        <Route path="/achievements" element={<Achievements/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/products" element={<Products/>} />

        {/* Home Pages */}
        <Route path="/" element={<Index/>} />
        {/* Thesis & Academic Pages */}
        {/* <Route path="/thesis-home" element={<AssuranceHomePage/>} /> */}

        {/* 404 - catch all */}
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
   </>
  )
}

export default App
