import SidebarWithLayout from '../Sidebar';
import ResearchHubPage from '../ResearchHubPage';

function MainResearchHub() {
  return (
    <SidebarWithLayout showSidebar={true}>
      <ResearchHubPage />
    </SidebarWithLayout>
  );
}

export default MainResearchHub;