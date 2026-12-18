import React from 'react';
import Header from '../../Components/ResearchLens/common/Header';
import Services from '../../Components/ResearchLens/Home/Services';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';

const ServicesPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <SEO
                title="Academic Services & Doctoral Guidance | Research Lens"
                description="Explore Research Lens comprehensive doctoral and thesis services: dissertation development, thesis assistance, proposal drafting, data analytics, and defense preparation."
                canonicalPath="/thesis-home/services"
                breadcrumbs={[
                    { name: "Home", path: "/" },
                    { name: "Research Lens", path: "/thesis-home" },
                    { name: "Services", path: "/thesis-home/services" }
                ]}
            />

            {/* Header / Navbar */}
            <Header />

            {/* Main Content Area - padded to offset fixed header */}
            <main className="flex-1 pt-24 sm:pt-28">
                <Services />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default ServicesPage;
