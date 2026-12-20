// Search / filter row above a table. On small phones every control takes a full row.
export default function Toolbar({ children }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-line p-4 max-[600px]:*:flex-[1_1_100%]">
      {children}
    </div>
  )
}
