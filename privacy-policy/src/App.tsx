import { Privacy } from './components/Privacy';

export default function App() {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="max-w-[440px] mx-auto bg-white min-h-screen">
      <Privacy onBack={handleBack} />
    </div>
  );
}
