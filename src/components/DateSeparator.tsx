export function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center my-4">
      <span
        className="rounded-full"
        style={{
          fontFamily: '"72", Inter, sans-serif',
          fontSize: '12px',
          lineHeight: '16px',
          fontWeight: 400,
          color: '#556B81',
          background: '#F0EEF8',
          padding: '2px 12px',
        }}
      >
        {label}
      </span>
    </div>
  )
}
