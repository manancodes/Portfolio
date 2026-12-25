export default function Cover({ index }: { index: number }) {
  return (
    <div className={"visual cover cover-" + index} aria-hidden="true">
      <div className="artwork" />
    </div>
  );
}
