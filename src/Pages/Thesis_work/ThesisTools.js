import React, { useState } from 'react';
import SEO from '../../Components/common/SEO';

const ThesisTools = () => {
  const [activeCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');




  // Tool categories
  const categories = [
    { id: 'all', name: 'All Tools' },
    { id: 'writing', name: 'Writing & Editing' },
    { id: 'research', name: 'Research & Data' },
    { id: 'implementation', name: 'Implementation' },
    { id: 'organization', name: 'Organization' },
    { id: 'reference', name: 'Reference Management' },
    { id: 'productivity', name: 'Productivity' }
  ];

  // Thesis tools data
const tools = [
  {
    id: 1,
    name: 'MATLAB',
    category: 'Implementation',
    description: 'High-level programming language for numerical computing and visualization',
    link: 'https://www.mathworks.com/products/matlab.html',
    icon: '🔢',
    isFree: false,
    hasPremium: true
  },
  {
    id: 2,
    name: 'Java',
    category: 'Implementation',
    description: 'Object-oriented programming language for building applications',
    link: 'https://www.oracle.com/java/',
    icon: '☕',
    isFree: true,
    hasPremium: false
  },
  {
    id: 3,
    name: 'Python',
    category: 'Implementation',
    description: 'Popular high-level language for web development and data analysis',
    link: 'https://www.python.org/',
    icon: '🐍',
    isFree: true,
    hasPremium: false
  },
  {
    id: 4,
    name: 'ANSYS',
    category: 'Research',
    description: 'Engineering simulation software for performing simulations in various engineering disciplines',
    link: 'https://www.ansys.com/',
    icon: '⚙️',
    isFree: false,
    hasPremium: true
  },
  {
    id: 5,
    name: 'Etabs',
    category: 'Research',
    description: 'Structural design and analysis software for building systems',
    link: 'https://www.csiamerica.com/products/etabs',
    icon: '🏗️',
    isFree: false,
    hasPremium: true
  },
  {
    id: 6,
    name: 'Primavera',
    category: 'Research',
    description: 'Project management software for planning, managing, and executing projects',
    link: 'https://www.oracle.com/industries/construction-engineering/primavera/',
    icon: '📅',
    isFree: false,
    hasPremium: true
  },
  {
    id: 7,
    name: 'Staad Pro, Minitab, Design Expert',
    category: 'Research',
    description: 'Collection of software tools for design, analysis, and optimization',
    link: 'https://www.bentley.com/products/brands/staad',
    icon: '🛠️',
    isFree: false,
    hasPremium: true
  },
  {
    id: 8,
    name: 'Statistical Analysis',
    category: 'Analysis',
    description: 'Tools for performing statistical analysis and research',
    // link: 'https://www.ibm.com/analytics/statistical-analysis',
    icon: '📊',
    isFree: false,
    hasPremium: true
  },
  {
    id: 9,
    name: 'Quantitative Analysis',
    category: 'Analysis',
    description: 'Tools for quantitative data analysis and statistical processing',
    link: 'https://www.sas.com/en_us/solutions/quantitative-analysis.html',
    icon: '📉',
    isFree: false,
    hasPremium: true
  },
  {
    id: 10,
    name: 'Qualitative Analysis',
    category: 'Analysis',
    description: 'Tools for qualitative data analysis, including interviews and focus groups',
    link: 'https://www.qsrinternational.com/nvivo-qualitative-data-analysis-software/home',
    icon: '🧩',
    isFree: false,
    hasPremium: true
  },
  {
    id: 11,
    name: 'Exploratory Research',
    category: 'Research',
    description: 'Tools for exploratory research in various fields including market and social research',
    link: 'https://www.spss.com/',
    icon: '🔍',
    isFree: false,
    hasPremium: true
  },
  {
    id: 12,
    name: 'SPSS Analysis',
    category: 'Analysis',
    description: 'Comprehensive software suite for statistical data analysis',
    link: 'https://www.ibm.com/products/spss-statistics',
    icon: '📊',
    isFree: false,
    hasPremium: true
  }
];


  // Filter tools based on category and search term
  const filteredTools = tools.filter(tool => {
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <SEO
        title="Thesis Writing & Plagiarism Check Tools Bhopal | ResearchLens"
        description="Explore essential Mtech Thesis Writing, PhD Thesis writing help, Plagiarism Check Bhopal, and Research paper writing tools by Assurance Education Group."
        canonicalPath="/thesis-tools"
        keywords={[
          "Plagiarism Check Bhopal",
          "Mtech Thesis Writing",
          "PhD Thesis writing service and help",
          "best thesis writing services in bhopal",
          "Paper Writing Bhopal",
          "Review paper writing bhopal"
        ]}
      />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">Thesis Research & Implementation Tools</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Essential tools to help you research, implement, write, and organize your thesis effectively
          </p>
        </header>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Search tools..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="absolute left-3 top-3.5 text-gray-400">
                🔍
              </span>
            </div>
            {/* <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`px-4 py-2 rounded-full border text-sm transition-all ${
                    activeCategory === category.id 
                      ? 'bg-blue-500 text-white border-blue-500 shadow-md' 
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div> */}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredTools.length > 0 ? (
            filteredTools.map(tool => (
              <div key={tool.id} className="bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                    {tool.icon}
                  </div>
                  <div className="flex gap-1">
                    {tool.isFree && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Free
                      </span>
                    )}
                    {tool.hasPremium && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                        Premium
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{tool.name}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{tool.description}</p>
                <div className="mt-auto">
                  <div className="text-xs font-medium text-blue-600 mb-3">
                    {categories.find(c => c.id === tool.category)?.name}
                  </div>
                  <a 
                    href={tool.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 font-medium flex items-center hover:underline"
                  >
                    Visit Website <span className="ml-2">→</span>
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <p className="text-gray-600">No tools found matching your criteria. Try a different search term or category.</p>
            </div>
          )}
        </div>

        {/* Additional Resources Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Thesis Implementation Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-5 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Code Repositories</h3>
              <p className="text-gray-600 text-sm mb-3">GitHub, GitLab, and Bitbucket for version control and collaboration.</p>
              <a href="#repositories" className="text-blue-600 text-sm font-medium hover:underline">Learn more</a>
            </div>
            <div className="bg-green-50 p-5 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Data Analysis</h3>
              <p className="text-gray-600 text-sm mb-3">Python, R, and SPSS for statistical analysis and data processing.</p>
              <a href="#data-analysis" className="text-blue-600 text-sm font-medium hover:underline">Learn more</a>
            </div>
            <div className="bg-yellow-50 p-5 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Visualization</h3>
              <p className="text-gray-600 text-sm mb-3">Tools for creating charts, graphs, and interactive dashboards.</p>
              <a href="#visualization" className="text-blue-600 text-sm font-medium hover:underline">Learn more</a>
            </div>
            <div className="bg-purple-50 p-5 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Simulation</h3>
              <p className="text-gray-600 text-sm mb-3">Software for modeling complex systems and running simulations.</p>
              <a href="#simulation" className="text-blue-600 text-sm font-medium hover:underline">Learn more</a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm">
          <p>© 2025 Thesis Research Tools. Designed for academic success.</p>
          <p className="mt-2">Need help with your thesis? <a href="#support" className="text-blue-600 hover:underline">Contact our support team</a></p>
        </footer>
      </div>
    </div>
  );
};

export default ThesisTools;