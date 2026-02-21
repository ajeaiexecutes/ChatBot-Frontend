import Navbar from './components/Navbar'
import Mascot from './components/Mascot'
import ChatInput from './components/ChatInput'
import DayCheckinCard from './components/DayCheckinCard'

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">

      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[1728px] h-[1276px] top-[536px] left-1/2 -translate-x-1/2 bg-[#17CA8C] opacity-35 rounded-[3505px] blur-[80px]" />
        <div className="absolute w-[1587px] h-[1037px] top-[775px] left-[50px] bg-[#63B660] opacity-25 rounded-[2846px] blur-[60px]" />
        <div className="absolute w-[1587px] h-[1037px] top-[919px] left-[69px] bg-[#06D386] opacity-30 rounded-[2846px] blur-[60px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Page content */}
      <div className="relative z-10 flex flex-col items-center pt-[80px]">
        <Mascot />
        <ChatInput />
        <div className="w-full max-w-[993px] flex justify-center px-4 md:px-0">
          <DayCheckinCard />
        </div>
      </div>

    </div>
  )
}

export default App