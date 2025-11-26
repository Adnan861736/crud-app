import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ListPage from './pages/ListPage';
import CreatePage from './pages/CreatePage';
import EditPage from './pages/EditPage';
import ViewPage from './pages/ViewPage';
import CompletedTasksPage from './pages/CompletedTasksPage';
import { tasksConfig } from './config/entityConfig';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
        <Routes>
          {/* الصفحة الرئيسية */}
          <Route path="/" element={<HomePage />} />

          {/* صفحة عن المشروع */}
          <Route path="/about" element={<AboutPage />} />

          {/* صفحات المهام */}
          <Route
            path="/tasks"
            element={
              <ListPage
                entityName={tasksConfig.name}
                entityLabel={tasksConfig.label}
                fields={tasksConfig.fields.map((f) => ({ key: f.key, label: f.label }))}
              />
            }
          />
          <Route
            path="/tasks/create"
            element={
              <CreatePage
                entityName={tasksConfig.name}
                entityLabel={tasksConfig.label}
                fields={tasksConfig.fields}
              />
            }
          />
          <Route
            path="/tasks/edit/:id"
            element={
              <EditPage
                entityName={tasksConfig.name}
                entityLabel={tasksConfig.label}
                fields={tasksConfig.fields}
              />
            }
          />
          <Route
            path="/tasks/view/:id"
            element={
              <ViewPage
                entityName={tasksConfig.name}
                entityLabel={tasksConfig.label}
                fields={tasksConfig.fields.map((f) => ({ key: f.key, label: f.label }))}
              />
            }
          />
          <Route
            path="/tasks/completed"
            element={<CompletedTasksPage />}
          />

          {/* يمكنك إضافة مسارات لكيانات أخرى هنا بنفس الطريقة */}
        </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;