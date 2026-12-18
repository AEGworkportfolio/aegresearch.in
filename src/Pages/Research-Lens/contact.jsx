import React from 'react';
import Header from '../../Components/ResearchLens/common/Header';
import Contact from '../../Components/ResearchLens/Home/ContactForm';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';

const ThesisContactPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <SEO
                title="Contact Us | Research Lens - PhD & Thesis Consultation Bhopal"
                description="Get in touch with Research Lens academic counselors for doctoral thesis writing, paper publication, Turnitin plagiarism removal, and data analysis support."
                canonicalPath="/thesis-home/contact"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Research Lens", path: "/thesis-home" },
                    { name: "Contact", path: "/thesis-home/contact" }
                ]}
            />

            {/* Header / Navbar */}
            <Header />

            {/* Main Content Area - padded to offset fixed header */}
            <main className="flex-1 pt-24 sm:pt-28">
                <Contact />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default ThesisContactPage;
