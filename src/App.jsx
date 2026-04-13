import './App.css';
// import NavDaisy from './NavDaisy';
import NavTailwind from './NavTailwind';
import ReChart from './ReChart';

function App() {
  return (
    <div className='w-full md:w-5/6 mx-auto h-screen'>
      {/* <NavDaisy /> */}
      <NavTailwind />
      <div className="w-full md:w-1/2 mx-auto h-64">
        <ReChart />
      </div>
    </div>
  );
}

export default App;