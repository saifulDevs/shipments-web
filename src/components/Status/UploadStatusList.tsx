import ProgressItem from './ProgressItem'

export default function UploadStatusList() {
  return (
    <div className="absolute bottom-8 left-8 space-y-3 animate-slide-up">
      <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-full w-fit">
        <ProgressItem label="Uploading files" status="completed" />
      </div>
      <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-full w-fit">
        <ProgressItem label="Processing files" status="completed" />
      </div>
      <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-full w-fit">
        <ProgressItem label="Finalizing entries (1 of 19)" status="processing" />
      </div>
      
      <div className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-full w-fit text-white shadow-lg shadow-blue-200 mt-4 cursor-pointer hover:bg-blue-700 transition-colors">
        <div className="h-4 w-4 rounded-full border-2 border-white flex items-center justify-center">
            <div className="h-2 w-2 bg-white rounded-full" />
        </div>
        <span className="text-sm font-bold">Done</span>
      </div>
    </div>
  )
}
