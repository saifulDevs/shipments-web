interface DetailsRowProps {
  id: string
  item: string
  cuFt: string
  freight: string
}

export default function DetailsRow({ id, item, cuFt, freight }: DetailsRowProps) {
  return (
    <div className="grid grid-cols-12 gap-4 py-2 px-2 text-sm text-gray-600 border-b border-gray-100 last:border-0">
      <div className="col-span-2 ">{id}</div>
      <div className="col-span-6">{item}</div>
      <div className="col-span-2 text-right ">{cuFt}</div>
      <div className="col-span-2 text-right font-medium">{freight}</div>
    </div>
  ) 
}
