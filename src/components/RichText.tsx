export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <i key={index}>{part.slice(1, -1)}</i>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}
