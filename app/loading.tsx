// Grey placeholder cards with a shimmer, shown while a page loads.
const Line = ({ w, h = 12 }: { w: string; h?: number }) => <div className="sk-b" style={{ width: w, height: h }} />;

export default function Loading() {
  return (
    <div className="sk-page" role="status" aria-label="Loading">
      <section className="card">
        <div className="sk-b sk-banner" />
        <div className="hb">
          <div className="sk-b sk-av" />
          <div className="who sk-col">
            <Line w="40%" h={22} /><Line w="75%" /><Line w="50%" /><Line w="30%" />
          </div>
        </div>
      </section>
      {[0, 1].map((i) => (
        <section className="card" key={i}><div className="sec sk-col" style={{ paddingBottom: 24 }}>
          <Line w="20%" h={18} /><Line w="90%" /><Line w="85%" /><Line w="60%" />
        </div></section>
      ))}
    </div>
  );
}
