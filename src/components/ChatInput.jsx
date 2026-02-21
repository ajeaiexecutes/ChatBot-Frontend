
function ChatInput() {
  return (
    <div className="w-full max-w-[993px] px-4 md:px-0">

      {/* Card */}
      <div className="w-full h-auto md:h-[152px] bg-white border border-[#DDDDDD] rounded-card shadow-card flex flex-col justify-between p-4 md:p-5">

        {/* Text Input */}
        <textarea
          rows={2}
          placeholder="Ask Lovable to create a landing page for my a..."
          className="w-full bg-transparent outline-none resize-none font-sf text-[16px] text-gray-800 placeholder-text-placeholder leading-snug"
        />

        {/* Footer */}
        <div className="flex items-center justify-between mt-3">

          {/* Understand My Emotion Button */}
          <button className="h-[34px] px-[10px] border border-brand-input-border rounded-pill font-hv text-[12px] text-[#5E5E5E] text-text-muted hover:bg-blue-50 transition-colors whitespace-nowrap bg-gradient-to-t from-[#E5F1FF] to-[#FFFFFF]">
            Understand My Emotion
          </button>

          {/* Right Actions */}
          <div className="flex items-center gap-2">

            {/* Waveform */}
            <button className="w-[34px] h-[34px]  rounded-[67px] border border-[#F3F3F3] bg-white flex items-center justify-center gap-[2px]  hover:border-gray-300 transition-colors">
              <div className="w-[1px] h-[6px]  bg-[#474747] rounded-full" />
              <div className="w-[1px] h-[10px] bg-[#474747] rounded-full" />
              <div className="w-[1px] h-[13px] bg-[#474747] rounded-full" />
              <div className="w-[1px] h-[10px] bg-[#474747] rounded-full" />
              <div className="w-[1px] h-[6px] bg-[#474747] rounded-full" />
            </button>

           

            {/* Send Button */}
            <button
              className="w-[34px] h-[34px] rounded-[67px] flex items-center justify-center hover:shadow-send transition-shadow rotate-45"
              style={{ background: 'linear-gradient(180deg, #00E58D 0%, #00C278 100%)' }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 2L11 13"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 2L15 22L11 13L2 9L22 2Z"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ChatInput